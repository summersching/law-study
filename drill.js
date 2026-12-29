/* drill.js — 申論題的小練習：圈線索、選答案、分分看、填句型
   （考古題頁的「拆題」「填句型」、申論教室的句型、講義每一章的「申論練一招」共用；放在 blocks.js、store.js 後面）
   ------------------------------------------------------------------
   一份練習 x，要做哪幾種就寫哪幾種：
     tap  圈線索  { q:[題目，一段一個字串], clue:[[線索的原文, 為什麼重要]…], h 標題, note 上面那行字, bg 多圈的怎麼說 }
                  文字照標點切成小段；字串裡有「｜」就改照「｜」切（畫面上看不到）。沒有線索的那一段不能點
     ask  選答案  [{ c 第幾條線索, q 問題, o:[選項…], w 為什麼, a 第幾個對 }…]
     sort 分分看  { h 標題, note, o:[選項…], l:[[要分的, 第幾個選項對, 為什麼]…] }
     fill 填句型  [{ k 標題｜爭點｜規定｜套用｜兩說｜競合｜結論, h 寫什麼, s '甲將小狗[1]，已破壞 A 的[2]。', b:[[[選項…], 為什麼]…] }…]
     v 題目改過就加 1，舊的作答會自動作廢　　grave 沉重的題目，對錯的說法不開玩笑
   選項的第一個就是答案，畫面上會換順序（同一題每次打開都一樣）；ask 寫了 a 的，照原本的順序排。
   紀錄：law_kgd { 代號: { v, c:[圈了哪幾小段], k:1 對過答案了, a:{選答案}, l:{分分看}, f:{填句型}, w:1 自己寫過一次 } }
   DRILL.html(代號, x, ['tap','ask','sort'], o)  畫出來；前一種做完，下一種才出現。
                 o = { head:{tap:[標題, 說明]…} 每一種前面的小標, end 全部做完才出現的 HTML, blank:1 當作還沒作答 }
   DRILL.block(區塊, ctx)       講義的 drill 區塊 { h, x 為什麼要這樣寫, eg, no, z 練完說的話, tap…fill }
   DRILL.done(代號, x, 哪幾種)  做完了沒有　　DRILL.wrote(代號, x)  記下自己寫過一次
   DRILL.on = function (代號) {}   每答一次就呼叫 */
(function () {
  'use strict';
  var B = window.BLK, K = window.CAST, S = window.STORE, E = B.esc, BOX = {}, ALL = ['tap', 'ask', 'sort', 'fill'], KEY = { ask: 'a', sort: 'l', fill: 'f' }, NO = '①②③④⑤';
  var TONE = { '標題': 'purple', '爭點': 'purple', '規定': 'blue', '套用': 'amber', '兩說': 'coral', '競合': 'teal', '結論': 'teal' };
  var WIN = ['答對了！', '就是這個！', '獬獬點點頭。'], LOSE = ['差一點，看看理由：', '獬獬搖搖頭：', '再想一下：'];

  /* ---- 紀錄 ---- */
  function st(id, x, blank) {
    var s = blank ? null : S.getIn('law_kgd', id, null), v = x && x.v || 1;
    if (!s || typeof s !== 'object' || (s.v || 1) !== v) s = {};
    function o(k) { return s[k] && typeof s[k] === 'object' && !Array.isArray(s[k]) ? s[k] : {}; }
    return { v: v, c: Array.isArray(s.c) ? s.c : [], k: s.k ? 1 : 0, a: o('a'), l: o('l'), f: o('f'), w: s.w ? 1 : 0 };
  }
  function put(id, s) {
    var o = { v: s.v }, n = 0;
    if (s.c.length) { o.c = s.c; n++; }
    ['a', 'l', 'f'].forEach(function (k) { if (Object.keys(s[k]).length) { o[k] = s[k]; n++; } });
    if (s.k) { o.k = 1; n++; }
    if (s.w) { o.w = 1; n++; }
    S.setIn('law_kgd', id, n ? o : undefined);
  }
  function blanks(x) { return x.fill.reduce(function (n, f) { return n + f.b.length; }, 0); }
  function size(x, p) { return p === 'ask' ? x.ask.length : p === 'sort' ? x.sort.l.length : blanks(x); }
  function full(x, p, s) { if (p === 'tap') return !!s.k; for (var i = size(x, p); i--;) if (s[KEY[p]][i] == null) return false; return true; }
  function done(id, x, parts) { var s = st(id, x); return parts.every(function (p) { return !x[p] || full(x, p, s); }); }
  /* 做完以後，對了幾個：線索一條算一個 */
  function score(x, parts, s) {
    var ok = 0, all = 0;
    parts.forEach(function (p) {
      var i, n = p === 'tap' ? x.tap.clue.length : size(x, p), y = p === 'tap' ? found(pieces(x.tap), s.c, n) : null;
      for (i = 0; i < n; i++) if (y ? y[i] : s[KEY[p]][i] === (p === 'ask' ? x.ask[i].a || 0 : p === 'sort' ? x.sort.l[i][1] : 0)) ok++;
      all += n;
    });
    return [ok, all];
  }
  function wrote(id, x) { var s = st(id, x); s.w = 1; put(id, s); }

  /* 選項換順序：用代號算出來的，每次打開都一樣 */
  function order(key, n) {
    var h = 7, l = [], i, j, t;
    for (i = 0; i < key.length; i++) h = (Math.imul(h, 31) + key.charCodeAt(i)) >>> 0;
    for (i = 0; i < n; i++) l.push(i);
    for (i = n - 1; i > 0; i--) { h = (Math.imul(h, 1103515245) + 12345) >>> 0; j = (h >>> 16) % (i + 1); t = l[i]; l[i] = l[j]; l[j] = t; }
    return l;
  }
  /* 「第 208 條」「3 月」不要從中間斷行 */
  function nb(s) { return E(s).replace(/(第|之) (?=\d)/g, '$1\u00a0').replace(/(\d) (?=[\u4e00-\u9fff])/g, '$1\u00a0').replace(/(條(?:之\u00a0\d+)?)第/g, '$1<wbr>第'); }
  function fb(ok, w, i, x) { return '<div class="fb ' + (ok ? 'ok' : 'bad') + '" tabindex="-1" role="status"><b>' + (x.grave ? (ok ? '答對了。' : '答錯了，看看理由。') : (ok ? WIN : LOSE)[i % 3]) + '</b>' + B.rich(w) + '</div>'; }

  /* ---- 圈線索 ---- */
  function cut(s) { return s.indexOf('｜') >= 0 ? s.split('｜') : s.match(/[^，。；？！：]+[，。；？！：]*[」』）]*|[，。；？！：」』）]+/g) || [s]; }
  /* 全部的小段：{ p 第幾段, t 文字, at 從第幾個字開始, k:[碰到第幾條線索], live 這一段有沒有線索 } */
  function pieces(t) {
    var out = [];
    t.q.forEach(function (s, p) {
      var raw = s.replace(/｜/g, ''), at = 0, r = t.clue.map(function (c) { return raw.indexOf(c[0]); }), live = r.some(function (n) { return n >= 0; });
      cut(s).forEach(function (w) {
        var k = [];
        r.forEach(function (n, i) { if (n >= 0 && n < at + w.length && n + t.clue[i][0].length > at) k.push(i); });
        out.push({ p: p, t: w, at: at, k: k, r: r, live: live }); at += w.length;
      });
    });
    return out;
  }
  function found(l, on, n) { var y = [], i; for (i = 0; i < n; i++) y.push(on.some(function (j) { return l[j] && l[j].k.indexOf(i) >= 0; })); return y; }
  /* 對完答案的一小段：線索的字變粗，前面放號碼 */
  function shown(r, t) {
    var out = '', p = 0;
    r.k.forEach(function (i) {
      var a = Math.max(r.r[i] - r.at, p), b = Math.min(r.r[i] + t.clue[i][0].length - r.at, r.t.length);
      if (b <= a) return;
      out += nb(r.t.slice(p, a)) + (r.r[i] >= r.at ? '<i>' + (i + 1) + '</i>' : '') + '<b>' + nb(r.t.slice(a, b)) + '</b>'; p = b;
    });
    return out + nb(r.t.slice(p));
  }
  function vTap(id, x, s) {
    var t = x.tap, l = pieces(t), n = t.clue.length, y = found(l, s.c, n), got = y.filter(Boolean).length, more = s.c.filter(function (j) { return l[j] && !l[j].k.length; }).length, h = '', p = -1;
    l.forEach(function (r, i) {
      if (r.p !== p) { h += (p < 0 ? '' : '</p>') + '<p>'; p = r.p; }
      var on = s.c.indexOf(i) >= 0;
      h += !r.live ? nb(r.t) : s.k ? '<span class="cl ' + (r.k.length ? (r.k.every(function (k) { return y[k]; }) ? 'hit' : 'miss') : on ? 'g' : 'z') + '">' + shown(r, t) + '</span>'
        : '<span class="cl' + (on ? ' on' : '') + '" role="button" tabindex="0" aria-pressed="' + on + '" data-d="cl:' + i + '">' + nb(r.t) + '</span>';
    });
    return '<div class="card dr-t" data-one="tap">' + (t.h ? '<h3>' + E(t.h) + '</h3>' : '') + (s.k ? '' : '<p class="told tight">' + (t.note ? B.rich(t.note) : '這裡有 ' + n + ' 條線索。覺得哪一句有用，就點那一句；再點一次，取消。') + '</p>') + '<div class="dr-q1">' + h + '</p></div>' +
      (!s.k ? '<p class="told" aria-live="polite">圈了 <b data-n>' + s.c.length + '</b> 個地方</p><div class="btnrow kgo"><button type="button" class="gobtn" data-d="check">對答案</button><button type="button" class="tbtn" data-d="check">想不出來，直接看</button></div>'
        : '<div class="fb ' + (got === n ? 'ok' : 'mid') + '" tabindex="-1" role="status"><b>' + (got === n ? n + ' 條線索，全部圈到！' : n + ' 條線索，你圈到 ' + got + ' 條。') + '</b>' + (got < n ? '有框線的，是漏掉的。' : '') + (more ? t.bg ? B.rich(t.bg) : '灰色的 ' + more + ' 句是背景：讓故事好讀，拿掉也不影響答案。' : '') + '</div>' +
          '<ol class="cll">' + t.clue.map(function (c, i) { return '<li class="' + (y[i] ? 'hit' : 'miss') + '"><b>' + (i + 1) + '</b><span><em>「' + nb(c[0]) + '」' + (y[i] ? '' : '<small>漏掉了</small>') + '</em>' + B.rich(c[1]) + '</span></li>'; }).join('') + '</ol>') + '</div>';
  }

  /* ---- 選答案 ---- */
  function askOne(id, x, s, i) {
    var q = x.ask[i], v = s.a[i], did = v != null, w = q.a || 0;
    return '<div class="card qq dr-a" data-one="ask:' + i + '"><p class="qt">' + (q.c ? '<span class="qn">線索 ' + q.c + '</span>' : '') + B.rich(q.q) + '</p><div class="opts">' + (q.a == null ? order(id + 'a' + i, q.o.length) : q.o.map(function (o, j) { return j; })).map(function (j, n) {
      var k = !did ? '' : j === w ? ' ok' : j === v ? ' bad' : '';
      return '<button type="button" class="opt' + k + '" data-d="ask:' + i + ':' + j + '"' + (did ? ' disabled' : '') + '><b>' + B.ABC[n] + '</b><span>' + B.rich(q.o[j]) + (did && j === w ? '<small>' + (j === v ? '你選的，正確' : '答案') + '</small>' : did && j === v ? '<small>你選的</small>' : '') + '</span></button>';
    }).join('') + '</div>' + (did ? fb(v === w, q.w, i, x) : '') + '</div>';
  }
  function vAsk(id, x, s) { return x.ask.map(function (q, i) { return askOne(id, x, s, i); }).join(''); }

  /* ---- 分分看 ---- */
  function sortOne(id, x, s, i) {
    var r = x.sort.l[i], v = s.l[i], o = x.sort.o;
    return '<li data-one="sort:' + i + '"><p>' + B.rich(r[0]) + '</p>' + (v == null ? '<div class="segc" role="group" aria-label="' + E(B.plain(r[0])) + '">' + o.map(function (t, j) { return '<button type="button" data-d="sort:' + i + ':' + j + '">' + E(t) + '</button>'; }).join('') + '</div>'
      : '<p class="dr-r ' + (v === r[1] ? 'ok' : 'no') + '" tabindex="-1" role="status"><b>' + E(o[r[1]]) + '</b><span>' + (v === r[1] ? '' : '你選「' + E(o[v] || '') + '」。') + B.rich(r[2]) + '</span></p>') + '</li>';
  }
  function vSort(id, x, s) { var t = x.sort; return '<div class="card dr-l">' + (t.h ? '<h3>' + E(t.h) + '</h3>' : '') + (t.note ? '<p class="told tight">' + B.rich(t.note) + '</p>' : '') + '<ul>' + t.l.map(function (r, i) { return sortOne(id, x, s, i); }).join('') + '</ul></div>'; }

  /* ---- 填句型 ---- */
  function fillOne(id, x, s, n) {
    var f = x.fill[n], at = 0, i, left = 0; for (i = 0; i < n; i++) at += x.fill[i].b.length;
    var line = B.rich(f.s).replace(/\[(\d)\]([，。、；：？！）」]*)/g, function (m, k, z) {
      var v = s.f[at + (+k) - 1], a = f.b[k - 1][0][0];
      return v == null ? '<span class="nw"><u class="dr-u">' + (f.b.length > 1 ? NO[k - 1] : '　') + '</u>' + z + '</span>' : '<b class="dr-u ' + (v === 0 ? 'y' : 'n') + '">' + nb(a) + '</b>' + z;
    });
    return '<div class="card dr-f" data-one="fill:' + n + '" data-c="' + (TONE[f.k] || 'purple') + '"><p class="dr-k"><i>' + E(f.k) + '</i>' + nb(f.h) + '</p><p class="dr-p">' + line + '</p>' + f.b.map(function (b, j) {
      var v = s.f[at + j], no = f.b.length > 1 ? '<b>' + NO[j] + '</b>' : ''; if (v == null) left++;
      return v == null ? '<div class="dr-b">' + no + '<div class="chips">' + order(id + 'f' + n + j, b[0].length).map(function (q) { return '<button type="button" class="tbtn" data-d="fill:' + n + ':' + (at + j) + ':' + q + '">' + nb(b[0][q]) + '</button>'; }).join('') + '</div></div>'
        : '<p class="dr-r ' + (v === 0 ? 'ok' : 'no') + '" data-f="' + (at + j) + '" tabindex="-1" role="status">' + (no || '<b>' + (v === 0 ? '對' : '不對') + '</b>') + '<span>' + (v === 0 ? '' : '你選「' + nb(b[0][v] || '') + '」。') + B.rich(b[1]) + '</span></p>';
    }).join('') + '</div>';
  }
  function vFill(id, x, s) { return x.fill.map(function (f, n) { return fillOne(id, x, s, n); }).join(''); }

  var VIEW = { tap: vTap, ask: vAsk, sort: vSort, fill: vFill }, ONE = { ask: askOne, sort: sortOne, fill: fillOne };

  /* ---- 整份練習：做完一種，下一種才出現 ---- */
  function tail(id, x, s) { var e = BOX[id].o.end || '', r = typeof e === 'function' ? score(x, BOX[id].p, s) : 0; return (r ? e(r[0], r[1]) : e) + '<p class="again"><button type="button" class="tbtn" data-d="redo">再練一次</button></p>'; }
  function inner(id) {
    var b = BOX[id], x = b.x, s = st(id, x, b.o.blank), open = true, hd = b.o.head || {};
    return b.p.map(function (p) {
      var h = '<div class="dr-s" data-step="' + p + '"' + (open ? '' : ' hidden') + '>' + (hd[p] ? '<div class="sub"><h2 tabindex="-1">' + hd[p][0] + '</h2><p>' + hd[p][1] + '</p></div>' : '') + VIEW[p](id, x, s) + '</div>';
      open = open && full(x, p, s);
      return h;
    }).join('') + '<div class="dr-s" data-step="end"' + (open ? '' : ' hidden') + '>' + (open ? tail(id, x, s) : '') + '</div>';
  }
  function html(id, x, parts, o) {
    BOX[id] = { x: x, p: parts.filter(function (p) { return x[p]; }), o: o || {} };
    return '<div class="dr" data-dr="' + id + '">' + B.within(x.w || '', function () { return inner(id); }) + '</div>';
  }
  function block(b, c) {
    return '<div class="blk dr-z" id="s-drill"><div class="card"><span class="pill">申論練一招</span><h3 data-say>' + B.hsoft(b.h) + '</h3><p data-say>' + B.rich(b.x) + '</p>' + B.eg(b.eg) + B.eg(b.no, 1) + '</div>' +
      html(c.id, b, ALL, { blank: c.blank, end: function (ok, all) { return '<div class="fb ' + (ok === all ? 'ok"><b>全部答對，這一招會了！' : 'mid"><b>練完了，答對 <span class="nw">' + ok + '／' + all + '。</span>') + '</b>' + (ok === all ? '' : '答錯的，理由再看一次就好。') + B.rich(b.z) + '<div class="btnrow kgo"><a class="tbtn" href="考古題.html#room">去申論教室，看完整的六步</a></div></div>'; } }) + '</div>';
  }

  /* ---- 按了什麼 ---- */
  function act(t) {
    var root = t.closest('[data-dr]'), id = root && root.dataset.dr, b = id && BOX[id]; if (!b) return;
    var x = b.x, s = st(id, x), a = t.dataset.d.split(':'), i = +a[1], n, f, box, open = true;
    function part(k) { return root.querySelector('[data-one="' + k + '"]'); }
    if (a[0] === 'cl') {   /* 圈起來、取消 */
      n = s.c.indexOf(i); if (n < 0) s.c.push(i); else s.c.splice(n, 1);
      s.c.sort(function (p, q) { return p - q; }); put(id, s);
      t.classList.toggle('on', n < 0); t.setAttribute('aria-pressed', n < 0); root.querySelector('[data-n]').textContent = s.c.length;
      return;
    }
    B.within(x.w || '', function () {
      if (a[0] === 'redo') {
        b.p.forEach(function (p) { if (p === 'tap') { s.c = []; s.k = 0; } else s[KEY[p]] = {}; });
        put(id, s); root.innerHTML = inner(id); root.scrollIntoView({ block: 'start' }); f = root.querySelector('h2,.cl,button');
      } else if (a[0] === 'check') {   /* 對答案：題目留在原來的位置 */
        n = part('tap').getBoundingClientRect().top; s.k = 1; put(id, s);
        part('tap').outerHTML = vTap(id, x, s); box = part('tap'); scrollBy(0, box.getBoundingClientRect().top - n);
        f = box.querySelector('.fb'); n = f.getBoundingClientRect().top;
        if (n < 60 || n > innerHeight - 90) f.scrollIntoView({ block: 'center' });
      } else {   /* ask:第幾題:選了什麼　sort:第幾列:選了什麼　fill:第幾句:第幾個空格:選了什麼 */
        n = a[0] === 'fill' ? +a[2] : i; if (s[KEY[a[0]]][n] != null) return;
        s[KEY[a[0]]][n] = +a[a.length - 1]; put(id, s);
        part(a[0] + ':' + i).outerHTML = ONE[a[0]](id, x, s, i);
        f = part(a[0] + ':' + i).querySelector(a[0] === 'fill' ? '[data-f="' + n + '"]' : '.fb,.dr-r');
      }
    });
    if (done(id, x, b.p)) root.querySelector('[data-step="end"]').innerHTML = B.within(x.w || '', function () { return tail(id, x, s); });
    b.p.concat('end').forEach(function (p) { root.querySelector('[data-step="' + p + '"]').hidden = !open; if (p !== 'end') open = open && full(x, p, s); });
    if (f) f.focus({ preventScroll: true });
    if (window.DRILL.on) window.DRILL.on(id);
  }
  document.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('[data-d]'); if (t) act(t); });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('span[role=button][data-d]')) { e.preventDefault(); act(e.target); } });

  window.DRILL = { html: html, block: block, done: done, wrote: wrote, cut: cut, state: st, on: null };
})();
