/* review.js — 題庫和複習排程（首頁、講義、練習頁共用；放在 store.js 後面）
   ------------------------------------------------------------------
   題目代號   intro-1:0            法學入門第 1 章的第 1 題（用原本的順序，新題一律加在最後面，舊的代號才不會跑掉）
              no:civil-803         猜條號
              fill:civil-803:1     條文填空：這一條的第 2 個上色片段
              kg:115-1301-5        考古題（目錄在 kg_data.js；沒載入目錄的頁面，會先當作沒有這一題，不會刪掉紀錄）
   錯題本     law_rev { 代號: { v 題目版本, n 答對幾次, d 下次複習的日子, w 一共答錯幾次 } }
              答錯 → 明天再考；到期那天答對 → 3 天後 → 7 天後 → 連續答對三次就「平反」，從錯題本拿掉。
              還沒到期就答對，不算進去（剛看過答案，當然會）；中間答錯一次，就從頭來。
   看過       law_seen { 代號: 哪一天 }，出題時久沒看到的先出
   日子       從 1970 年起算的第幾天，用手機的當地時間，半夜 12 點換日
   REV.item(代號)            這一題的資料；題目改過或刪掉就回傳 null
   REV.hit(代號, 對不對)     記一次作答，回傳 { k: add 放進錯題本 | up 往後延 | free 平反 | wait 還沒到期 | none 不在錯題本, d 幾天後 }
   REV.add / drop(代號)      自己放進去 / 拿掉　　REV.get(代號) 在錯題本裡的紀錄
   REV.due() / book()        今天要複習的 / 錯題本裡全部的代號（快到期的在前面）
   REV.size(題型, 章, 深度)  有幾題可以出　　REV.draw(題型, 章, 深度, 幾題) 出題　　REV.ready(代號) 把選項排好 */
(function () {
  'use strict';
  var S = window.STORE, TEXT = window.LAW_TEXT, GAP = [1, 3, 7];

  function day() { var n = new Date(); return Math.floor((n.getTime() - n.getTimezoneOffset() * 6e4) / 864e5); }
  function mix(l) { for (var i = l.length - 1, j, t; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function chapters() {
    var o = [], J = window.JY || {};
    Object.keys(J).forEach(function (k) { J[k].ch.forEach(function (c) { if (c.sec) o.push({ id: k + '-' + c.no, s: J[k], c: c }); }); });
    return o;
  }
  function quiz(c) { return (c.sec.prac || []).filter(function (b) { return b.t === 'quiz'; })[0] || { l: [] }; }
  /* 一章用到的條文：「條文對照」和國考的「補充條文」 */
  function laws(c, lv) {
    var o = [];
    Object.keys(c.sec).forEach(function (k) { c.sec[k].forEach(function (b) { if (b.t === 'laws' && (b.lv || 1) <= lv) b.ids.forEach(function (i) { if (o.indexOf(i) < 0) o.push(i); }); }); });
    return o;
  }
  /* 內容沉重的條文（性侵害、性影像、加工自殺、屍體這類）：考古題用得到，但不放進每日一則，也不拿來當猜條號的選項 */
  var GRAVE = /^crim-(221|222|225|226-1|227|231|240|241|247|271|273|275|319-1|319-4)$/;
  function grave(id) { return GRAVE.test(id); }
  /* 同一部法律裡收錄的其他條文（猜條號的選項）；不到 4 條的法律不出猜條號 */
  function mates(id) { return Object.keys(TEXT).filter(function (k) { return k !== id && TEXT[k].law === TEXT[id].law && !grave(k); }); }
  /* 可以挖空的片段：2 到 22 個字，而且在那一段裡只出現一次 */
  function blanks(id) {
    var a = TEXT[id], o = [], n = 0;
    function walk(p, no, head) {
      (p.mk || []).forEach(function (m) { if (m[1].length > 1 && m[1].length < 23 && p.src.split(m[1]).length === 2) o.push({ i: n, p: p, k: m[0], t: m[1], no: no, head: head }); n++; });
      (p.k || []).forEach(function (q) { walk(q, no, p); });
    }
    a.p.forEach(function (p, i) { walk(p, a.p.length > 1 ? i + 1 : 0, null); });
    return o;
  }

  function item(id) {
    if (/^kg:/.test(id || '')) return window.KGD && window.KGD.i[id.slice(3)] ? { id: id, kind: 'kg', kg: id.slice(3), v: 1 } : null;
    var m = /^(?:(no|fill):)?([a-z]+(?:-\d+)+)(?::(\d+))?$/.exec(id || ''), x, q, b;
    if (!m) return null;
    if (m[1] === 'no') return TEXT[m[2]] && m[3] == null && mates(m[2]).length > 2 ? { id: id, kind: 'no', law: m[2], v: 1 } : null;
    if (m[1] === 'fill') {
      b = TEXT[m[2]] && blanks(m[2]).filter(function (z) { return z.i === +m[3]; })[0];
      return b ? { id: id, kind: 'fill', law: m[2], b: b, v: b.t } : null;
    }
    x = S.find(m[2]); q = x && m[3] != null && quiz(x.c).l[+m[3]];
    return q ? { id: id, kind: 'quiz', x: x, q: q, v: x.c.qv || 1 } : null;
  }

  /* ---- 錯題本 ---- */
  function load() {
    var o = S.get('law_rev', null);
    if (o && typeof o === 'object' && !Array.isArray(o)) return o;
    /* 第一次用：把以前在講義裡答錯的題目放進來，今天就可以複習 */
    o = {};
    chapters().forEach(function (x) {
      var k = S.getIn('law_quiz', x.id, null), v = x.c.qv || 1;
      if (k && k.v === v && k.a) quiz(x.c).l.forEach(function (q, i) { if (k.a[i] != null && k.a[i] !== q.a) o[x.id + ':' + i] = { v: v, n: 0, d: day(), w: 1 }; });
    });
    S.set('law_rev', o);
    return o;
  }
  function good(r, t) { return r && t && r.v === t.v && r.n >= 0 && r.d > 0 ? r : null; }
  function get(id, o) { return good((o || load())[id], item(id)); }
  function hit(id, ok) {
    var t = item(id), o = load(), r = good(o[id], t), d = day(), out;
    if (!t) return { k: 'none' };
    S.setIn('law_seen', id, d);
    if (!ok) { o[id] = { v: t.v, n: 0, d: d + GAP[0], w: (r && r.w || 0) + 1 }; out = { k: 'add', d: GAP[0] }; }
    else if (!r) return { k: 'none' };
    else if (r.d > d) return { k: 'wait', d: r.d - d };
    else if (r.n + 1 >= GAP.length) { delete o[id]; out = { k: 'free' }; }
    else { r.n++; r.d = d + GAP[r.n]; out = { k: 'up', n: r.n, d: GAP[r.n] }; }
    S.set('law_rev', o);
    return out;
  }
  function add(id) { var t = item(id), o = load(), r = good(o[id], t); if (t && !r) { o[id] = { v: t.v, n: 0, d: day() + GAP[0], w: 0 }; S.set('law_rev', o); } }
  function drop(id) { S.setIn('law_rev', id, undefined); }
  function book() { var o = load(); return Object.keys(o).filter(function (k) { return get(k, o); }).sort(function (a, b) { return o[a].d - o[b].d || (a < b ? -1 : 1); }); }
  function due() { var o = load(), d = day(); return book().filter(function (k) { return o[k].d <= d; }); }
  function when(d) { var n = d - day(); return n <= 0 ? '今天' : n === 1 ? '明天' : n + ' 天後'; }

  /* ---- 出題 ---- */
  function pool(kind, ch, lv) {
    if (kind === 'kg') { var D = window.KGD; return !D ? [] : (ch === 'all' ? Object.keys(D.i) : (D.sets.filter(function (s) { return s.id === ch; })[0] || { q: [] }).q).map(function (i) { return 'kg:' + i; }); }
    var o = [], cs = chapters().filter(function (x) { return ch === 'all' || x.id === ch; });
    cs.forEach(function (x) {
      if (kind === 'quiz') quiz(x.c).l.forEach(function (q, i) { if ((q.lv || 1) <= lv) o.push(x.id + ':' + i); });
      else laws(x.c, lv).forEach(function (i) { if (o.indexOf(i) < 0 && (kind === 'no' ? mates(i).length > 2 : blanks(i).length)) o.push(i); });
    });
    return o;
  }
  function draw(kind, ch, lv, n) {
    var seen = S.get('law_seen', null) || {}, l = mix(pool(kind, ch, lv));
    function at(id) { return seen[id] > 0 ? seen[id] : 0; }
    function old(a, b) { return at(a) - at(b); }
    if (kind === 'no') l = l.map(function (i) { return 'no:' + i; });
    /* 填空：一條一次只考一格，挑最久沒看到的那一格 */
    if (kind === 'fill') l = l.map(function (i) { return mix(blanks(i).map(function (b) { return 'fill:' + i + ':' + b.i; })).sort(old)[0]; });
    l.sort(old);
    return mix(n ? l.slice(0, n) : l);
  }
  /* 選項的順序（或猜條號的四個條文），出題時決定，重新整理也不會變 */
  function ready(id) {
    var t = item(id), o = { id: id };
    if (t && t.kind === 'quiz' && t.q.k !== 'tf') o.p = mix(t.q.o.map(function (x, i) { return i; }));
    if (t && t.kind === 'no') o.p = mix(mix(mates(t.law)).slice(0, 3).concat(t.law));
    return o;
  }

  window.REV = { GAP: GAP, day: day, chapters: chapters, item: item, get: get, hit: hit, add: add, drop: drop, book: book, due: due, when: when, draw: draw, ready: ready, blanks: blanks, grave: grave, size: function (k, c, l) { return pool(k, c, l).length; } };
})();
