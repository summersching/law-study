/* blocks.js — 把講義資料畫成畫面（講義、條文、練習、總覽共用）
   ------------------------------------------------------------------
   BLK.rich(文字)          文字標記 → HTML（**重點**、{要:}{效:}{但:}{數:}{詞:}、條文自動連結）
   BLK.within(法規代號, 做什麼)  這段時間裡，沒寫法律名稱的「第 N 條」都連到這部法律
   BLK.plain(文字)         去掉標記，只留文字（朗讀、算閱讀時間用）
   BLK.cite(代號)          'civil-805-1' → '民法第 805 條之 1'
   BLK.law(代號, 選項)     一張條文卡；{mini:1} 只有標題和拆解（快速複習用）、{fold:1} 可以收合、{open:1} 收合但先打開
   BLK.legend()            顏色說明
   BLK.soft(標題)          標題只在標點後面、「的」後面、「怎麼辦、從哪、與」前面換行，詞不會被切開（配合 CSS 的 word-break:keep-all）
   BLK.hsoft(標題)         小節的標題：詞的前面可以換行，不會把「？」單獨擠到下一行
   BLK.words(HTML)         標題裡太長的一段，在詞和詞中間也可以換行
   BLK.nb(字)              不做連結的地方：「第 208 條」不從中間換行
   BLK.question(x, ctx)    一題；x = { q 題目, i 作答紀錄的位置, n 第幾題, tag 換掉「第 n 題」, sub 題目下面多放的, note 理由下面多放的 }
   BLK.lessons(區塊們, ctx) 本章講義：把 les 和它後面的圖、表排成一節一節；區塊標 z:1 = 不屬於任何一節（條文對照、本章名詞）
   BLK.render(區塊, ctx)   一個區塊；ctx = { id 章代號, lv 1|2, quick, st 作答狀態, next 下一章代號（還沒寫就是空的）, note(x) 答完後理由下面多放的,
                           read 讀過的小節 [1,3], mns 各小節的口訣（章末一起複習） }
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
  var NW = '<x-n class="nw">$&</x-n>';   /* 不換行的一小段。不用 span：有些容器的樣式會管到裡面所有的 span，讓它自己佔一行 */
  function soft(s) { return esc(s).replace(DE, '的<wbr>').replace(/(?!^)(怎麼辦|從哪|與|法律用語)/g, '<wbr>$1').replace(/第 ?\d+ ?(?:條(?:之 ?\d+)?|項|款)/g, NW); }   /* 「第 319 條之 4」不要從中間換行 */
  /* 超過 9 個字、中間沒有標點的小標題，在詞和詞中間也可以換行（9 到 11 個字的，只有最窄的手機才會），「？」「、」才不會被擠到行首 */
  var SEG = window.Intl && Intl.Segmenter ? new Intl.Segmenter('zh-Hant', { granularity: 'word' }) : null;
  function words(h) {
    return !SEG ? h : h.replace(/<[^>]*>|[\u4e00-\u9fff]{9,}/g, function (m) {
      if (m.charAt(0) === '<') return m;
      return Array.from(SEG.segment(m)).reduce(function (o, x) { return o + (o && x.segment.length > 1 ? (m.length > 11 ? '<wbr>' : '<wbr class="sg">') : '') + x.segment; }, '');
    });
  }
  /* 小節的標題：窄手機在詞的前面換行，不要把「？」單獨擠到下一行 */
  function hsoft(s) { return words(soft(plain(s)).replace(/(?!^)(怎麼(?!辦)|為什麼|什麼時候|差在|要聽|照什麼|結果|一定要|不一樣|也算|誰比較|會不會|才)/g, '<wbr>$1')); }
  /* 不做連結的地方：「第 208 條」「3 月」不要從中間換行；下一個「第」的前面可以換行 */
  function nb(s) { return esc(s).replace(/(第|之) (?=\d)/g, '$1\u00a0').replace(/(\d) (?=[\u4e00-\u9fff])/g, '$1\u00a0').replace(/(條之\u00a0\d+)\u00a0(?=第)/g, '$1 ').replace(/([條項])(?=第)/g, '$1<wbr>'); }
  /* 「第 273 條之 2」連成一塊；名稱長的，可以在「第」前面換行。cut 只有表格的格子才用：整塊放不下，才在那裡換行 */
  function glue(m, n) {
    m = m.replace(/ /g, '\u00a0');
    if (n) m = m.replace('第', (m.length > 9 ? '<wbr>' : '<wbr class="cut">') + '第');
    return m.replace(/條之.*$/, (n ? '' : '<wbr class="cut">') + NW);
  }
  function links(h) {
    return h.replace(CITE, function (m, n, a, b, at) {
      var only = b && m.length < 13 ? '<x-c>' + glue(m, n) + '</x-c>' : m;   /* 沒有收錄的條文：不做連結，一樣不從中間換行 */
      if (!n && (!DEF || at && OTHER.indexOf(h.charAt(at - 1)) >= 0)) return only;   /* 前面是「某某法」：那是沒收錄的法律，不要連錯 */
      var id = (n ? LAWKEY[n] : DEF) + '-' + a + (b ? '-' + b : '');
      return TEXT[id] && (n || id !== SELF) ? '<a class="lkl' + (m.length < 13 ? ' nb' : '') + '" role="button" tabindex="0" data-law="' + id + '">' + glue(m, n) + '</a>' : only;
    }).replace(/[「『（《]?(?:<a class="lkl nb"[^>]*>(?:(?!<\/a>).)*<\/a>|<x-c>(?:(?!<\/x-c>).)*<\/x-c>)[」』）》，。、：；？！]*/g, '<x-n class="lb">$&</x-n>');   /* 前後的括號、標點跟著走，不要自己跑到別行（樣式在 law.css 的 .lb） */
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
    return s.replace(/\*\*(.+?)\*\*/g, '<b class="hl">$1</b>').replace(/（[ㄅ-ㄩ˙ˊˇˋ ]+）|\d{3}-\d{4}/g, NW)
      .replace(/(第|之) (?=\d)/g, '$1\u00a0').replace(/(\d) (?=[\u4e00-\u9fff])/g, '$1\u00a0');   /* 「第 2 條」「6 個月」不要在數字旁邊換行 */
  }
  function cite(id) {
    var a = TEXT[id]; if (!a) return id;
    var n = a.no.split('-');
    return LAWS[a.law].n + '第 ' + n[0] + ' 條' + (n[1] ? '之 ' + n[1] : '');
  }
  /* 關係圖的條號：標題就是那部法律才省略名稱，不然會出現兩個分不清楚的「第 12 條」 */
  function leaf(id, h) { var n = LAWS[TEXT[id].law].n, s = cite(id).slice(n.length); return h === n ? s : n + '<wbr><x-n class="nw">' + s + '</x-n>'; }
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
  /* 口訣：一個字一個字的直排籤 */
  function charm(r) { return '<div><p class="cp" data-say="' + esc(r[0]) + '">' + r[0].split(/[、，]/).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</p>' + P(r[1]) + '</div>'; }
  function more(q, h) { return '<details class="more"><summary><span>' + q + '</span></summary>' + h + '</details>'; }
  function P(s, c) { return '<p data-say' + (c ? ' class="' + c + '"' : '') + '>' + rich(s) + '</p>'; }
  function H(b) { return b.h ? '<h3 data-say>' + words(rich(b.h).replace(DE, '的<wbr>')) + '</h3>' : ''; }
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
            '<tr>' + r[1].map(function (t, i) { return '<td class="k-' + b.cc[i] + '">' + rich(t).replace(/<\/a>、(<\/x-n>)?(?=(?:<x-n class="lb">)?<a class="lkl)/g, '</a>$1<br>') + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table>' + (b.note ? '<ul class="nt">' + b.note.map(function (s) { return '<li data-say>' + rich(s) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
    },
    egs: function (b) { return '<div class="blk card">' + H(b) + eg(b.eg) + eg(b.no, 1) + '</div>'; },
    line: function (b) {
      return '<div class="blk card">' + H(b) + '<ol class="tl">' + b.s.map(function (r) { return '<li><span class="w">' + esc(r.w) + '</span><span class="tx"><span data-say="' + esc(r.w) + '：' + esc(plain(r.x)) + '">' + rich(r.x) + '</span>' + src1(r.l) + '</span></li>'; }).join('') + '</ol>' +
        '<div class="fork">' + b.b.map(function (r) { return '<div class="k-' + r.k + '"><h4 data-say>' + rich(r.h) + '</h4><ul>' + r.x.map(function (t) { return '<li data-say>' + rich(t) + '</li>'; }).join('') + '</ul>' + src1(r.l) + '</div>'; }).join('') + '</div></div>';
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
        (b.more ? '<details class="more"><summary><span>' + rich(b.more.q) + '</span></summary>' + P(b.more.a) + '</details>' : '') + '</div>';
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
      return '<div class="blk">' + H(b) + '<article class="card rul"><div class="rh"><b data-say>' + esc(b.no) + '</b><span>' + esc(b.d) + '</span></div><dl>' +
        row('爭點', S(b.q)) + row('結論', S(b.a)) + row('理由', '<ol>' + b.why.map(function (s) { return '<li data-say>' + rich(s) + '</li>'; }).join('') + '</ol>') + row('後來', S(b.aft)) + row('和這一章的關係', S(b.link)) +
        '</dl><p class="law-f" style="margin:0;padding:0 16px 14px">重點是自己整理的，不是原文。出處：' + b.src.map(function (s) { return '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + '</a>'; }).join('、') + '</p></article></div>';
    },
    essay: function (b) {
      return '<div class="blk card"><span class="pill">自編題</span>' + H(b) + P(b.q, 'q1') + (b.f ? FIGS.draw(b.f).replace('<svg ', '<svg aria-label="' + esc(b.alt) + '" ') : '') + steps(b.s) +
        '<details class="more"><summary>看參考擬答（先自己寫寫看）</summary><div class="ans">' + b.ans.map(function (s) { return P(s); }).join('') + '</div><p class="warn">自編題，擬答是學習用的參考寫法，不是官方答案。</p></details>' +
        (b.vary ? '<details class="more"><summary><span>變化題：' + rich(b.vary.q) + '</span></summary>' + P(b.vary.a) + '</details>' : '') + '</div>';
    },
    myth: function (b) {
      return '<div class="blk card">' + H(b) + '<div class="vd myth">' + b.l.map(function (r) { return duel('迷思', r[0], '真相', r[1]); }).join('') + '</div></div>';
    },
    fun: function (b) { return '<div class="blk card fun">' + CAST.xie({ f: 'cold', p: 'cold' }) + H(b) + '<ul>' + b.l.map(function (s) { return '<li data-say>' + rich(s) + '</li>'; }).join('') + '</ul></div>'; },
    quiz: function (b, c) { return '<div class="blk quiz" data-quiz>' + H(b) + '<div class="qz">' + quizList(b, c).map(function (q) { return question(q, c); }).join('') + '</div><div data-done>' + done(b, c) + '</div></div>'; },
    sum: function (b) { return '<div class="blk card">' + H(b) + '<ol class="sum">' + b.l.map(function (s) { return '<li data-say>' + rich(s) + '</li>'; }).join('') + '</ol></div>'; },
    nums: function (b, c) { return '<div class="blk">' + H(b) + '<div class="nums">' + b.l.filter(function (r) { return !r[2] || r[2] <= c.lv; }).map(function (r) { return '<div data-say="' + esc(r[0]) + '：' + esc(plain(r[1])) + '"><b>' + esc(r[0]) + '</b>' + rich(r[1]) + '</div>'; }).join('') + '</div></div>'; },
    mn: function (b, c) {   /* 章末的口訣：這裡寫的，加上各小節的 */
      var l = b.l.slice(); (c && c.mns || []).forEach(function (r) { if (!l.some(function (x) { return x[0] === r[0]; })) l.push(r); });
      return '<div class="blk card mn">' + H(b) + l.map(charm).join('') + '</div>';
    },
    /* 本章名詞：[詞, 例, 考試寫法, 2 = 國考才有]；解釋和小辭典（terms.js）是同一份 */
    terms: function (b, c) {
      return '<div class="blk card tms">' + H(b) + '<p class="told tight">按「遮住解釋」，看著名詞自己先說一次，再點解釋對答案。</p><div class="btnrow"><button type="button" class="tbtn" data-hidezh aria-pressed="false">' + icon('eye') + '<span>遮住解釋</span></button></div><dl>' +
        b.l.filter(function (r) { return !r[3] || r[3] <= c.lv; }).map(function (r) { return '<div><dt data-say>' + esc(r[0]) + '</dt><dd><p class="zh"><span data-say>' + rich(TERMS[r[0]] || '') + '</span></p>' + (c.quick ? '' : eg([r[1]])) + (c.lv > 1 && r[2] ? '<p class="fm"><b>考試寫法</b><span data-say="考試寫法：' + esc(plain(r[2])) + '">' + rich(r[2]) + '</span></p>' : '') + '</dd></div>'; }).join('') + '</dl></div>';
    },
    /* 講義小節。k 一句話重點、x 講解、ul 條列、me 套回案例（who 是誰）、eg 例、mn 口訣 [口訣, 拆解]、laws 條文
       再講細一點：more 講解、mul 條列、no 反例、ask 想一想 [問, 答]
       國考：up 考試重點、uul 條列、w 申論句型、kg 考過的題目 */
    drill: function (b, c) { return window.DRILL ? window.DRILL.block(b, c) : ''; },   /* 申論練一招：格式和畫法在 drill.js */
    les: function (b, c) { return lesA(b, c) + lesB(b, c); }
  };

  /* ---- 講義小節：前半（一定看得到）和後半（完整才打開；快速收在「講細一點」裡） ---- */
  function UL(l) { return l ? '<ul>' + l.map(function (s) { return '<li data-say>' + rich(s) + '</li>'; }).join('') + '</ul>' : ''; }
  function Ps(l) { return (l || []).map(function (s) { return P(s); }).join(''); }
  function chips(l, f) { return '<div class="chips">' + l.map(f).join('') + '</div>'; }
  function lesA(b) {
    return '<div class="blk card les"><p class="les-k" data-say>' + rich(b.k) + '</p>' + Ps(b.x) + UL(b.ul) + Ps(b.x2) +
      '<p class="who les-c">' + CAST.avatar(b.who || 'an', b.fc || 'smile') + '<span data-say="套回案例：' + esc(plain(b.me)) + '"><b>套回案例</b>' + rich(b.me) + '</span></p>' + eg(b.eg) +
      chips(b.laws, function (id) { return '<button type="button" class="tbtn" data-law="' + id + '">' + cite(id) + '</button>'; }) + '</div>' +
      (b.mn ? '<div class="blk card mn les-mn"><h4>口訣</h4>' + charm(b.mn) + '</div>' : '');
  }
  function lesB(b, c) {
    var h = Ps(b.more) + UL(b.mul) + Ps(b.more2) + eg(b.no, 1) + more('想一想：' + rich(b.ask[0]), P(b.ask[1])), K = window.KGD;
    return (c.quick ? '<div class="blk card les-m"><details class="more"><summary>講細一點</summary>' + h + '</details></div>' : '<div class="blk card les-m"><h4 data-say>再講細一點</h4>' + h + '</div>') +
      (c.lv > 1 && b.up ? '<div class="blk card les-u"><span class="pill">國考</span>' + Ps(b.up) + UL(b.uul) + (b.w ? '<div class="les-w"><b>申論可以這樣寫</b>' + P(b.w) + '</div>' : '') +
        (b.kg ? '<p class="les-q">考過的題目</p>' + chips(b.kg.filter(function (q) { return K && K.i[q]; }), function (q) { return '<a class="tbtn" href="考古題.html#' + q + '">' + esc(K.i[q][0]) + '</a>'; }) : '') + '</div>' : '');
  }
  var CN = '零一二三四五六七八九十';
  function lessons(l, c) {
    var g = [], out = '', all = l.filter(function (b) { return b.t === 'les'; });
    l.forEach(function (b) { if (b.t === 'les') g.push({ b: b, l: [] }); else if (b.z || !g.length || g[g.length - 1].z) g.push({ z: b }); else g[g.length - 1].l.push(b); });
    if (all.length) out = '<div class="blk card ltoc" data-ltoc>' + ltoc(all, c) + '</div>';
    var n = 0;
    return out + g.map(function (x) {
      if (x.z) return render(x.z, c);
      n++; var nx = all[n];
      return '<div class="lesg" id="l-' + n + '" data-n="' + n + '"><div class="les-h"><b>' + CN[n] + '</b><h3 tabindex="-1" data-say="第' + CN[n] + '節，' + esc(plain(x.b.h)) + '">' + hsoft(x.b.h) + '</h3>' + (window.TTS ? window.TTS.btn() : '') + '</div>' +
        lesA(x.b, c) + x.l.map(function (b) { return render(b, c); }).join('') + lesB(x.b, c) + '<div class="btnrow les-f" data-lf="' + n + '">' + lfoot(n, nx, c) + '</div></div>';
    }).join('');
  }
  /* 目錄：讀過的打勾；下面一句告訴你從哪裡接著讀 */
  function ltoc(all, c) {
    var r = c.read || [], ok = all.filter(function (b, i) { return r.indexOf(i + 1) >= 0; }).length, at = 0;
    all.forEach(function (b, i) { if (!at && r.indexOf(i + 1) < 0) at = i + 1; });
    return '<h3>這一章講 ' + all.length + ' 件事</h3><ol>' + all.map(function (b, i) { var y = r.indexOf(i + 1) >= 0; return '<li><button type="button" data-les="' + (i + 1) + '"' + (y ? ' class="y"' : '') + '><b>' + CN[i + 1] + '</b><span>' + hsoft(b.h) + '</span>' + (y ? '<i>讀過</i>' : '') + '</button></li>'; }).join('') + '</ol>' +
      '<p class="told">' + (!ok ? '一次讀一節就好，讀完按「讀完了」打勾。' : at ? '讀過 ' + ok + ' 節，接著讀第' + CN[at] + '節。' : all.length + ' 節都讀過了，去學方法吧。') + '</p>';
  }
  function lfoot(n, nx, c) {
    var y = (c.read || []).indexOf(n) >= 0;
    return '<button type="button" class="tbtn lok' + (y ? ' y' : '') + '" data-read="' + n + '" aria-pressed="' + y + '">' + (y ? '讀過了' : '讀完了') + '</button>' + (nx ? '<button type="button" class="tbtn" data-les="' + (n + 1) + '">下一節：' + hsoft(nx.h) + '</button>' : '<button type="button" class="tbtn" data-go="way">去學方法</button>');
  }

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
  window.BLK = { MK: MK, ABC: ABC, esc: esc, rich: rich, within: within, eg: eg, plain: plain, soft: soft, hsoft: hsoft, words: words, nb: nb, cite: cite, url: url, roc: roc, law: law, legend: legend, icon: icon, seal: seal, render: render, quizList: quizList, question: question, lessons: lessons, ltoc: ltoc, lfoot: lfoot, score: score, done: done, types: Object.keys(R) };
})();
