/* kg.js — 考古題：載入題目、畫一題和它的詳解（考古題頁、練習頁共用；放在 kg_data.js、blocks.js、sheet.js 後面）
   ------------------------------------------------------------------
   題號：115-1301-5 = 115 年、1301 那份試卷、第 5 題。目錄在 kg_data.js（KGD），題目和詳解分成好幾個檔，要看的時候才載入。
   KG.need(題號們, 好了, 失敗)   先把要用的檔載入；都有了就馬上呼叫「好了」
   KG.put(資料)                  kg-115-1301.js 之類的檔案用這個把題目放進來
   KG.has(題號)                  這一題有沒有詳解　　KG.get(題號)  題目和詳解（要先 need）
   KG.name(題號)                 { y 年, s 科目, k 科目代號, n 第幾題, t '115 年・刑法 第 5 題' }
   KG.good(題號, 選了什麼)       有沒有答對（更正過答案的題目，兩個都算對）
   KG.card(題號, 選了什麼, o)    題目卡；還沒選就是四個按鈕，選了以後每個選項下面都有理由。o = { tag 上面那行小字, fresh 剛答完, note 答完多放的 }
   KG.more(題號)                 詳解的其他部分：這樣解、陷阱、比較表、實務、條文、同考點
   KG.tip(技巧代號)              一招解題技巧的完整說明
   申論題：代號 115-30120-1（目錄在 KGD.es），一樣先 need 再畫
   KG.essay(代號, 打勾的那幾項, 獬獬說的話)  題目、關係圖、爭點表、兩邊的說法、兩種寫法、架構、參考寫法、自己打分
   KG.pen(pen, 法規代號)         同一段的不及格版（紅筆改）和高分版（申論教室也用）　　KG.raw(字)  照原文、只做排版
   KG.score(代號, 打勾的那幾項)  { n 得到幾分, all 滿分, g:[[這個人得幾分, 滿分]…] } */
(function () {
  'use strict';
  var B = window.BLK, K = window.CAST, D = window.KGD, E = B.esc, BOX = {}, WAIT = {};
  var VER = (/\?v=\d+/.exec((document.currentScript || {}).src || '') || [''])[0];

  function has(id) { return !!(D.i[id] || D.es[id]); }
  function get(id) { return BOX[id] || null; }
  function put(o) { Object.keys(o).forEach(function (k) { BOX[k] = o[k]; }); }
  function file(id) { return id.split('-').slice(0, 2).join('-'); }
  function need(ids, ok, no) {
    var f = [], left, dead = false;
    ids.forEach(function (id) { if (has(id) && !BOX[id] && f.indexOf(file(id)) < 0) f.push(file(id)); });
    if (!f.length) return ok();
    left = f.length;
    f.forEach(function (n) {
      (WAIT[n] = WAIT[n] || []).push(function (e) { if (dead) return; if (e) { dead = true; if (no) no(); } else if (!--left) ok(); });
      if (WAIT[n].length > 1) return;
      var s = document.createElement('script');
      function end(e) { var w = WAIT[n]; WAIT[n] = null; if (e) s.remove(); w.forEach(function (g) { g(e); }); }
      s.src = 'kg-' + n + '.js' + VER; s.onload = function () { end(0); }; s.onerror = function () { end(1); };
      document.head.appendChild(s);
    });
  }
  function name(id) {
    var p = id.split('-'), r = D.p[p[1]].r.filter(function (x) { return +p[2] >= x[2] && +p[2] <= x[3]; })[0];
    return { y: p[0], s: r[1], k: r[0], n: +p[2], t: p[0] + '\u00a0年・' + r[1] + '・第\u00a0' + p[2] + '\u00a0題' };
  }
  function good(id, pick) { var a = get(id).a; return Array.isArray(a) ? a.indexOf(pick) >= 0 : a === pick; }
  function url(id) { var p = id.split('-'); return 'https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?t=Q&code=' + D.code[p[0]] + '&c=301&s=' + D.p[p[1]].s + '&q=1'; }

  /* 題目照原文，只做排版：①②③ 各自一行，數字旁邊不換行 */
  function raw(s) {
    return E(s).replace(/([^①②③④⑤⑥⑦、，和與及])([①②③④⑤⑥⑦])(?=[^①②③④⑤⑥⑦、，。和與及]{4})/g, '$1<br>$2')
      .replace(/(第|之) (?=\d)/g, '$1\u00a0').replace(/(\d) (?=[\u4e00-\u9fff])/g, '$1\u00a0').replace(/「不」|「未」|「非」/g, '<b>$&</b>');
  }
  var WIN = ['本庭判決：你勝訴！', '證據確鑿，答對了！', '獬獬收起角，點點頭。'], LOSE = ['被獬獬頂了一下。看看理由：', '證據不足，看看理由：', '這題敗訴，下次平反：'];

  function card(id, pick, o) {
    var q = get(id), did = pick != null, ok = did && good(id, pick), t = D.t[q.t], n = name(id), i3 = n.n % 3;
    o = o || {};
    return B.within(q.lw, function () {
      return '<div class="card qq kgq' + (o.fresh ? ' fresh' : '') + '" data-q="' + id + '"><p class="qt" data-say><span class="qn">' + (o.tag || n.t) + '</span>' + raw(q.q) + '</p><p class="kask">要選' + B.rich(q.ask) + '</p>' +
        (did ? '' : '<details class="more"><summary>提示：這題適合哪一招？</summary><p><b>' + E(t.n) + '</b>。' + B.rich(t.w) + '</p><ol>' + t.h.map(function (s) { return '<li>' + B.rich(s) + '</li>'; }).join('') + '</ol></details>') +
        '<div class="opts">' + q.o.map(function (x, i) {
          if (!did) return '<button type="button" class="opt" data-a="' + i + '"><b>' + B.ABC[i] + '</b><span>' + raw(x) + '</span></button>';
          var r = good(id, i), k = r ? ' ok' : i === pick ? ' bad' : '';
          return '<div class="opt' + k + '"><b>' + B.ABC[i] + '</b><span>' + raw(x) + (r || i === pick ? '<small>' + (r ? (i === pick ? '你選的，就是答案' : '答案') : '你選的') + '</small>' : '') +
            '<span class="why" data-say="' + B.ABC[i] + '，' + E(q.v[i] + '。' + B.plain(q.w[i])) + '"><i class="v' + (/^(這句錯|不|違反)/.test(q.v[i]) ? ' n' : '') + '">' + E(q.v[i]) + '</i>' + B.rich(q.w[i]) + '</span></span>' + (k === ' bad' && !q.grave ? '<i class="butt" aria-hidden="true">' + K.butt() + '<em>咚！</em></i>' : '') + '</div>';
        }).join('') + '</div>' +
        (did ? '<div class="fb ' + (ok ? 'ok' : 'bad') + '" role="status"><b>' + (q.grave ? (ok ? '答對了。' : '答錯了，看看理由。') : (ok ? WIN : LOSE)[i3]) + '</b><span data-say="考點：' + E(q.k + '。' + B.plain(q.s)) + '"><strong class="kp">' + E(q.k) + '</strong>' + B.rich(q.s) + '</span>' + (o.note || '') + '</div>' : '') + '</div>';
    });
  }
  function link(id) { return '<a class="tbtn" href="考古題.html#' + id + '">' + name(id).t + '</a>'; }
  function more(id) {
    var q = get(id), t = D.t[q.t], ch = q.ch && window.STORE.find(q.ch), e = (q.e || []).filter(has);
    return B.within(q.lw, function () {
      return '<div class="blk card kgx"><div class="h3r"><h3 data-say>這樣解</h3>' + (window.TTS ? window.TTS.btn() : '') + '</div><button type="button" class="pill" data-tip="' + q.t + '">' + E(t.n) + '</button><ol class="kst">' + q.h.map(function (s) { return '<li data-say>' + B.rich(s) + '</li>'; }).join('') + '</ol>' +
        '<div class="eg no"><i>' + (q.grave ? '小心' : '陷阱') + '</i><span data-say="' + (q.grave ? '小心：' : '陷阱：') + E(B.plain(q.x)) + '">' + B.rich(q.x) + '</span></div></div>' +
        (q.c ? B.render(Object.assign({ t: 'cmp' }, q.c), {}) : '') +
        (q.r || q.n ? '<div class="blk card kgx">' + (q.r ? '<h3 data-say>實務怎麼說</h3>' + [].concat(q.r).map(function (s) { return '<p data-say>' + B.rich(s) + '</p>'; }).join('') : '') + (q.n ? '<h3 data-say>補充</h3>' + [].concat(q.n).map(function (s) { return '<p data-say>' + B.rich(s) + '</p>'; }).join('') : '') + '</div>' : '') +
        (q.help ? '<div class="blk card kgx help">' + [].concat(q.help).map(function (s) { return '<p>' + B.rich(s) + '</p>'; }).join('') + '</div>' : '') +
        '<div class="blk card kgx">' + (q.l.length ? '<h3>用到的條文</h3><p class="told tight">點一下，看原文和白話。</p><div class="chips">' + q.l.map(function (l) { return '<button type="button" class="tbtn" data-law="' + l + '">' + B.cite(l) + '</button>'; }).join('') + '</div>' : '') +
        (e.length ? '<h3>同一個考點，也考過</h3><div class="chips">' + e.map(link).join('') + '</div>' : '') +
        '<h3>再多看一點</h3><div class="chips">' + (ch ? '<a class="tbtn" href="講義.html#' + q.ch + '">講義第 ' + ch.c.no + ' 章：' + E(ch.c.t) + '</a>' : '') + (q.u || []).map(function (u) { return '<a class="tbtn" href="' + E(u[1]) + '" target="_blank" rel="noopener">' + E(u[0]) + '</a>'; }).join('') + '<a class="tbtn" href="' + url(id) + '" target="_blank" rel="noopener">官方試題（PDF）</a></div></div>';
    });
  }
  function tip(k) {
    var t = D.t[k];
    return '<p>' + B.rich(t.w) + '</p><ol class="kst">' + t.h.map(function (s) { return '<li>' + B.rich(s) + '</li>'; }).join('') + '</ol>' + B.eg([t.eg]) + B.eg([t.no], 1);
  }

  /* ════════ 申論題 ════════ */
  /* 題目照原文；線索的位置先包起來，按了「圈出線索」才上色、標號碼 */
  function clues(s, l) {
    var at = l.map(function (c, i) { return [s.indexOf(c[0]), c[0], i + 1]; }).filter(function (r) { return r[0] >= 0; }).sort(function (a, b) { return a[0] - b[0]; }), o = '', p = 0;
    at.forEach(function (r) { o += raw(s.slice(p, r[0])) + '<span class="ck"><i>' + r[2] + '</i>' + raw(r[1]) + '</span>'; p = r[0] + r[1].length; });
    return o + raw(s.slice(p));
  }
  function score(id, got) {
    var n = 0, all = 0, k = 0, g = get(id).score.map(function (r) { var a = 0, b = 0; r.i.forEach(function (x) { b += x[0]; if (got.indexOf(k++) >= 0) a += x[0]; }); n += a; all += b; return [a, b]; });
    return { n: n, all: all, g: g };
  }
  /* 列表上要顯示的分數：題目還沒載入，用存在目錄裡的配分算 */
  function sum(id, got) { return D.es[id].g.reduce(function (v, n, i) { return v + (got.indexOf(i) >= 0 ? n : 0); }, 0); }
  function say(p) { return !p ? '寫到了就打勾。' : p < 40 ? '先把漏掉的爭點補起來，過兩天再寫一次。' : p < 60 ? '骨架有了，再把兩邊的說法和理由補上。' : p < 80 ? '主要的爭點都有寫到，接下來練把理由寫清楚。' : '幾乎都寫到了，獬獬收起角，點點頭。'; }
  var nb = B.nb;   /* 不做連結的地方用：「第 208 條」不要從中間斷行 */
  /* 條文按鈕，照法律分組；名稱只寫一次 */
  function groups(l) {
    var k = [], g = {};
    l.forEach(function (id) { var w = window.LAW_TEXT[id].law; if (!g[w]) { g[w] = []; k.push(w); } g[w].push(id); });
    return k.map(function (w) {
      var n = window.LAWS[w].n;
      return '<p class="lawg">' + E(n) + '</p><div class="chips">' + g[w].map(function (id) { return '<button type="button" class="tbtn" data-law="' + id + '" aria-label="' + E(B.cite(id)) + '">' + nb(B.cite(id).slice(n.length)) + '</button>'; }).join('') + '</div>';
    }).join('');
  }
  /* 參考寫法大約幾個字（取到百位）。考選部抽樣看錄取的人，一題多半不到 3,000 字：比這個長的，提醒先寫分數多的 */
  function size(x) {
    function len(s) { return B.plain(s).replace(/\s/g, '').length; }
    var n = Math.round(x.ans.reduce(function (v, a) { return a.p.reduce(function (u, p) { return u + len(p); }, v + len(a.h)); }, 0) / 100) * 100;
    return '這份大約 ' + n.toLocaleString('en-US') + ' 字' + (n > 3000 ? '，考場上不一定寫得完：先寫分數多的。' : '。');
  }
  /* 同一段，兩種寫法 */
  var TONE = { '爭點': 'purple', '規定': 'blue', '套用': 'amber', '結論': 'teal' };
  function pen(p, w) {
    var i = 0;
    return B.within(w, function () {
      return '<div class="blk card pen"><p class="pen-q" data-say="' + E('題目：' + p.q) + '"><b>題目</b>' + nb(p.q) + '</p>' +
        '<div class="pen-w no"><b>' + K.avatar('xie', 'mad') + '不及格版</b><em>先別急著下結論</em></div><div class="pen-p"><p data-say="' + E('不及格版：' + p.bad.replace(/[{}]/g, '')) + '">' + nb(p.bad).replace(/\{([^{}]*)([^{}])\}([，。；？！]?)/g, function (m, t, z, e) { i++; return '<s>' + t + '</s><span class="nw"><s>' + z + '</s><sup>' + i + '</sup>' + e + '</span>'; }) + '</p></div>' +
        '<ol class="pen-r">' + p.red.map(function (r) { return '<li data-say>' + B.rich(r) + '</li>'; }).join('') + '</ol>' +
        '<div class="pen-w ok"><b>' + K.avatar('xie', 'happy') + '高分版</b><em>就是這樣</em></div><div class="pen-p"><h4 data-say>' + B.words(nb(p.h)) + '</h4>' + p.s.map(function (r) { return '<p class="pen-s" data-c="' + TONE[r[0]] + '" data-say="' + E(r[0] + '。' + B.plain(r[1])) + '"><i>' + r[0] + '</i><span>' + B.rich(r[1]) + '</span></p>'; }).join('') + '</div></div>';
    });
  }
  function essay(id, got, bal) {
    var x = get(id), d = D.es[id], sc = score(id, got), k = 0, m = Math.max.apply(null, x.time.map(function (r) { return r[1]; }));
    function li(l) { return '<ul>' + l.map(function (s) { return '<li data-say>' + B.rich(s) + '</li>'; }).join('') + '</ul>'; }
    return B.within(x.w, function () {
      return '<div class="card kge" id="e-q"><p class="qt"><span class="qn">' + E(d.t) + '（' + x.p + ' 分）</span></p><div class="ekq">' + x.q.map(function (s) { return '<p data-say="' + E(s) + '">' + clues(s, x.clue) + '</p>'; }).join('') + '</div>' +
        '<div class="btnrow kgo"><button type="button" class="tbtn" data-clue aria-pressed="false" aria-controls="e-clue">圈出線索</button><a class="tbtn" href="' + E(d.u) + '" target="_blank" rel="noopener">官方試題（PDF）</a>' + (window.TTS ? window.TTS.btn() : '') + '</div>' +
        '<div id="e-clue" hidden><h4>考卷上的每一句都有用意</h4><ol class="kst">' + x.clue.map(function (c) { return '<li data-say="' + E(c[0] + '。' + B.plain(c[1])) + '">' + B.rich(c[1]) + '</li>'; }).join('') + '</ol></div></div>' +
        '<div class="hello">' + K.xie({ f: 'stern', p: 'exam' }) + '<p class="bal">' + (bal || '先別往下看。拿一張紙，把爭點一個一個列出來，再來對答案。') + '</p></div>' +
        '<nav class="chips ej" aria-label="跳到這一題的其他部分">' + [['fig', '關係圖'], ['pts', '爭點表'], ['two', '兩邊的說法'], ['pen', '兩種寫法'], ['plan', '架構'], ['ans', '參考寫法'], ['score', '自己打分']].map(function (r) { return '<button type="button" class="tbtn" data-jump="e-' + r[0] + '">' + r[1] + '</button>'; }).join('') + '</nav>' +
        '<div id="e-fig">' + B.render({ t: 'fig', h: '關係圖', f: x.f, alt: x.alt, cap: x.cap }, {}) + '</div>' +
        '<div id="e-pts">' + B.render(Object.assign({ t: 'cmp' }, x.pts), {}) + '</div>' +
        '<div class="blk card"><h3>' + x.m + ' 分鐘怎麼分</h3><ul class="tr abc">' + x.time.map(function (r) { return '<li><span class="a"><b>' + E(r[0]) + '</b><em>' + r[1] + ' 分鐘</em></span><span class="b"><i style="width:' + (r[1] / m * 100).toFixed(1) + '%"></i></span></li>'; }).join('') + '</ul><p class="told">這張考卷三小時、200 分。這樣分，最後還有時間檢查。</p></div>' +
        '<div class="sub" id="e-two"><h2>有爭議，兩邊都要寫</h2><p>寫完兩邊，一定要選一邊，再說為什麼。</p></div>' + x.two.map(function (c) { return B.render(Object.assign({ t: 'cmp' }, c), {}); }).join('') +
        (x.pen ? '<div class="sub" id="e-pen"><h2>同一段，兩種寫法</h2><p>挑這一題的一小段，看看差在哪裡。</p></div>' + pen(x.pen, x.w) : '') +
        '<div class="blk card" id="e-plan"><h3>架構：標題就寫結論</h3><ol class="epl">' + x.ans.map(function (a) { return '<li><b data-say>' + B.rich(a.h) + '</b>' + li(a.k) + '</li>'; }).join('') + '</ol></div>' +
        '<div class="blk card" id="e-ans"><h3>參考寫法</h3><p>自己寫完再打開，一段一段對。' + size(x) + '</p><div class="btnrow kgo"><button type="button" class="tbtn" data-ansall aria-pressed="false">全部打開</button></div>' + x.ans.map(function (a) { return '<details class="more"><summary>' + nb(a.h) + '</summary><div class="ans' + (/^（/.test(a.p[0]) ? ' e' : '') + '">' + a.p.map(function (s) { return '<p data-say>' + B.rich(s) + '</p>'; }).join('') + '</div></details>'; }).join('') +
        (x.off ? '<p class="told">爭點參考考選部公布的 ' + id.slice(0, 3) + ' 年<a href="https://wwwc.moex.gov.tw/main/news/wfrmNews.aspx?kind=3&amp;menu_id=42&amp;news_id=' + x.off + '" target="_blank" rel="noopener">評分要點</a>，內容用自己的話寫。</p>' : '') +
        '<p class="warn">這是學習用的參考寫法，不是官方答案。選另一邊的說法，理由寫得清楚，一樣可以拿分。</p></div>' +
        '<div class="blk card kgp" id="e-score"><h3>自己打分</h3><p class="tot" role="status"><b>' + sc.n + '</b><span>／' + sc.all + ' 分</span><em>' + say(sc.n) + '</em></p>' + x.score.map(function (g, i) {
          return '<h4><span>' + E(g.h) + '</span><small>' + sc.g[i][0] + '／' + sc.g[i][1] + '</small></h4><ul>' + g.i.map(function (r) { var y = got.indexOf(k) >= 0; return '<li><label class="' + (y ? 'y' : '') + '"><input type="checkbox" data-s="' + (k++) + '"' + (y ? ' checked' : '') + '><span>' + nb(B.plain(r[1])) + '</span><em>' + r[0] + ' 分</em></label></li>'; }).join('') + '</ul>';
        }).join('') + '<div class="btnrow kgo"><button type="button" class="tbtn" data-sclear>全部取消打勾</button></div><p class="told">配分是自己抓的，不是考選部的給分標準。</p></div>' +
        '<div class="blk card kgx"><h3>常見的失分</h3>' + li(x.lose) + '<h3>這題用到的寫法</h3><ol class="kst">' + x.use.map(function (u) { return '<li><b>' + E(D.e[u[0]].n) + '</b>：' + B.rich(u[1]) + '</li>'; }).join('') + '</ol><div class="chips"><a class="tbtn" href="#tips">看六招寫法</a></div></div>' +
        '<div class="blk card kgx"><h3>換個條件，答案會變</h3>' + x.vary.map(function (v) { return '<details class="more"><summary><span>' + B.rich(v[0]) + '</span></summary><p>' + B.rich(v[1]) + '</p></details>'; }).join('') + '</div>' +
        '<div class="blk card kgx"><h3>用到的條文</h3><p class="told tight">點一下，看原文和白話。</p>' + groups(x.l) +
        '<h3>引用的實務見解</h3><ul>' + x.r.map(function (r) { return '<li><a href="' + (/^http/.test(r[2]) ? E(r[2]) : r[2].indexOf('J:') ? E(B.url(x.w + '-' + r[2]).replace(/LawSingle\.aspx\?pcode=([A-Z]\d+)&flno=/i, 'LawSingleRela.aspx?PCODE=$1&FLNO=')) + '&amp;ty=J' : 'https://judgment.judicial.gov.tw/FJUD/data.aspx?ty=JD&amp;id=' + encodeURIComponent(r[2].slice(2))) + '" target="_blank" rel="noopener">' + E(r[0]) + '</a>：' + B.rich(r[1]) + '</li>'; }).join('') + '</ul><p class="told">重點是自己整理的，不是原文。連到全國法規資料庫，或司法院的網頁。查證日期：' + B.roc(x.c) + '。</p></div>';
    });
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-tip]'), k = t && t.dataset.tip;
    if (k) window.SHEET.open(D.t[k].n, tip(k) + '<div class="btnrow kgo"><a class="tbtn" href="考古題.html#tips">看全部的技巧</a></div>');
  });

  window.KG = { D: D, has: has, get: get, put: put, need: need, name: name, good: good, url: url, card: card, more: more, tip: tip, raw: raw, pen: pen, essay: essay, score: score, sum: sum, say: say };
})();
