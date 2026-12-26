/* blocks.js — 把講義資料畫成畫面（講義、條文、練習、總覽共用）
   ------------------------------------------------------------------
   BLK.rich(文字)          文字標記 → HTML（**重點**、{要:}{效:}{但:}{數:}{詞:}、條文自動連結）
   BLK.within(法規代號, 做什麼)  這段時間裡，沒寫法律名稱的「第 N 條」都連到這部法律
   BLK.plain(文字)         去掉標記，只留文字（朗讀、算閱讀時間用）
   BLK.cite(代號)          'civil-805-1' → '民法第 805 條之 1'
   BLK.law(代號, 選項)     一張條文卡；{mini:1} 只有標題和拆解（快速複習用）、{fold:1} 可以收合、{open:1} 收合但先打開
   BLK.legend()            顏色說明
   BLK.soft(標題)          標題只在標點後面、「的」後面、「怎麼辦、從哪、與」前面換行，詞不會被切開（配合 CSS 的 word-break:keep-all）
   BLK.question(x, ctx)    一題；x = { q 題目, i 作答紀錄的位置, n 第幾題, tag 換掉「第 n 題」, sub 題目下面多放的, note 理由下面多放的 }
   BLK.render(區塊, ctx)   一個區塊；ctx = { id 章代號, lv 1|2, quick, st 作答狀態, next 下一章代號（還沒寫就是空的）, note(x) 答完後理由下面多放的 }
   BLK.icon(名稱)          這裡自己畫的小圖示（喇叭、停止、放大、眼睛）
   朗讀：要唸的元素加 data-say；值是空的就唸元素裡的文字。 */
(function () {
  'use strict';
  var TEXT = window.LAW_TEXT || {}, LAWS = window.LAWS || {}, TERMS = window.TERMS || {}, FIGS = window.FIGS, CAST = window.CAST;
  var LAWKEY = {};
  Object.keys(LAWS).forEach(function (k) { LAWKEY[LAWS[k].n] = k; });
  var MK = { '要': 'y', '效': 'x', '但': 'b', '數': 'n' };
  var MKN = { '要': '什麼情況', '效': '會怎樣', '但': '例外', '數': '數字' };
  /* 法律名稱可以省略：省略時，用 DEF 那一部法律（條文卡裡 = 自己那一部；考古題詳解 = 那一題的 w） */
  var CITE = new RegExp('(' + Object.keys(LAWKEY).join('|') + ')?第 ?(\\d+) ?條(?:之 ?(\\d+))?', 'g'), DEF = '', SELF = '', OTHER = '法例則文程約範準》';
  function within(w, f, self) { var a = DEF, b = SELF; DEF = w || ''; SELF = self || ''; try { return f(); } finally { DEF = a; SELF = b; } }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function plain(s) {
    s = String(s);
    for (var p = ''; p !== s;) { p = s; s = s.replace(/\{詞:([^{}=]*)(?:=[^{}]*)?\}/g, '$1').replace(/\{[要效但數]:([^{}]*)\}/g, '$1'); }
    return s.replace(/\*\*/g, '');
  }
  var DE = /的(?=[^，。、：；？！「」<&]{2})/g;
  function soft(s) { return esc(s).replace(DE, '的<wbr>').replace(/(?!^)(怎麼辦|從哪|與|法律用語)/g, '<wbr>$1'); }
  function links(h) {
    return h.replace(CITE, function (m, n, a, b, at) {
      if (!n && (!DEF || at && OTHER.indexOf(h.charAt(at - 1)) >= 0)) return m;   /* 前面是「某某法」：那是沒收錄的法律，不要連錯 */
      var id = (n ? LAWKEY[n] : DEF) + '-' + a + (b ? '-' + b : '');
      return TEXT[id] && (n || id !== SELF) ? '<a class="lkl' + (m.length < 13 ? ' nb' : '') + '" role="button" tabindex="0" data-law="' + id + '">' + (m.length > 9 ? m.replace(/^([^第]+)第/, '$1<wbr>第') : m) + '</a>' : m;   /* 名稱長的：窄手機可以在「第 n 條」前面換行 */
    });
  }
  function rich(s) {
    s = links(esc(s));
    for (var p = ''; p !== s;) {
      p = s;
      s = s.replace(/\{詞:([^{}=]*)(?:=([^{}]*))?\}/g, function (m, a, b) {
        var k = b || a;
        return TERMS[k] ? '<a class="term" role="button" tabindex="0" data-term="' + k + '">' + a + '</a>' : a;
      }).replace(/\{([要效但數]):([^{}]*)\}/g, function (m, k, t) { return '<span class="m m-' + MK[k] + '">' + t + '</span>'; });
    }
    return s.replace(/\*\*(.+?)\*\*/g, '<b class="hl">$1</b>').replace(/（[ㄅ-ㄩ˙ˊˇˋ ]+）|\d{3}-\d{4}/g, '<span class="nw">$&</span>')
      .replace(/(第|之) (?=\d)/g, '$1\u00a0').replace(/(\d) (?=[\u4e00-\u9fff])/g, '$1\u00a0');   /* 「第 2 條」「6 個月」不要在數字旁邊換行 */
  }
  function cite(id) {
    var a = TEXT[id]; if (!a) return id;
    var n = a.no.split('-');
    return LAWS[a.law].n + '第 ' + n[0] + ' 條' + (n[1] ? '之 ' + n[1] : '');
  }
  /* 關係圖的條號：標題就是那部法律才省略名稱，不然會出現兩個分不清楚的「第 12 條」 */
  function leaf(id, h) { var n = LAWS[TEXT[id].law].n, s = cite(id).slice(n.length); return h === n ? s : n + '<wbr><span class="nw">' + s + '</span>'; }
  function url(id) { var a = TEXT[id]; return 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=' + LAWS[a.law].pcode + '&flno=' + a.no; }
  function roc(d) { var p = d.split('-'); return '民國 ' + p[0] + ' 年 ' + (+p[1]) + ' 月 ' + (+p[2]) + ' 日'; }

  /* ---- 小圖示（自己畫的線條圖，24×24） ---- */
  var IC = {
    say: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/>',
    stop: '<rect x="6.500" y="6.500" width="11" height="11" rx="2"/>',
    zoom: '<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>',
    eye: '<path d="M2.800 12s3.400-6 9.200-6 9.200 6 9.200 6-3.400 6-9.200 6-9.200-6-9.200-6Z"/><circle cx="12" cy="12" r="2.600"/>'
  };
  function icon(n) { return '<svg class="li" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (IC[n] || '') + '</svg>'; }

  /* ---- 條文卡 ---- */
  function mark(p) {
    var hit = (p.mk || []).map(function (m) { return { k: m[0], t: m[1], i: p.src.indexOf(m[1]) }; })
      .filter(function (m) { return m.i >= 0; }).sort(function (a, b) { return a.i - b.i; });
    var out = '', at = 0;
    hit.forEach(function (m) {
      if (m.i < at) return;
      out += esc(p.src.slice(at, m.i)) + '<span class="m m-' + MK[m.k] + '">' + esc(m.t) + '</span>';
      at = m.i + m.t.length;
    });
    return out + esc(p.src.slice(at));
  }
  /* 一項底下的各款；標 fold:1 的收在「看其他各款」裡 */
  function items(k) {
    var open = k.filter(function (q) { return !q.fold; }), rest = k.filter(function (q) { return q.fold; });
    return '<div class="kk">' + open.map(function (q) { return para(q); }).join('') +
      (rest.length ? '<details><summary>看其他 ' + rest.length + ' 款</summary>' + rest.map(function (q) { return para(q); }).join('') + '</details>' : '') + '</div>';
  }
  function para(p, no) {
    return '<div class="pp">' + (no ? '<span class="pn1">第 ' + no + ' 項</span>' : '') +
      '<p class="src">' + mark(p) + '</p><p class="zh"><i>白話</i><span data-say>' + rich(p.zh) + '</span></p>' +
      (p.k ? items(p.k) : '') + '</div>';
  }
  function split(sp, say) {
    return '<dl class="sp">' + sp.map(function (r) { return '<div class="sp-' + MK[r[0]] + '"><dt>' + MKN[r[0]] + '</dt><dd' + (say ? ' data-say="' + MKN[r[0]] + '：' + esc(plain(r[1])) + '"' : '') + '>' + rich(r[1]) + '</dd></div>'; }).join('') + '</dl>';
  }
  /* 這一條在哪幾題考古題用到（目錄 kg_data.js 有載入才有） */
  function past(id) {
    var K = window.KGD, l = K && K.l[id]; if (!l) return '';
    return '<p class="law-f pq">考古題：' + l.slice(0, 4).map(function (q) { return K.i[q] ? '<a href="考古題.html#' + q + '">' + esc(K.i[q][0]) + '</a>' : '<a href="考古題.html#essay-' + q + '">申論題「' + esc(K.es[q].n) + '」</a>'; }).join('、') + (l.length > 4 ? '等 ' + l.length + ' 題' : '') + '</p>';
  }
  function law(id, o) { var a = TEXT[id]; return a ? within(a.law, function () { return lawCard(id, o || {}, a); }, id) : ''; }
  function lawCard(id, o, a) {
    var many = a.p.length > 1;
    var name = '<span class="no" data-say="' + cite(id) + '，' + esc(a.t) + '">' + cite(id) + '</span><span class="tt">' + esc(a.t) + '</span>', head = '<div class="law-h">' + name + '</div>';
    var L = LAWS[a.law], dw = ' data-w="' + L.c + '"';
    if (o.mini) return '<div class="law mini"' + dw + '>' + head + split(a.sp, 1) + '<button type="button" class="tbtn" data-law="' + id + '">看原文和白話</button></div>';
    var body = '', fold = [];
    function flush() {
      if (!fold.length) return;
      var x = fold[0], y = fold[fold.length - 1];
      body += '<details><summary>看第 ' + x + (x === y ? '' : ' 到第 ' + y) + ' 項</summary>' + fold.map(function (n) { return para(a.p[n - 1], n); }).join('') + '</details>';
      fold = [];
    }
    a.p.forEach(function (p, i) { if (p.fold) fold.push(i + 1); else { flush(); body += para(p, many ? i + 1 : 0); } });
    flush();
    body += split(a.sp) + eg(a.eg) + eg(a.no_eg, 1) + '<p class="law-f">' + esc(L.full) + (L.lab || '修正日期') + '：' + roc(L.rev) + (a.amd ? '。本條最近一次修正' + (L.cmd ? '發布' : '公布') + '：' + roc(a.amd) : '') + '。查證日期：' + roc(a.chk) +
      '。<a href="' + url(id) + '" target="_blank" rel="noopener">看全國法規資料庫原文</a></p>' + past(id);
    return o.fold ? '<details class="law"' + dw + (o.open ? ' open' : '') + '><summary><span class="law-h">' + name + '</span></summary>' + body + '</details>' : '<article class="law"' + dw + '>' + head + body + '</article>';
  }

  /* ---- 共用小零件 ---- */
  function eg(list, no) {
    return (list || []).map(function (s) { return '<div class="eg' + (no ? ' no' : '') + '"><i>' + (no ? '反例' : '例') + '</i><span data-say="' + (no ? '反例：' : '例如：') + esc(plain(s)) + '">' + rich(s) + '</span></div>'; }).join('');
  }
  function P(s, c) { return '<p data-say' + (c ? ' class="' + c + '"' : '') + '>' + rich(s) + '</p>'; }
  function H(b) { return b.h ? '<h3 data-say>' + rich(b.h).replace(DE, '的<wbr>') + '</h3>' : ''; }
  /* 四步驟固定顏色：爭點紫、規定藍、套用橘、結論綠 */
  var STEP = { '爭點': 'purple', '抓爭點': 'purple', '規定': 'blue', '找規定': 'blue', '套用': 'amber', '結論': 'teal', '畫關係圖': 'coral' };
  function steps(s) {
    return '<ol class="stp">' + s.map(function (r) { return '<li><span class="sl s-' + (STEP[r[0]] || 'purple') + '">' + esc(r[0]) + '</span><span class="st1" data-say="' + esc(r[0]) + '：' + esc(plain(r[1])) + '">' + rich(r[1]) + '</span></li>'; }).join('') + '</ol>';
  }
  /* 對話框：[誰, 說什麼, 1 = 靠右] */
  function bal(r) { var n = CAST.name(r[0]); return '<p class="bal' + (r[2] === 2 ? ' w' : r[2] ? ' r' : '') + '" data-say="' + n + '說：' + esc(plain(r[1])) + '"><b class="w-' + r[0] + '">' + n + '</b>' + rich(r[1]) + '</p>'; }
  /* 一句錯的（阿哲，或指定的人）配一句對的（獬獬） */
  function duel(l1, t1, l2, t2, w) {
    return '<div><p class="who f">' + CAST.avatar(w || 'zhe', 'grin') + '<span data-say="' + l1 + '：' + esc(plain(t1)) + '"><b>' + l1 + '</b>' + rich(t1) + '</span></p><p class="who x">' + CAST.avatar('xie', 'stern') + '<span data-say="' + l2 + '：' + esc(plain(t2)) + '"><b>' + l2 + '</b>' + rich(t2) + '</span></p></div>';
  }
  function src1(l) { return l ? '<span class="src1">' + rich(l) + '</span>' : ''; }
  function legend() {
    return '<p class="legend"><b>顏色怎麼看</b><b class="hl">重點</b><span class="m m-y">什麼情況</span><span class="m m-x">會怎樣</span><span class="m m-b">例外</span><span class="m m-n">數字和期限</span></p>';
  }
  var ABC = 'ABCDEF';
  function seal(d, cls) { return '<span class="seal' + (cls || '') + '">結案' + (d ? '<small>' + esc(d) + '</small>' : '') + '</span>'; }

  /* ---- 各種區塊 ---- */
  var R = {
    /* 漫畫：一格一筆 { a 圖, alt 圖的說明, cap 旁白, l 對話 [誰, 說什麼, 1 = 靠右、2 = 整排寬], bg 對話後面的底色, h:1 半格, w:1 寬螢幕時橫跨整排 } */
    comic: function (b) {
      return '<div class="blk strip">' + b.p.map(function (r) {
        return '<div class="pn' + (r.h ? ' h' : r.w ? ' w' : '') + '"' + (r.bg ? ' style="--pb:' + r.bg + '"' : '') + '>' + (r.cap ? '<p class="cap" data-say>' + rich(r.cap) + '</p>' : '') + FIGS.draw(r.a).replace('<svg ', '<svg aria-label="' + esc(r.alt) + '" ') +
          (r.l ? '<div class="bals">' + r.l.map(bal).join('') + '</div>' : '') + '</div>';
      }).join('') + '</div>';
    },
    guess: function (b, c) {
      var g = c.st.guess;
      return '<div class="blk card guess">' + H(b) + P(b.q) + '<div class="opts">' + b.o.map(function (x, i) {
        return '<button type="button" class="opt' + (g === i ? ' sel' : '') + '" data-guess="' + i + '" aria-pressed="' + (g === i) + '"><b>' + ABC[i] + '</b><span>' + rich(x) + '</span></button>';
      }).join('') + '</div><p class="told" aria-live="polite">' + (g == null ? '選一個就好，先不用怕錯。' : '記下來了。答案在「學方法」最後面。') + '</p></div>';
    },
    fig: function (b) {
      return '<figure class="blk card figc" style="margin-left:0;margin-right:0"><div class="h3r">' + H(b) + '<button type="button" class="tbtn" data-big="' + b.f + '" aria-label="放大這張圖">' + icon('zoom') + '放大</button></div>' +
        FIGS.draw(b.f).replace('<svg ', '<svg aria-label="' + esc(b.alt) + '" ') + '<figcaption class="cap" data-say>' + rich(b.cap) + '</figcaption></figure>';
    },
    card: function (b) {
      return '<div class="blk card">' + H(b) + (b.x || []).map(function (s) { return P(s); }).join('') +
        (b.ul ? '<ul>' + b.ul.map(function (s) { return '<li data-say>' + rich(s) + '</li>'; }).join('') + '</ul>' : '') + eg(b.eg) + eg(b.no, 1) + '</div>';
    },
    cmp: function (b) {
      var n = b.c.length;
      return '<div class="blk card">' + H(b) + '<table class="cmp"><thead><tr>' + b.c.map(function (x, i) { return '<th scope="col" class="k-' + b.cc[i] + '">' + rich(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        b.r.map(function (r) {
          return '<tr class="lab"><th colspan="' + n + '" data-say="' + esc(plain(r[0])) + '。' + r[1].map(function (t, i) { return esc(plain(b.c[i]) + '：' + plain(t)); }).join('。') + '">' + rich(r[0]) + '</th></tr>' +
            '<tr>' + r[1].map(function (t, i) { return '<td class="k-' + b.cc[i] + '">' + rich(t).replace(/<\/a>、(?=<a class="lkl)/g, '</a><br>') + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table>' + (b.note ? '<ul class="nt">' + b.note.map(function (s) { return '<li data-say>' + rich(s) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
    },
    egs: function (b) { return '<div class="blk card">' + H(b) + eg(b.eg) + eg(b.no, 1) + '</div>'; },
    line: function (b) {
      return '<div class="blk card">' + H(b) + '<ol class="tl">' + b.s.map(function (r) { return '<li><span class="w">' + esc(r.w) + '</span><span class="tx"><span data-say="' + esc(r.w) + '：' + esc(plain(r.x)) + '">' + rich(r.x) + '</span>' + src1(r.l) + '</span></li>'; }).join('') + '</ol>' +
        '<div class="fork">' + b.b.map(function (r) { return '<div class="k-' + r.k + '"><h4 data-say>' + esc(r.h) + '</h4><ul>' + r.x.map(function (t) { return '<li data-say>' + rich(t) + '</li>'; }).join('') + '</ul>' + src1(r.l) + '</div>'; }).join('') + '</div></div>';
    },
    tree: function (b) {
      return '<div class="blk card">' + H(b) + '<div class="tree"><span class="root">' + esc(b.root) + '</span><div class="bs' + (b.b.length === 3 ? ' n3' : '') + '">' + b.b.map(function (r) {
        return '<div class="br k-' + r.k + '"><h4>' + esc(r.h) + '<small>' + esc(r.d) + '</small></h4>' + r.i.map(function (x) { return '<a role="button" tabindex="0" data-law="' + x[0] + '"><b>' + leaf(x[0], r.h) + '</b><span data-say="' + cite(x[0]) + '：' + esc(x[1]) + '">' + esc(x[1]) + '</span></a>'; }).join('') + '</div>';
      }).join('') + '</div></div></div>';
    },
    laws: function (b, c) {
      return '<div class="blk laws">' + H(c.quick ? { h: '條文重點' } : b) + (c.quick ? '' : '<p class="told tight">點條文打開。想練習的話，按「遮住白話」，自己先翻一次，再點白話對答案。</p><div class="btnrow"><button type="button" class="tbtn" data-allopen aria-pressed="false">全部打開</button><button type="button" class="tbtn" data-hidezh aria-pressed="false">' + icon('eye') + '<span>遮住白話</span></button></div>') +
        (c.quick && b.qk || b.ids).map(function (id, i) { return law(id, c.quick ? { mini: 1 } : { fold: 1, open: !i }); }).join('') +
        (c.quick && b.qk ? '<p class="told tight">只放最重要的 ' + b.qk.length + ' 條，其他 ' + (b.ids.length - b.qk.length) + ' 條在「完整」裡。</p>' : '') + '</div>';
    },
    tip: function (b, c) { return '<div class="blk card tip"><span class="pill">' + esc(b.k) + '</span>' + H(b) + P(b.x) + eg(b.eg) + (c.quick ? '' : eg(b.no, 1)) + '</div>'; },
    demo: function (b) {
      return '<div class="blk card"><span class="pill">例題</span>' + H(b) + P(b.q, 'q1') + steps(b.s) +
        (b.more ? '<details class="more"><summary>' + rich(b.more.q) + '</summary>' + P(b.more.a) + '</details>' : '') + '</div>';
    },
    back: function (b, c) {
      var g = c.st.guess, o = c.guess && c.guess.o, m = '';
      if (o) m = '<p class="back1" data-back>' + (g == null ? '正確答案是 ' + ABC[b.a] + '：' + rich(o[b.a]) + '。' : '你一開始選 ' + ABC[g] + '，' + (g === b.a ? '答對了！' : '正確答案是 ' + ABC[b.a] + '：' + rich(o[b.a]) + '。')) + '</p>';
      return '<div class="blk card">' + H(b) + m + steps(b.s) + '<div class="vd">' + b.v.map(function (r) { return duel(CAST.name(r[2] || 'zhe') + '說', r[0], '獬獬判定', r[1], r[2]); }).join('') + '</div>' +
        '<ul class="nt">' + b.real.map(function (s) { return '<li data-say>' + rich(s) + '</li>'; }).join('') + '</ul></div>';
    },
    /* 範例文件：n 文件名稱、l 每一行、w 提醒；可以一次複製全部文字 */
    paper: function (b) {
      return '<div class="blk card">' + H(b) + P(b.x) + '<div class="paper"><b>' + esc(b.n) + '</b>' + b.l.map(function (s) { return '<p' + (/^[一二三四五六七八九十]、/.test(s) ? ' class="it"' : '') + '>' + esc(s).replace(/(＿+)([）、，。：]*)/g, function (m, u, z) { u = '<u style="width:' + u.length + 'em">' + u + '</u>'; return z ? '<span class="nw">' + u + z + '</span>' : u; }) + '</p>'; }).join('') + '</div>' +
        '<div class="btnrow"><button type="button" class="tbtn" data-copy>複製這份範例</button></div><ul class="nt">' + b.w.map(function (s) { return '<li data-say>' + rich(s) + '</li>'; }).join('') + '</ul></div>';
    },
    ruling: function (b) {
      function row(t, h) { return '<dt>' + t + '</dt><dd>' + h + '</dd>'; }
      function S(s) { return '<span data-say>' + rich(s) + '</span>'; }
      return '<div class="blk">' + (b.h ? '<h3 data-say>' + rich(b.h) + '</h3>' : '') + '<article class="card rul"><div class="rh"><b data-say>' + esc(b.no) + '</b><span>' + esc(b.d) + '</span></div><dl>' +
        row('爭點', S(b.q)) + row('結論', S(b.a)) + row('理由', '<ol>' + b.why.map(function (s) { return '<li data-say>' + rich(s) + '</li>'; }).join('') + '</ol>') + row('後來', S(b.aft)) + row('和這一章的關係', S(b.link)) +
        '</dl><p class="law-f" style="margin:0;padding:0 16px 14px">重點是自己整理的，不是原文。出處：' + b.src.map(function (s) { return '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + '</a>'; }).join('、') + '</p></article></div>';
    },
    essay: function (b) {
      return '<div class="blk card"><span class="pill">自編題</span>' + H(b) + P(b.q, 'q1') + (b.f ? FIGS.draw(b.f).replace('<svg ', '<svg aria-label="' + esc(b.alt) + '" ') : '') + steps(b.s) +
        '<details class="more"><summary>看參考擬答（先自己寫寫看）</summary><div class="ans">' + b.ans.map(function (s) { return P(s); }).join('') + '</div><p class="warn">自編題，擬答是學習用的參考寫法，不是官方答案。</p></details>' +
        (b.vary ? '<details class="more"><summary>變化題：' + rich(b.vary.q) + '</summary>' + P(b.vary.a) + '</details>' : '') + '</div>';
    },
    myth: function (b) {
      return '<div class="blk card">' + H(b) + '<div class="vd myth">' + b.l.map(function (r) { return duel('迷思', r[0], '真相', r[1]); }).join('') + '</div></div>';
    },
    fun: function (b) { return '<div class="blk card fun">' + CAST.xie({ f: 'cold', p: 'cold' }) + H(b) + '<ul>' + b.l.map(function (s) { return '<li data-say>' + rich(s) + '</li>'; }).join('') + '</ul></div>'; },
    quiz: function (b, c) { return '<div class="blk quiz" data-quiz>' + H(b) + '<div class="qz">' + quizList(b, c).map(function (q) { return question(q, c); }).join('') + '</div><div data-done>' + done(b, c) + '</div></div>'; },
    sum: function (b) { return '<div class="blk card">' + H(b) + '<ol class="sum">' + b.l.map(function (s) { return '<li data-say>' + rich(s) + '</li>'; }).join('') + '</ol></div>'; },
    nums: function (b, c) { return '<div class="blk">' + H(b) + '<div class="nums">' + b.l.filter(function (r) { return !r[2] || r[2] <= c.lv; }).map(function (r) { return '<div data-say="' + esc(r[0]) + '：' + esc(plain(r[1])) + '"><b>' + esc(r[0]) + '</b>' + rich(r[1]) + '</div>'; }).join('') + '</div></div>'; },
    mn: function (b) {
      return '<div class="blk card mn">' + H(b) + b.l.map(function (r) { return '<div><p class="cp" data-say="' + esc(r[0]) + '">' + r[0].split('、').map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</p>' + P(r[1]) + '</div>'; }).join('') + '</div>';
    }
  };

  /* ---- 練習：題號用原本的順序，切換深度不會亂 ---- */
  var WIN = ['本庭判決：你勝訴！', '證據確鑿，答對了！', '獬獬收起角，點點頭。'], LOSE = ['被獬獬頂了一下。看看理由：', '證據不足，看看理由：', '這題敗訴，下次平反：'];
  function quizList(b, c) { return b.l.map(function (q, i) { return { q: q, i: i }; }).filter(function (x) { return !x.q.lv || x.q.lv <= c.lv; }).map(function (x, n) { x.n = n + 1; return x; }); }
  function question(x, c, fresh) {
    var q = x.q, a = c.st.quiz[x.i], did = a != null, o = q.k === 'tf' ? ['對', '錯'] : q.o, good = a === q.a;
    return '<div class="card qq' + (fresh ? ' fresh' : '') + '" data-q="' + x.i + '"><p class="qt"><span class="qn">' + (x.tag || '第 ' + x.n + ' 題') + (q.lv === 2 ? '・國考' : '') + '</span>' + rich(q.q) + '</p>' + (x.sub || '') + '<div class="opts' + (q.k === 'tf' ? ' two' : '') + '">' + o.map(function (t, i) {
      var k = !did ? '' : i === q.a ? ' ok' : i === a ? ' bad' : '';
      return '<button type="button" class="opt' + k + '" data-a="' + i + '"' + (did ? ' disabled' : '') + '><b>' + (q.k === 'tf' ? (i ? '✕' : '○') : ABC[i]) + '</b><span>' + rich(t) + (did && i === q.a ? '<small>' + (i === a ? '你選的，正確' : '正確答案') + '</small>' : did && i === a ? '<small>你選的</small>' : '') + '</span>' + (k === ' bad' ? '<i class="butt" aria-hidden="true">' + CAST.butt() + '<em>咚！</em></i>' : '') + '</button>';
    }).join('') + '</div>' + (did ? '<div class="fb ' + (good ? 'ok' : 'bad') + '" role="status"><b>' + (good ? WIN : LOSE)[x.i % 3] + '</b>' + rich(q.w) + (x.note || (c.note ? c.note(x) : '')) + '</div>' : '') + '</div>';
  }
  function score(b, c) {
    var l = quizList(b, c), did = 0, ok = 0;
    l.forEach(function (x) { var a = c.st.quiz[x.i]; if (a != null) { did++; if (a === x.q.a) ok++; } });
    return { all: l.length, did: did, ok: ok };
  }
  function done(b, c) {
    var s = score(b, c);
    if (s.did < s.all) return '';
    if (s.ok === s.all) return '<div class="done card">' + CAST.xie({ f: 'happy', p: 'stamp' }) + '<div class="tx" role="status"><b>全部答對，本案結案！</b>章已經蓋在封面上。<div class="act">' + seal(c.st.stamp, ' pop') + (c.next ? '<a class="gobtn" href="#' + c.next + '">辦下一個案子</a>' : '') + '<button type="button" class="tbtn" data-redo="all">再練一次</button></div></div></div>';
    return '<div class="done card">' + CAST.xie({ f: 'stern', p: 'stop' }) + '<div class="tx" role="status"><b>答對 ' + s.ok + ' 題，共 ' + s.all + ' 題</b>把答錯的再做一次，全對就結案。<div class="act"><button type="button" class="gobtn" data-redo="bad">只重做答錯的</button></div></div></div>';
  }

  function render(b, c) { return R[b.t] ? R[b.t](b, c) : ''; }
  window.BLK = { MK: MK, ABC: ABC, esc: esc, rich: rich, within: within, eg: eg, plain: plain, soft: soft, cite: cite, url: url, roc: roc, law: law, legend: legend, icon: icon, seal: seal, render: render, quizList: quizList, question: question, score: score, done: done, types: Object.keys(R) };
})();
