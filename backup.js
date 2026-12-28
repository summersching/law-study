/* backup.js — 換手機、換瀏覽器的時候，把學習紀錄帶著走（關於.html 的 #rec；放在 store.js、cast.js 後面）
   ------------------------------------------------------------------
   帶走的是純文字檔：前面兩行說明，後面一段 JSON
     { app: 'law-study', v: 1, at: '2026-12-25', data: { law_stamp: …, law_rev: …, … } }
   只帶 KEY 裡列出來的學習紀錄。進入密碼、字級、主題都不帶。
   放進來以前，每一格都檢查名稱、型別、範圍，不對的那一格丟掉；檔案裡的字不會被當成網頁內容。
   BACKUP.text()             這台的紀錄 → 要帶走的文字
   BACKUP.read(文字)         → { at, data }；看不懂就丟出 Error，訊息直接給人看
   BACKUP.merge(這台, 檔案)  兩邊都留：結案日留早的；答案留這台的，沒做過的補上；錯題留比較需要複習的那一份
   BACKUP.put(data)          整份寫進去，沒有的項目就清掉
   law_bak { at, data }      放進來以前的樣子，給「復原」用。復原時兩份對調，所以還可以再換回來 */
(function () {
  'use strict';
  var S = window.STORE, APP = 'law-study', MAX = 2e6, $ = function (id) { return document.getElementById(id); };
  var CH = /^[a-z]{2,12}-\d{1,3}$/, KG = /^\d{3}-\d{4}-\d{1,2}$/, ESSAY = /^\d{3}-\d{5}-\d$/,
    QID = /^(?:kg:\d{3}-\d{4}-\d{1,2}|(?:(?:no|fill):)?[a-z]{2,12}(?:-\d{1,4}){1,3}(?::\d{1,3})?)$/;

  /* ---- 每一種紀錄長什麼樣子；回傳 null = 沒有 ---- */
  function int(v, a, b) { return typeof v === 'number' && v % 1 === 0 && v >= a && v <= b; }
  function map(o, key, f) {
    if (!o || typeof o !== 'object' || Array.isArray(o)) return null;
    var r = {};
    Object.keys(o).forEach(function (k) { var v = key.test(k) ? f(o[k]) : undefined; if (v !== undefined) r[k] = v; });
    return r;
  }
  function num(a, b) { return function (v) { return int(v, a, b) ? v : undefined; }; }
  function one(l) { return function (v) { return l.indexOf(v) >= 0 ? v : null; }; }
  var KEY = {
    law_stamp: function (o) { return map(o, CH, function (v) { return typeof v === 'string' && /^\d{2,3}\.\d{1,2}\.\d{1,2}$/.test(v) ? v : undefined; }); },
    law_quiz: function (o) { return map(o, CH, function (q) { var a = q && int(q.v, 1, 9999) ? map(q.a, /^\d{1,2}$/, num(0, 9)) : null; return a ? { v: q.v, a: a } : undefined; }); },
    law_les: function (o) { return map(o, CH, function (l) { return Array.isArray(l) && l.length && l.length < 21 && l.every(function (n, i) { return int(n, 1, 20) && l.indexOf(n) === i; }) ? l : undefined; }); },
    law_case: function (o) { return map(o, CH, num(0, 9)); },
    law_rev: function (o) {
      return map(o, QID, function (r) {
        if (!r || !(int(r.v, 1, 9999) || typeof r.v === 'string' && r.v.length < 60) || !int(r.n, 0, 9) || !int(r.d, 1, 99999)) return undefined;
        return { v: r.v, n: r.n, d: r.d, w: int(r.w, 0, 99999) ? r.w : 0 };
      });
    },
    law_seen: function (o) { return map(o, QID, num(1, 99999)); },
    law_kg: function (o) { return map(o, KG, num(0, 3)); },
    law_kge: function (o) { return map(o, ESSAY, function (l) { return Array.isArray(l) && l.length && l.length < 100 && l.every(function (n, i) { return int(n, 0, 99) && l.indexOf(n) === i; }) ? l : undefined; }); },
    law_kgd: function (o) {
      return map(o, /^(?:room|[a-z]{2,12}-\d{1,3}|\d{3}-\d{5}-\d)$/, function (s) {
        if (!s || typeof s !== 'object') return undefined;
        var r = { v: int(s.v, 1, 9999) ? s.v : 1 }, n = 0;
        if (Array.isArray(s.c) && s.c.length && s.c.length < 400 && s.c.every(function (x, i) { return int(x, 0, 999) && s.c.indexOf(x) === i; })) { r.c = s.c; n++; }
        ['a', 'l', 'f'].forEach(function (k) { var m = map(s[k], /^\d{1,2}$/, num(0, 9)); if (size(m)) { r[k] = m; n++; } });
        ['k', 'w'].forEach(function (k) { if (s[k] === 1) { r[k] = 1; n++; } });
        return n ? r : undefined;
      });
    },
    law_kgw: function (o) { return map(o, ESSAY, function (t) { return typeof t === 'string' && t.trim() && t.length <= 20000 ? t : undefined; }); },
    law_last: function (o) { return o && typeof o.ch === 'string' && CH.test(o.ch) && /^(case|idea|way|exam|prac)$/.test(o.s) ? int(o.l, 1, 20) ? { ch: o.ch, s: o.s, l: o.l } : { ch: o.ch, s: o.s } : null; },
    law_set: function (o) {
      return o && /^(quiz|fill|no|kg)$/.test(o.kind) && typeof o.ch === 'string' && (o.ch === 'all' || CH.test(o.ch)) && [0, 5, 10].indexOf(o.n) >= 0 ? { kind: o.kind, ch: o.ch, n: o.n, fold: o.fold ? 1 : 0 } : null;
    },
    law_level: one(['base', 'exam']),
    law_mode: one(['full', 'quick'])
  };
  var NAMES = Object.keys(KEY);

  function clean(d) { var o = {}; NAMES.forEach(function (k) { var v = d && KEY[k](d[k]); if (v != null) o[k] = v; }); return o; }
  function raw() { var o = {}; NAMES.forEach(function (k) { var v = S.get(k, null); if (v != null) o[k] = v; }); return o; }
  function put(d) { NAMES.forEach(function (k) { if (d[k] == null) { S.set(k, null); try { localStorage.removeItem(k); } catch (e) {} } else S.set(k, d[k]); }); }
  function size(o) { return o ? Object.keys(o).length : 0; }
  /* 申論題：打過分、拆過題、寫過的都算，同一題只算一次 */
  function essays(d) { var o = {}; ['law_kge', 'law_kgd', 'law_kgw'].forEach(function (k) { Object.keys(d[k] || {}).forEach(function (id) { if (ESSAY.test(id)) o[id] = 1; }); }); return size(o); }
  function count(d) { return { stamp: size(d.law_stamp), quiz: size(d.law_quiz), rev: size(d.law_rev), kg: size(d.law_kg), kge: essays(d) }; }
  function none(d) { return !(size(d.law_stamp) + size(d.law_quiz) + size(d.law_rev) + size(d.law_case) + size(d.law_seen) + size(d.law_kg) + size(d.law_kge) + size(d.law_kgd) + size(d.law_kgw) + size(d.law_les)) && !d.law_last; }

  /* ---- 帶走 ---- */
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function today() { var d = new Date(); return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); }
  function roc(s) { var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); return m ? (m[1] - 1911) + ' 年 ' + +m[2] + ' 月 ' + +m[3] + ' 日' : ''; }
  function name() { var t = today().split('-'); return '法律學習紀錄-' + (t[0] - 1911) + t[1] + t[2] + '.txt'; }
  function text() {
    return '法律學習的學習紀錄，民國 ' + roc(today()) + '存的。\n到新手機打開法律學習，在「關於」頁的「換手機，紀錄帶著走」選這個檔案，就能放回去。下面的內容請不要改。\n\n' +
      JSON.stringify({ app: APP, v: 1, at: today(), data: clean(raw()) }) + '\n';
  }

  /* ---- 放進來：先看懂 ---- */
  function read(t) {
    var i, j, o, d;
    t = String(t || '');
    if (t.length > MAX) throw new Error('檔案太大了，不是這裡存的紀錄。');
    i = t.indexOf('{'); j = t.lastIndexOf('}');
    if (i < 0) throw new Error('裡面沒有學習紀錄。請選名稱是「法律學習紀錄」開頭的檔案。');
    try { o = JSON.parse(t.slice(i, j + 1)); } catch (e) {
      throw new Error(t.indexOf('"' + APP + '"') < 0 ? '裡面沒有學習紀錄。請選名稱是「法律學習紀錄」開頭的檔案。' : '內容不完整，可能傳的時候被切掉了。請回舊手機，改用「存成檔案」再傳一次。');
    }
    if (!o || o.app !== APP) throw new Error('這不是法律學習的紀錄。');
    if (!int(o.v, 1, 1)) throw new Error('這份紀錄是比較新的網站存的。請重新整理這一頁，再試一次。');
    d = clean(o.data);
    if (none(d)) throw new Error('這份紀錄是空的。');
    return { at: roc(o.at) ? o.at : '', data: d };
  }

  /* ---- 放進來：合併 ---- */
  function when(s) { var p = s.split('.'); return p[0] * 1e4 + p[1] * 100 + +p[2]; }
  var BOTH = {   /* a = 這台的，b = 檔案裡的 */
    law_les: function (a, b) { return a.concat(b.filter(function (n) { return a.indexOf(n) < 0; })).sort(function (x, y) { return x - y; }); },
    law_case: function (a) { return a; },
    law_kg: function (a) { return a; },
    law_kge: function (a) { return a; },
    law_kgd: function (a, b) {   /* 圈的線索整份留一邊（對過答案的那一邊），其他一格一格補 */
      if (a.v !== b.v) return a.v > b.v ? a : b;
      var r = { v: a.v }, c = a.k ? a : b.k ? b : a.c ? a : b;
      if (c.c) r.c = c.c; if (c.k) r.k = 1; if (a.w || b.w) r.w = 1;
      ['a', 'l', 'f'].forEach(function (k) { var m = {}; [b[k], a[k]].forEach(function (x) { Object.keys(x || {}).forEach(function (i) { m[i] = x[i]; }); }); if (size(m)) r[k] = m; });
      return r;
    },
    law_kgw: function (a, b) {   /* 兩邊寫的不一樣，就都留下來 */
      return a.indexOf(b) >= 0 ? a : b.indexOf(a) >= 0 ? b : (a + '\n\n──── 下面是另一台寫的 ────\n\n' + b).slice(0, 20000);
    },
    law_seen: function (a, b) { return Math.max(a, b); },
    law_stamp: function (a, b) { return when(a) <= when(b) ? a : b; },
    law_quiz: function (a, b) {
      if (a.v !== b.v) return a.v > b.v ? a : b;
      var r = {}; [b.a, a.a].forEach(function (x) { Object.keys(x).forEach(function (i) { r[i] = x[i]; }); });
      return { v: a.v, a: r };
    },
    law_rev: function (a, b) {
      if (a.v !== b.v) return typeof b.v === 'number' && b.v > a.v ? b : a;
      return { v: a.v, n: Math.min(a.n, b.n), d: Math.min(a.d, b.d), w: Math.max(a.w, b.w) };
    }
  };
  function merge(me, it) {
    var o = {};
    NAMES.forEach(function (k) {
      var a = me[k], b = it[k], r;
      if (a == null || b == null || !BOTH[k]) { if (a != null || b != null) o[k] = a != null ? a : b; return; }
      r = {};
      Object.keys(b).forEach(function (i) { r[i] = b[i]; });
      Object.keys(a).forEach(function (i) { r[i] = i in b ? BOTH[k](a[i], b[i]) : a[i]; });
      o[k] = r;
    });
    return o;
  }
  window.BACKUP = { text: text, read: read, merge: merge, put: put, now: function () { return clean(raw()); } };

  /* ================= 畫面 ================= */
  var box = $('rec'); if (!box) return;
  var got = null, how = 'add';
  function works() { try { localStorage.setItem('law_try', '1'); localStorage.removeItem('law_try'); return true; } catch (e) { return false; } }
  function told(d) { var c = count(d); return '結案 ' + c.stamp + '\u00a0章、練習過 ' + c.quiz + '\u00a0章、' + (c.kg ? '考古題 ' + c.kg + '\u00a0題、' : '') + (c.kge ? '申論題 ' + c.kge + '\u00a0題、' : '') + '錯題本 ' + c.rev + '\u00a0題'; }
  function said(t) { $('recSaid').textContent = t; }
  function shareable() { try { return !!(navigator.canShare && navigator.share && navigator.canShare({ files: [new File(['a'], 'a.txt', { type: 'text/plain' })] })); } catch (e) { return false; } }
  function btn(k, t, main) { return '<button type="button" class="' + (main ? 'gobtn' : 'tbtn') + '" data-rec="' + k + '">' + t + '</button>'; }

  function drawOut() {
    var d = clean(raw()), no = none(d), sh = shareable();
    $('recNow').textContent = no ? '紙箱準備好了。這台還沒有紀錄，從舊手機搬過來吧！' : '搬家囉！這台現在有：' + told(d) + '。我來扛！';
    $('recOut').innerHTML = no ? '<p class="told">這台還沒有紀錄，不用帶走。</p>' : (sh ? btn('share', '傳給自己', 1) : '') + btn('save', '存成檔案', !sh) + btn('copy', '複製文字');
  }
  /* 上次放進來以前的樣子還留著：可以復原 */
  function drawBak() {
    var b = S.get('law_bak', null);
    $('recIn').innerHTML = b && b.data ? '<p class="told">上次放進來以前的紀錄還留著（' + told(clean(b.data)) + '）。</p><div class="btnrow">' + btn('undo', '換回那一份') + '</div>' : '';
  }
  var HOW = { add: '兩邊的紀錄都留下來。同一題兩邊都有，就留比較需要複習的那一份。', swap: '這台原本的紀錄拿掉，換成檔案裡的。放進來以後還可以復原。' };
  function drawIn() {
    var a = clean(raw()), x = count(a), y = count(got.data), no = none(a);
    function tr(t, k, u) { return '<tr><th scope="row">' + t + '</th><td>' + x[k] + ' ' + u + '</td><td>' + y[k] + ' ' + u + '</td></tr>'; }
    $('recIn').innerHTML = '<div class="mvin"><h3 tabindex="-1">看懂了' + (got.at ? '，這是 ' + roc(got.at) + '存的' : '') + '</h3>' +
      '<table><thead><tr><td></td><th scope="col">這台現在</th><th scope="col">帶來的</th></tr></thead><tbody>' + tr('結案', 'stamp', '章') + tr('練習過', 'quiz', '章') + (x.kg + y.kg ? tr('考古題', 'kg', '題') : '') + (x.kge + y.kge ? tr('申論題', 'kge', '題') : '') + tr('錯題本', 'rev', '題') + '</tbody></table>' +
      (no ? '' : '<div class="segc" role="group" aria-label="怎麼放進來">' + [['add', '兩邊合併'], ['swap', '整個換掉']].map(function (r) { return '<button type="button" data-rec="' + r[0] + '" class="' + (how === r[0] ? 'on' : '') + '" aria-pressed="' + (how === r[0]) + '">' + r[1] + '</button>'; }).join('') + '</div><p class="told">' + HOW[how] + '</p>') +
      '<div class="btnrow">' + btn('go', '放進來', 1) + btn('no', '先不要') + '</div></div>';
  }
  function good(h, t, b) { $('recIn').innerHTML = '<div class="fb ok" role="status"><b>' + h + '</b>' + t + '<div class="btnrow">' + b + '</div></div>'; }
  function bad(t) { got = null; $('recIn').innerHTML = '<div class="fb bad" role="alert"><b>放不進來</b><span></span></div>'; $('recIn').querySelector('span').textContent = t; }
  function take(t) {
    try { got = read(t); } catch (e) { return bad(e.message); }
    how = 'add'; drawIn(); show($('recIn'));
    var h = $('recIn').querySelector('h3'); if (h && document.activeElement !== $('recText')) h.focus({ preventScroll: true });
  }
  function show(e) { var r = e.getBoundingClientRect(); if (r.bottom > innerHeight - 10) scrollBy({ top: Math.min(r.bottom - innerHeight + 16, r.top - 60), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }

  /* ---- 三種帶走的方法 ---- */
  function save() {
    var a = document.createElement('a'), u = URL.createObjectURL(new Blob([text()], { type: 'text/plain;charset=utf-8' }));
    a.href = u; a.download = name(); document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
    said('存好了，檔名是「' + name() + '」。把它傳到新手機，再做第 ② 步。');
  }
  function share() {
    navigator.share({ files: [new File([text()], name(), { type: 'text/plain' })] }).then(function () { said('傳好了。接下來，到新手機做第 ② 步。'); },
      function (e) { if (e && e.name === 'AbortError') said(''); else save(); });
  }
  function copy() {
    var ok = function () { said('複製好了。貼到 LINE 或備忘錄傳給自己，再到新手機做第 ② 步。'); };
    var hand = function () {   /* 不給用剪貼簿：放進文字框、幫忙選起來 */
      var t = $('recText'); t.closest('details').open = true; t.value = text(); t.focus(); t.select(); said('文字放在下面的框框裡，也幫你選起來了，請長按複製。');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text()).then(ok, hand); else hand();
  }

  box.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-rec]'), k = t && t.dataset.rec, b, now;
    if (!k) return;
    if (k === 'save') save();
    else if (k === 'share') share();
    else if (k === 'copy') copy();
    else if (k === 'pick') $('recFile').click();
    else if (k === 'add' || k === 'swap') { how = k; drawIn(); box.querySelector('[data-rec=' + k + ']').focus({ preventScroll: true }); }
    else if (k === 'no') { got = null; $('recText').value = ''; drawBak(); }
    else if (k === 'go' && got) {
      if (!works()) return bad('這個瀏覽器不讓網站存資料，可能開了無痕模式。換一般模式再試一次。');
      now = raw(); S.set('law_bak', { at: today(), data: now });
      put(how === 'swap' ? got.data : merge(clean(now), got.data));
      got = null; $('recText').value = ''; drawOut();
      good('放好了！', '這台現在有：' + told(clean(raw())) + '。', '<a class="tbtn" href="練習.html">去練習</a>' + btn('undo', '復原'));
      show($('recIn'));
    } else if (k === 'undo') {
      b = S.get('law_bak', null); if (!b || !b.data) return drawBak();
      now = raw(); put(b.data); S.set('law_bak', { at: today(), data: now }); drawOut();
      good('換回來了', '這台現在有：' + told(clean(raw())) + '。', btn('undo', '再換一次'));
    }
  });
  $('recFile').addEventListener('change', function () {
    var f = this.files && this.files[0], r; this.value = '';
    if (!f) return;
    if (f.size > MAX * 3) return bad('檔案太大了，不是這裡存的紀錄。');
    r = new FileReader(); r.onload = function () { take(r.result); }; r.onerror = function () { bad('這個檔案打不開，請再選一次。'); }; r.readAsText(f, 'utf-8');
  });
  $('recText').addEventListener('input', function () { if (this.value.trim()) take(this.value); else { got = null; drawBak(); } });

  drawOut(); drawBak();
})();
