/* figs.js — 每一章的漫畫格、封面、圖解（全部自己用 SVG 畫；角色和道具在 cast.js）
   ------------------------------------------------------------------
   FIGS.draw(名稱)    回傳一張 <svg>
     法學入門第 1 章：cover1 封面、c1a～c1f 六格漫畫、relation 人物關係圖、venn 圖解、rights 權利和義務、hold 三種犯罪、essay1 申論題的圖
     法學入門第 2 章：cover2 封面、c2a～c2f 六格漫畫、relation2 人物關係圖、sources 法源、doors 三道門、similar 找最像的、essay2 申論題的圖
     法學入門第 3 章：cover3 封面、c3a～c3f 六格漫畫、relation3 規定是誰訂的、pyramid 金字塔、names 名字、seven 七種例外、levels 法律保留、essay3 申論題的圖
     法學入門第 4 章：cover4 封面、c4a～c4f 六格漫畫、relation4 半夜 12 點前後、life 法律的一生、third 第三天生效、seats 條號、reading 三讀、essay4 申論題的圖
     法學入門第 5 章：cover5 封面、c5a～c5f 六格漫畫、relation5 三條線、three 三扇門、family 公法社會法私法、oneact 幾個動作、essay5 申論題的圖
     法學入門第 6 章：cover6 封面、c6a～c6f 六格漫畫、relation6 各拿一本法律、rounds 三回合、nest 一圈一圈、onecrime 三種競合、essay6 申論題的圖
     法學入門第 7 章：cover7 封面、c7a～c7f 六格漫畫、relation7 一塊牌子四個問題、rings 三個圈、who7 誰說了算、essay7 申論題的圖
     法學入門第 8 章：cover8 封面、c8a～c8f 六格漫畫、relation8 契約的四句話、push8 推定和視為、days8 日曆、line8 數線、essay8 申論題的圖
     申論題（考古題頁）：dog115 115 年刑法「小狗案」四個人做的事和 A 的狀況；drone115 115 年刑訴「無人機案」三個問題的時間；vote114、bag114 114 年「選戰影片案」「名牌包案」；shop112、boss112 112 年「深夜超商案」「董事長案」；web111、deed111 111 年「賭博網站案」「假契約案」；villa113、trap113 113 年「別墅案」「誘捕案」；tdog、tdrone、tvote、tbag、tshop、tclock、tvilla、ttrap 列表上的小圖
     目錄小圖：t2～t11（還沒寫的章）
   漫畫格寬 360（半格 180）、圖解寬 340，手機上約等於實際大小。
   漫畫格的顏色固定（像印好的漫畫）；圖解的底色和文字用 CSS 變數，跟著主題變。 */
(function () {
  'use strict';
  var K = window.CAST, INK = K.INK, C = K.C, E = K.E, P = K.P, NO = K.NO, sw = K.sw, ink = K.ink, put = K.put, boom = K.boom;
  function svg(w, h, body, cls) { return '<svg class="' + cls + '" viewBox="0 0 ' + w + ' ' + h + '" role="img" focusable="false">' + body + '</svg>'; }
  function scene(h, body) { return svg(360, h, body, 'art'); }
  function half(h, body) { return svg(180, h, body, 'art'); }
  function fig(h, body) { return svg(340, h, body, 'fg'); }
  function R(x, y, w, h, fill, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (extra ? ' ' + extra : '') + '/>'; }

  /* ════════ 漫畫用的背景 ════════ */
  /* 捷運站月台：地板從 y=132 開始 */
  function platform(h, sign) {
    var win = '', i;
    for (i = 0; i < 5; i++) win += R(-26 + i * 92, 50, 66, 38, '#cfeeff', 'rx="7" ' + sw(2.6)) + P('M' + (-14 + i * 92) + ' 80l18-22', '', 'stroke="#fff" ' + sw(5));
    return R(0, 0, 360, h, '#8fd0ff') + K.tone(0, 0, 360, 36, '#1d5fd1', .3) +
      ink(R(-20, 34, 400, 92, '#fff', 'rx="14"') + win + R(-20, 98, 400, 13, '#ff6f5e', sw(2.6))) +
      R(0, 126, 360, 8, '#5b5570') + ink(R(-10, 132, 380, h, '#f3e9da')) + P('M0 141H360', '', 'stroke="#ffc933" stroke-width="8" stroke-dasharray="22 5"') +
      (sign ? ink(P('M128 -4V10M232 -4V10', '', sw(4)) + R(104, 8, 152, 27, '#23418f', 'rx="6"')) + '<text x="180" y="27.500" text-anchor="middle" font-size="15.500" font-weight="800" fill="#fff">' + sign + '</text>' : '');
  }
  /* 背景的放射線、速度線往下淡出，和下面對話區的底色接起來 */
  var fid = 0;
  function fade(w, h, c, n) { var id = 'fd' + (++fid); n = n || 74; return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c + '" stop-opacity="0"/><stop offset=".86" stop-color="' + c + '"/></linearGradient></defs>' + R(0, h - n, w, n + 1, 'url(#' + id + ')'); }
  function shine(x, y) { return P('M' + (x - 44) + ' ' + (y - 6) + 'l-12-5M' + (x - 34) + ' ' + (y - 26) + 'l-8-12M' + (x + 44) + ' ' + (y - 6) + 'l12-5M' + (x + 34) + ' ' + (y - 26) + 'l8-12', '', 'stroke="#ff8b2b" stroke-width="4.500" stroke-linecap="round"'); }
  function mark(x, y, t) { return ink(P('M' + (x - 15) + ' ' + (y - 17) + 'h30a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8h-14l-9 9 1-9h-8a8 8 0 0 1-8-8v-18a8 8 0 0 1 8-8Z', '#fff', sw(2.8))) + '<text x="' + x + '" y="' + (y + 9) + '" text-anchor="middle" font-size="26" font-weight="900" fill="#e5392d">' + t + '</text>'; }

  /* ════════ 圖解用的小零件 ════════ */
  function T(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'middle') + '" font-size="' + (o.z || 12.5) + '"' + (o.b ? ' font-weight="' + (o.b === 1 ? 700 : o.b) + '"' : '') + ' style="fill:var(--' + (o.c || 'ink') + ')">' + s + '</text>';
  }
  function arrow(x1, y1, x2, y2, c, dash) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 11, W = .5, bx = x2 - Math.cos(a) * 7, by = y2 - Math.sin(a) * 7;
    function pt(k) { return (x2 - L * Math.cos(a + k)).toFixed(1) + ' ' + (y2 - L * Math.sin(a + k)).toFixed(1); }
    return '<path d="M' + x1 + ' ' + y1 + 'L' + bx.toFixed(1) + ' ' + by.toFixed(1) + '" fill="none" stroke-width="3" stroke-linecap="round"' + (dash ? ' stroke-dasharray="6 6"' : '') + ' style="stroke:var(--' + c + ')"/>' +
      '<path d="M' + x2 + ' ' + y2 + 'L' + pt(W) + 'L' + pt(-W) + 'Z" stroke-width="2" stroke-linejoin="round" style="fill:var(--' + c + ');stroke:var(--' + c + ')"/>';
  }
  function tagbox(cx, cy, w, h, l1, l2, c) {
    return '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="9" stroke-width="2" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/>' + T(cx, cy - 3, l1, { b: 800, c: c }) + T(cx, cy + 13, l2, { z: 11.5 });
  }
  /* 甲乙的人形棋子 */
  function pawn(x, y, c, t) {
    return '<g transform="translate(' + x + ' ' + y + ')" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"><path d="M-15 21C-15 5 -9 -2 0 -2S15 5 15 21Z" style="fill:var(--' + c + '-f)"/><circle cx="0" cy="-14" r="10.500" fill="#ffdcb8"/>' +
      C(-3.6, -14, 1.5, INK, NO) + C(3.6, -14, 1.5, INK, NO) + '<text x="0" y="15.500" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" stroke="none">' + t + '</text></g>';
  }
  function grass(x, y) { return P('M' + x + ' ' + y + 'q1-8-3-12M' + (x + 4) + ' ' + y + 'q0-9 2-14M' + (x + 8) + ' ' + y + 'q0-7 5-10', '', 'stroke="#2f9e44" stroke-width="2.600" stroke-linecap="round"'); }
  function court(x, y, s) {
    return put(ink(P('M-34 -8 0 -28 34 -8Z', '#ffe9b0') + C(0, -15, 3.6, '#e5392d', sw(2)) + P('M-32 -8h64v7h-64Z', '#fff') + [-27, -10, 3, 19].map(function (q) { return P('M' + q + ' -1h8v21h-8Z', '#fff', sw(2.4)); }).join('') + P('M-37 20h74v8h-74Z', '#ffc48a')), x, y, s);
  }
  function car(x, y, s, c) {
    return put(ink(P('M-45 8C-47 -6 -37 -8 -29 -8L-17 -26C-15 -29 -12 -30 -8 -30H15C20 -30 22 -28 24 -25L34 -8C44 -7 46 -2 45 8V14H-45Z', c) + P('M-20 -8 -11 -22H1V-8ZM8 -8V-22H16L24 -8Z', '#dff4ff', sw(2.4)) + C(-24, 14, 10, '#4a4560') + C(-24, 14, 3.5, '#fff', sw(2)) + C(26, 14, 10, '#4a4560') + C(26, 14, 3.5, '#fff', sw(2)) + P('M38 -1h6', '', 'stroke="#ffe45c" ' + sw(4))), x, y, s);
  }
  function glove(x, y, s, c, r) {
    return put(ink(P('M-26 6C-36 -14 -20 -32 2 -30 24 -30 34 -12 26 8L22 16H-18Z', c) + P('M-14 -4C-8 -14 4 -12 4 -2 4 6 -6 8 -14 6', c) + P('M-18 16h40v14h-40Z', '#fff') + P('M-16 -18C-12 -24 -6 -25 0 -25', '', 'stroke="#fff" ' + sw(3))), x, y, s, r);
  }
  function bubble(x, y, w, h, t, c, left) {
    return ink(P('M' + (x + 8) + ' ' + y + 'h' + (w - 16) + 'a8 8 0 0 1 8 8v' + (h - 16) + 'a8 8 0 0 1-8 8h' + (left ? -(w - 32) + 'l-10 10 1-10h-7' : '-7l1 10-10-10h' + -(w - 32)) + 'a8 8 0 0 1-8-8v-' + (h - 16) + 'a8 8 0 0 1 8-8Z', c)) + '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 9) + '" text-anchor="middle" font-size="25" font-weight="900" fill="' + INK + '">' + t + '</text>';
  }
  /* 公園：天空、樹、草地從 g 開始，中間一條小路 */
  function park(h, g) {
    function tree(x, y, q) { return put(ink(P('M-5 0H5V34H-5Z', '#a86f45') + C(-14, -8, 17, '#58b45a') + C(14, -8, 17, '#58b45a') + C(0, -24, 20, '#6cc76a')) + C(-6, -30, 4, '#8fdc85', NO), x, y, q); }
    return R(0, 0, 360, h, '#bfe9ff') + K.tone(0, 0, 360, 44, '#4f9dff', .16) + P('M34 34a13 13 0 0 1 25-4 10 10 0 0 1 11 11h-46a9 9 0 0 1 10-7ZM262 24a11 11 0 0 1 21-3 9 9 0 0 1 10 10h-40a8 8 0 0 1 9-7Z', '#fff') + tree(20, g - 28, .9) + tree(342, g - 30, 1) + tree(268, g - 24, .7) +
      P('M0 ' + g + 'Q90 ' + (g - 12) + ' 180 ' + (g - 2) + 'T360 ' + (g - 6) + 'V' + h + 'H0Z', '#9bd982') + P('M120 ' + h + 'C150 ' + (g + 24) + ' 168 ' + (g + 10) + ' 172 ' + (g - 2) + 'H196C204 ' + (g + 12) + ' 226 ' + (g + 26) + ' 262 ' + h + 'Z', '#f3e2bd') + grass(16, h - 14) + grass(326, h - 10);
  }
  /* 無人機（帶鏡頭） */
  function drone(x, y, s) {
    return put(ink(P('M-29 -7H29M-29 -7V-15M29 -7V-15', '', sw(3.2)) + K.E(-29, -17, 15, 3.6, '#cfeeff', sw(2.2)) + K.E(29, -17, 15, 3.6, '#cfeeff', sw(2.2)) + P('M-14 -14H14C20 -14 20 5 14 5H-14C-20 5 -20 -14 -14 -14Z', '#fff') + P('M-9 5-15 13M9 5l6 8', '', sw(3)) + C(0, 9, 7, '#5b5570') + C(0, 9, 3, '#8fd0ff', NO) + C(9, -5, 2.2, '#e5392d', NO)), x, y, s);
  }
  function tile(body) { return svg(120, 84, body, 'tl-a'); }
  /* 人頭（圖解用）、名字 */
  function face(w, x, y, z) { z = z || 54; return K.avatar(w).replace('class="av"', 'x="' + (x - z / 2) + '" y="' + (y - z / 2) + '" width="' + z + '" height="' + z + '"'); }
  /* 三層樓的公家機關、有遮雨棚的店、房子 */
  function office(x, y, s, t) {
    return put(ink(P('M-34 -26H34V28H-34Z', '#fff') + P('M-38 -36H38V-24H-38Z', '#4f9dff') + [-25, -7, 11].map(function (q) { return P('M' + q + ' -15h14v12h-14Z', '#cfeeff', sw(2.2)); }).join('') + P('M-9 6H9V28H-9Z', '#ffc48a', sw(2.6)) + P('M-27 6h11v12h-11ZM16 6h11v12H16Z', '#cfeeff', sw(2.2))) + (t ? '<text x="0" y="-26.500" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">' + t + '</text>' : ''), x, y, s);
  }
  function shop(x, y, s) {
    return put(ink(P('M-32 -14H32V28H-32Z', '#fff4d9') + P('M-22 0H4V20H-22Z', '#cfeeff', sw(2.4)) + P('M11 0H25V28H11Z', '#ffc48a', sw(2.4)) + P('M-36 -30H36L40 -10C40 -3 28 -3 27 -10 26 -3 14 -3 13.500 -10 13 -3 1 -3 0 -10 -1 -3 -13 -3 -13.500 -10 -14 -3 -26 -3 -27 -10 -28 -3 -40 -3 -40 -10Z', '#ff6f5e') + P('M-22 -30L-26 -9M-7 -30L-9 -9M8 -30L10 -9M22 -30L26 -9', '', 'stroke="#fff" ' + sw(3))), x, y, s);
  }
  function house(x, y, s) {
    return put(ink(P('M22 -38V-20L34 -10V-38Z', '#b9783c') + P('M-34 -8H34V32H-34Z', '#fff4d9') + P('M-44 -4L0 -42 44 -4 38 2 0 -31 -38 2Z', '#ff6f5e') + P('M-8 8H10V32H-8Z', '#b26a35') + C(5, 21, 1.8, '#ffc933', NO) + P('M-27 4H-14V17H-27ZM16 4H29V17H16Z', '#cfeeff', sw(2.4))), x, y, s);
  }
  /* 圓頂的議場：立法院、議會 */
  function hall(x, y, s) {
    return put(ink(P('M0 -44V-32', '', sw(3)) + P('M0 -44H15L11 -39.500 15 -35H0Z', '#ff5a4d', sw(2.2)) + P('M-21 -10C-21 -39 21 -39 21 -10Z', '#7ed0a8') + P('M-36 -12H36V-3H-36Z', '#fff') + P('M-32 -3H32V22H-32Z', '#fff4d9') + [-26, -11, 4, 19].map(function (q) { return P('M' + q + ' -3h7v25h-7Z', '#fff', sw(2.2)); }).join('') + P('M-40 22H40V30H-40Z', '#ffc48a')), x, y, s);
  }
  /* 水龍頭（往下流） */
  function tap(x, y, s, c) { return put(ink(P('M-9 -34H9V-14H-9Z', c) + P('M-16 -16H16C22 -16 24 -12 24 -6V2H8V-2H-16Z', c) + P('M6 2H26V9H6Z', '#fff') + P('M-24 -20H-14V2H-24Z', c)) + K.limb('M0 -36V-43M-13 -43H13', 4, c), x, y, s); }
  /* 一扇門：門牌、把手 */
  function door(x, y, c, no, t) {
    return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-42 118V2A42 42 0 0 1 42 2V118Z" stroke-width="3" stroke-linejoin="round" style="fill:var(--' + c + '-f);stroke:var(--wire)"/><path d="M-33 110V4A33 33 0 0 1 33 4V110Z" style="fill:var(--' + c + '-b)"/>' +
      '<circle cx="24" cy="66" r="4.500" stroke="' + INK + '" stroke-width="2" fill="#ffc933"/><circle cx="0" cy="-8" r="14" style="fill:var(--' + c + '-f)"/><text x="0" y="-2.500" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">' + no + '</text>' + T(0, 34, t, { b: 900, z: 21, c: c }) + '</g>';
  }
  /* 海邊的馬路 */
  function coast(h, y) {
    return R(0, 0, 360, h, '#a9e4ff') + C(312, 40, 20, '#ffe45c', 'stroke="' + INK + '" stroke-width="2.600"') + ink(P('M-10 ' + (y - 26) + 'C20 ' + (y - 74) + ' 60 ' + (y - 84) + ' 92 ' + (y - 48) + ' 112 ' + (y - 70) + ' 150 ' + (y - 62) + ' 176 ' + (y - 26) + 'Z', '#6fcf97') + R(-10, y - 28, 380, 30, '#4fb3e8', sw(2.6))) +
      P('M206 ' + (y - 16) + 'q9-7 18 0t18 0M282 ' + (y - 10) + 'q9-7 18 0t18 0M110 ' + (y - 10) + 'q9-7 18 0t18 0', '', 'stroke="#fff" ' + sw(3) + ' stroke-linecap="round"') + ink(R(-10, y, 380, h, '#6b6580')) + P('M0 ' + (y + 30) + 'H360', '', 'stroke="#fff" stroke-width="5" stroke-dasharray="26 18"');
  }

  /* 擂台：y 是地板的高度 */
  function arena(h, y) {
    var c = '', i;
    for (i = 0; i < 13; i++) c += C(i * 30, y - 66 - (i % 2) * 9, 17, '#4a3da6', NO);
    return R(0, 0, 360, h, '#6a5ad0') + K.rays(180, y - 70, 340, 14, '#7b6ce0', .75) + c + R(0, y - 62, 360, 70, '#4a3da6') + P('M64 -10L-30 ' + y + 'H156ZM296 -10L204 ' + y + 'H390Z', '#fff', 'opacity=".12"') +
      ink(R(-10, y, 380, h, '#fff4d9') + R(-10, y + 24, 380, h, '#e5392d')) + P('M0 ' + (y + 38) + 'H360', '', 'stroke="#ffe45c" stroke-width="5" stroke-dasharray="14 12"') +
      K.limb('M6 ' + (y - 56) + 'H354', 3.4, '#ff6f5e') + K.limb('M6 ' + (y - 36) + 'H354', 3.4, '#fff') + K.limb('M6 ' + (y - 16) + 'H354', 3.4, '#4f9dff') + ink(R(-4, y - 74, 13, 82, '#ff5a4d', 'rx="3"') + R(351, y - 74, 13, 82, '#4f9dff', 'rx="3"'));
  }

  var F = {
    /* ──────── 第 1 章：封面和六格漫畫 ──────── */
    cover1: function () {
      return scene(214, platform(214) + K.bench(118, 142, 124) + K.burst(181, 138, 54, 40, 14, '#fff3a8', 6) + K.wallet(155, 122, 1) +
        put(K.kid('an', { f: 'wow' }), 66, 114, 1.12) + put(K.kid('zhe', { f: 'greedy', arm: 'point', m: 1 }), 298, 114, 1.12) + mark(120, 54, '!'));
    },
    c1a: function () {
      return scene(196, platform(196, '月台　21:00') + K.bench(26, 118, 308) + K.burst(258, 128, 50, 38, 14, '#fff3a8', 4) + K.wallet(232, 111, 1) + shine(258, 128) + put(K.kid('an', { f: 'wow' }), 104, 98, 1.06) + mark(160, 66, '!'));
    },
    c1b: function () {
      return scene(196, R(0, 0, 360, 196, '#ffc933') + K.rays(212, 104, 320, 14, '#ff9f2e', .75) + fade(360, 196, '#ffb52e', 90) + K.wallet2(218, 108, 1.12) + boom('6,000 元', 218, 152, 32, '#fff', -4, 8) + put(K.kid('an', { f: 'wow' }), 56, 124, .92));
    },
    c1c: function () {
      return scene(204, R(0, 0, 360, 204, '#ff8fa8') + K.speed(150, 110, 340, 40, '#ffd3dc', 130, 96) + fade(360, 204, '#ff8fa8') + put(K.kid('zhe', { f: 'greedy', arm: 'point' }), 112, 104, 1.18) +
        K.bill(296, 128, 16, .95) + K.bill(250, 172, -10, .95) + K.bill(326, 172, 24, .8) + ink(C(222, 116, 9, '#ffc933', sw(2.4)) + C(342, 92, 8, '#ffc933', sw(2.4))) + boom('賺到了！', 268, 60, 37, '#ffe45c', -7, 8));
    },
    c1d: function () {
      return half(152, R(0, 0, 180, 152, '#9fd3ff') + K.tone(0, 0, 180, 152, '#1d5fd1', .16) + fade(180, 152, '#9fd3ff') + put(K.kid('an', { f: 'worry', arm: 'think' }), 56, 90, .94) + ink(C(92, 62, 3.5, '#fff', sw(2.4)) + C(100, 53, 5.5, '#fff', sw(2.4)) + E(134, 36, 38, 30, '#fff')) +
        '<defs><clipPath id="c1dt"><circle cx="0" cy="-2" r="44"/></clipPath></defs>' + put('<g clip-path="url(#c1dt)">' + K.kid('owner', { f: 'worry' }) + '</g>', 134, 36, .54));
    },
    c1e: function () {
      return half(152, R(0, 0, 180, 152, '#ffbd75') + K.rays(82, 96, 200, 12, '#ff9f2e', .45) + fade(180, 152, '#ffbd75') + put(K.kid('zhe', { f: 'grin', arm: 'three' }), 78, 98, .96) + boom('三成！', 116, 36, 31, '#fff', 6, 7));
    },
    c1f: function () {
      return scene(218, R(0, 0, 360, 218, '#b79bff') + K.speed(176, 120, 360, 46, '#dccfff', 150, 104) + fade(360, 218, '#b79bff') + put(K.xieG({ f: 'stern', p: 'stop' }), 106, 126, .94) + put(K.kid('qing', { f: 'calm', arm: 'up' }), 262, 132, 1.06) + boom('等一下！', 236, 58, 42, '#ffe45c', -5, 9));
    },

    /* ──────── 第 1 章：圖解 ──────── */
    relation: function () {
      function node(x, y, inner, name, sub) { return inner + T(x, y + 43, name, { b: 800, z: 13.5 }) + (sub ? T(x, y + 58, sub, { z: 11.5, c: 'sub' }) : ''); }
      return fig(356,
        arrow(80, 152, 257, 68, 'teal') + arrow(292, 115, 292, 142, 'teal') + arrow(259, 178, 82, 178, 'teal') + arrow(259, 288, 80, 206, 'no', 1) +
        tagbox(134, 98, 116, 40, '① 趕快交出去', '民法第 803 條', 'teal') + tagbox(170, 178, 122, 40, '③ 報酬最多一成', '民法第 805 條', 'teal') + tagbox(150, 253, 124, 40, '④ 私吞就罰錢', '刑法第 337 條', 'coral') +
        T(283, 129, '② 招領、歸還', { a: 'end', b: 800, c: 'teal' }) + T(283, 144, '民法第 805 條', { a: 'end', z: 11.5 }) +
        node(48, 178, face('an', 48, 178), '小安', '拾得人') + node(292, 42, face('staff', 292, 42), '站務人員', '或警察') + node(292, 176, face('owner', 292, 176), '失主', '') +
        node(292, 298, '<circle cx="292" cy="298" r="25.650" stroke-width="2.250" style="fill:var(--coral-b);stroke:var(--wire)"/>' + court(292, 299, .52), '國家', ''));
    },

    /* 權利和義務是一對：左右各一個人，兩件事 */
    rights: function () {
      function pair(y, l, r, item, name) {
        return '<path d="M126 ' + y + 'H214" fill="none" stroke-width="3" style="stroke:var(--wire)"/>' + tagbox(68, y, 118, 46, l[0], l[1], l[2]) + tagbox(272, y, 118, 46, r[0], r[1], r[2]) +
          '<circle cx="170" cy="' + y + '" r="25" stroke-width="2.250" style="fill:var(--lens);stroke:var(--wire)"/>' + item + T(170, y + 41, name, { b: 800 });
      }
      return fig(262,
        face('an', 68, 34) + T(68, 78, '小安', { b: 800, z: 13.5 }) + face('owner', 272, 34) + T(272, 78, '失主', { b: 800, z: 13.5 }) +
        pair(116, ['權利：可以要', '不要也可以', 'teal'], ['義務：要付', '不能裝沒聽到', 'coral'], K.bill(170, 116, -8, .62), '報酬') +
        pair(204, ['義務：要還', '不能說不還', 'coral'], ['權利：拿回去', '6 個月內來領', 'teal'], K.wallet(156, 194, .54), '錢包'));
    },

    /* 法律和道德：兩個重疊的圓 */
    venn: function () {
      function ring(x, c) { return '<circle cx="' + x + '" cy="128" r="95" fill="none" stroke-width="3" style="stroke:var(--wire)"/>'; }
      return fig(240,
        '<circle cx="122" cy="128" r="95" style="fill:var(--amber-b)"/><circle cx="218" cy="128" r="95" style="fill:var(--teal-b)"/><path d="M170 46a95 95 0 0 1 0 164a95 95 0 0 1 0-164Z" style="fill:var(--lens)"/>' + ring(122) + ring(218) +
        T(62, 24, '道德', { b: 900, z: 18, c: 'amber' }) + T(278, 24, '法律', { b: 900, z: 18, c: 'teal' }) +
        '<svg x="51" y="66" width="46" height="46" viewBox="0 0 60 60">' + K.avatar('zhe', 'smile').replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</svg>' + T(74, 136, '答應朋友', { b: 1 }) + T(74, 153, '卻爽約', { b: 1 }) +
        K.wallet(146, 78, .92) + T(170, 138, '撿到要還', { b: 1 }) + T(170, 160, '不可以偷', { b: 1 }) +
        car(266, 96, .62, '#ff6f5e') + T(266, 136, '開車', { b: 1 }) + T(266, 153, '靠右走', { b: 1 }));
    },

    /* 申論題：誰在哪一天做了什麼 */
    essay1: function () {
      return fig(152,
        '<rect x="112" y="12" width="116" height="96" rx="12" stroke-width="2" style="fill:var(--m-xb);stroke:var(--m-x)"/>' + T(170, 32, '河濱公園草叢', { z: 11.5, b: 1 }) + grass(134, 92) + K.wallet(147, 60, .88) + grass(198, 92) +
        pawn(44, 58, 'blue', '乙') + pawn(296, 58, 'coral', '甲') + arrow(66, 62, 138, 72, 'blue') + arrow(272, 62, 204, 72, 'no') + T(44, 100, '物主', { b: 1 }) + T(296, 100, '拾得人', { b: 1 }) +
        T(44, 122, '第 1 天掉了', { c: 'blue', b: 1 }) + T(44, 139, '第 3 天才發現', { c: 'blue', b: 1 }) + T(296, 122, '第 2 天撿到', { c: 'no', b: 1 }) + T(296, 139, '帶回家花用', { c: 'no', b: 1 }) + T(170, 133, '撿到時，在誰的掌控裡？', { b: 800, c: 'purple' }));
    },

    /* 三種犯罪：動手時東西在誰的掌控圈裡 */
    hold: function () {
      function ring(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" stroke-width="2.600" stroke-dasharray="6 5" style="stroke:var(--' + c + ');fill:var(--' + c + '-b)"/>'; }
      function panel(i, body, h, d, c) {
        return '<g transform="translate(' + (1.5 + i * 114) + ' 1.500)"><rect width="109" height="192" rx="8" stroke-width="2.600" style="fill:var(--card);stroke:var(--wire)"/>' + body +
          '<path d="M1.300 146H107.700V184a7 7 0 0 1-7 7H8.300a7 7 0 0 1-7-7Z" style="fill:var(--' + c + '-b)"/>' + T(54.500, 164, h, { b: 900, z: 14, c: c }) + T(54.500, 181, d, { z: 11.5 }) + '</g>';
      }
      return fig(196,
        panel(0, ring(41, 56, 36, 'blue') + pawn(31, 52, 'blue', '乙') + K.wallet(49, 64, .42) + pawn(89, 56, 'coral', '甲') + arrow(66, 92, 88, 92, 'no') + T(76, 116, '拿走', { z: 12, b: 800, c: 'no' }), '竊盜', '在乙的圈裡', 'coral') +
        panel(1, ring(68, 56, 36, 'coral') + pawn(59, 52, 'coral', '甲') + K.cam(74, 64, .58) + pawn(20, 56, 'blue', '乙') + arrow(14, 98, 44, 98, 'blue') + T(28, 118, '託給甲', { z: 12, b: 800, c: 'blue' }), '侵占', '在甲的圈裡', 'purple') +
        panel(2, ring(30, 34, 26, 'blue') + '<g transform="translate(30 32) scale(.78)">' + pawn(0, 0, 'blue', '乙') + '</g>' + pawn(88, 46, 'coral', '甲') + grass(28, 108) + K.wallet(41, 90, .42) + grass(68, 108) + arrow(84, 76, 68, 92, 'no') + T(52, 128, '草叢', { z: 12, b: 1 }), '侵占遺失物', '不在誰的圈裡', 'amber'));
    },

    /* ──────── 第 2 章：封面和六格漫畫 ──────── */
    cover2: function () {
      var pull = function (d, c, x, y) { return K.limb(d, 13, c) + ink(C(x, y, 8.5, '#ffdcb8')); };
      return scene(214, R(0, 0, 360, 214, '#8fe3c4') + K.rays(180, 118, 330, 16, '#c9f7e2', .9) + ink(R(-10, 172, 380, 60, '#6b6580')) + P('M0 196H360', '', 'stroke="#fff" stroke-width="5" stroke-dasharray="26 18"') +
        put(K.kid('an', { f: 'worry' }), 50, 112, 1.06) + put(K.kid('zhe', { f: 'grin', m: 1 }), 312, 112, 1.06) + K.scooter(180, 132, 1.06) + pull('M78 170C94 172 104 156 116 134', '#3f86f4', 119, 128) + pull('M284 170C268 164 256 140 240 108', '#ff8b2b', 236, 101) +
        P('M128 92l-13-9M126 106h-15M262 80l12-10M268 95l15-2', '', 'stroke="' + INK + '" stroke-width="3.600" stroke-linecap="round"') + mark(176, 38, '?'));
    },
    c2a: function () {
      return scene(196, R(0, 0, 360, 196, '#ffe9b0') + K.tone(0, 0, 360, 60, '#ff9f2e', .28) + ink(R(-10, 166, 380, 60, '#f2c479')) + ink(P('M112 -6V12M302 -6V12', '', sw(4)) + R(94, 10, 226, 30, '#2456c4', 'rx="6"')) + '<text x="207" y="31" text-anchor="middle" font-size="16.500" font-weight="800" fill="#fff">監理站　機車過戶</text>' +
        put(K.kid('staff', { f: 'smile' }), 252, 96, .86) + ink(R(150, 138, 230, 46, '#d59a5b') + R(142, 128, 240, 14, '#ffc48a') + R(296, 96, 44, 30, '#3a3347', 'rx="4"')) + '<text x="318" y="117.500" text-anchor="middle" font-size="16" font-weight="900" fill="#ffe45c">44</text>' +
        ink(P('M170 120h34l5 9h-44Z', '#fff', sw(2.4))) + P('M178 124h18', '', 'stroke="#8d86a6" stroke-width="2.400" stroke-linecap="round"') + put(K.kid('an', { f: 'shock', arm: 'think' }), 74, 112, 1.1) + boom('咦？', 146, 80, 30, '#ffe45c', -8, 7));
    },
    c2b: function () {
      return scene(196, R(0, 0, 360, 196, '#ffd43b') + K.rays(250, 96, 320, 14, '#ff9f2e', .7) + fade(360, 196, '#ffb52e', 84) + K.idcard(254, 116, 6, 1.75) + boom('掛我的名！', 236, 52, 35, '#fff', -4, 8) + put(K.kid('zhe', { f: 'grin', arm: 'point' }), 78, 108, 1.12));
    },
    c2c: function () {
      return scene(204, coast(204, 128) + put(K.kid('an', { f: 'worry', arm: 'up' }), 50, 122, .92) + put(K.kid('zhe', { f: 'grin', hat: '#ffd43b' }), 226, 70, .84) + K.limb('M246 118C258 122 268 114 274 104', 12, '#ff8b2b') + K.scooter(240, 144, 1.04) + ink(C(276, 98, 7.5, '#ffdcb8')) +
        ink(C(150, 172, 9, '#fff', sw(2.6)) + C(136, 160, 12, '#fff', sw(2.6)) + C(152, 152, 7, '#fff', sw(2.6))) + boom('噗噗噗～', 122, 40, 30, '#fff', -6, 7));
    },
    c2d: function () {
      return half(152, R(0, 0, 180, 152, '#ffb0a3') + K.rays(60, 96, 200, 12, '#ff8f80', .6) + fade(180, 152, '#ffb0a3') + put(K.kid('zhe', { f: 'grin' }), 54, 88, .94) + K.limb('M78 140C94 142 104 134 110 126', 12, '#ff8b2b') + K.lawbook(134, 106, 1.12, 8) + ink(C(112, 122, 8, '#ffdcb8')) + boom('沒寫！', 124, 40, 31, '#ffe45c', 6, 7));
    },
    c2e: function () {
      return half(152, R(0, 0, 180, 152, '#9fd3ff') + K.tone(0, 0, 180, 152, '#1d5fd1', .16) + fade(180, 152, '#9fd3ff') + put(K.kid('zhe', { f: 'smile' }), 48, 66, .88) + K.scooter(104, 122, .82) + K.limb('M74 116C92 122 110 116 122 103', 11, '#ff8b2b') + ink(C(125, 98, 7.5, '#ffdcb8')) +
        [[108, 40, 1], [138, 28, .66]].map(function (q) { return put(ink(P('M0 8C-14 -4 -8 -16 0 -8 8 -16 14 -4 0 8Z', '#ff5a7d', sw(2.6))), q[0], q[1], q[2]); }).join(''));
    },
    c2f: function () {
      return scene(218, R(0, 0, 360, 218, '#ffd43b') + K.speed(236, 116, 380, 46, '#fff3a8', 150, 96) + fade(360, 218, '#ffd43b') + put(K.kid('qing', { f: 'calm' }), 42, 130, .9) + put(K.charge(), 186, 128, .86) + K.burst(264, 116, 34, 20, 10, '#fff', 8) + put(K.kid('zhe', { f: 'shock', m: 1 }), 308, 124, 1, 9) + boom('咚！', 236, 62, 46, '#ff5a4d', -6, 9));
    },

    /* ──────── 第 2 章：圖解 ──────── */
    relation2: function () {
      function name(x, y, a, b) { return T(x, y, a, { b: 800, z: 13.5 }) + (b ? T(x, y + 15, b, { z: 11.5, c: 'sub' }) : ''); }
      return fig(364,
        arrow(184, 62, 68, 148, 'teal') + arrow(80, 166, 258, 166, 'purple') + arrow(290, 232, 168, 314, 'blue') + arrow(258, 206, 82, 206, 'no', 1) +
        tagbox(124, 107, 128, 40, '① 付錢，車交給他', '民法第 761 條', 'teal') + tagbox(170, 160, 128, 40, '② 拜託：先掛你的名', '叫做「借名登記」', 'purple') + tagbox(170, 212, 128, 40, '④ 請你過戶回來', '比照民法第 541 條', 'coral') + tagbox(246, 268, 146, 40, '③ 登記成阿哲', '罰單、養管費寄給他', 'blue') +
        C(80, 46, 40, '#cfe3ff', 'stroke="' + INK + '" stroke-width="2.250"') + K.scooter(80, 51, .5) + shop(212, 38, .86) + name(268, 44, '車行', '') +
        face('an', 48, 180) + name(48, 223, '小安', '出錢的人') + face('zhe', 292, 180) + name(292, 223, '阿哲', '') + office(126, 314, .84, '監理站') + name(126, 356, '監理站', ''));
    },
    /* 法源：兩個水龍頭，流進同一個水池 */
    sources: function () {
      function chip(x, y, w, t, c) { return '<rect x="' + (x - w / 2) + '" y="' + (y - 15) + '" width="' + w + '" height="30" rx="9" stroke-width="2" style="fill:var(--card);stroke:var(--' + c + ')"/>' + T(x, y + 5, t, { b: 800, z: 14 }); }
      function water(x) { return '<path d="M' + (x - 8) + ' 224H' + (x + 8) + 'V280H' + (x - 8) + 'Z" fill="#7cc6ff"/><path d="M' + (x - 3) + ' 232V272M' + (x + 4) + ' 238V266" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>'; }
      return fig(336,
        '<rect x="3" y="6" width="206" height="162" rx="15" style="fill:var(--teal-b)"/><rect x="219" y="6" width="118" height="162" rx="15" style="fill:var(--amber-b)"/>' +
        T(106, 30, '成文法', { b: 900, z: 17, c: 'teal' }) + T(106, 47, '寫成條文，經過公布', { z: 12 }) + T(278, 30, '不成文法', { b: 900, z: 17, c: 'amber' }) + T(278, 47, '沒有寫成條文', { z: 12 }) +
        chip(56, 74, 88, '憲法', 'teal') + chip(156, 74, 88, '法律', 'teal') + chip(56, 110, 88, '命令', 'teal') + chip(156, 110, 88, '自治法規', 'teal') + chip(106, 146, 88, '條約', 'teal') + chip(278, 78, 92, '習慣', 'amber') + chip(278, 118, 92, '法理', 'amber') +
        water(118) + water(290) + tap(102, 218, 1, '#2fbf9b') + tap(274, 218, 1, '#ffb52e') +
        ink(P('M22 276H318L304 328H36Z', '#4f9dff')) + P('M34 286q12-8 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0', '', 'stroke="#fff" stroke-width="3" stroke-linecap="round"') + '<text x="170" y="315" text-anchor="middle" font-size="17" font-weight="900" fill="#fff" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round" paint-order="stroke">法官判案的依據</text>');
    },
    /* 民法第 1 條：三道門 */
    doors: function () {
      return fig(236,
        '<path d="M6 176H334" stroke-width="3" stroke-linecap="round" style="stroke:var(--wire)"/>' + door(50, 56, 'teal', 1, '法律') + door(170, 56, 'amber', 2, '習慣') + door(290, 56, 'purple', 3, '法理') +
        arrow(97, 124, 123, 124, 'no') + arrow(217, 124, 243, 124, 'no') + T(110, 98, '沒', { z: 12, b: 800, c: 'no' }) + T(110, 113, '規定', { z: 12, b: 800, c: 'no' }) + T(230, 98, '沒', { z: 12, b: 800, c: 'no' }) + T(230, 113, '習慣', { z: 12, b: 800, c: 'no' }) +
        T(50, 197, '國家寫好的條文', { z: 12, b: 1 }) + T(170, 197, '大家遵守的規矩', { z: 12, b: 1 }) + T(290, 197, '法律背後的道理', { z: 12, b: 1 }) + T(50, 215, '利息不能滾利息', { z: 11.5, c: 'sub' }) + T(170, 215, '以前的標會', { z: 11.5, c: 'sub' }) + T(290, 215, '借名比照委任', { z: 11.5, c: 'sub' }));
    },
    /* 類推適用：找最像的，把規定搬過來 */
    similar: function () {
      function box(x, c) { return '<rect x="' + x + '" y="4" width="138" height="118" rx="15" stroke-width="2.600" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/>'; }
      function row(y, t, no, so) {
        return '<rect x="4" y="' + y + '" width="196" height="36" rx="10" stroke-width="2" style="fill:var(--card);stroke:var(--teal)"/>' + T(15, y + 23, t, { a: 'start', b: 800, z: 13.5 }) + T(190, y + 23, no, { a: 'end', z: 12, c: 'teal', b: 1 }) + arrow(206, y + 18, 244, y + 18, 'purple') + T(250, y + 23, so, { a: 'start', b: 800, z: 13.5, c: 'purple' });
      }
      return fig(286,
        box(4, 'teal') + box(198, 'purple') + T(73, 28, '委任', { b: 900, z: 17, c: 'teal' }) + T(267, 28, '借名登記', { b: 900, z: 17, c: 'purple' }) +
        C(73, 65, 33, '#fff') + C(258, 65, 33, '#fff') + put(ink(P('M-26 -12H26V24H-26Z', '#b9783c') + P('M-10 -12V-20H10V-12', '', sw(4)) + P('M-26 3H26', '', sw(2.4)) + P('M-5 -2H5V9H-5Z', '#ffc933', sw(2.2))), 73, 62, .84) + K.scooter(259, 71, .43) + ink(P('M288 40h34v20h-34l-7-10Z', '#ffe45c', sw(2.4))) + T(306, 54.5, '阿哲', { z: 11.5, b: 800 }).replace('var(--ink)', INK) +
        T(73, 110, '拜託你幫我辦事', { b: 1, z: 13 }) + T(267, 110, '拜託你讓我掛名', { b: 1, z: 13 }) + '<circle cx="170" cy="63" r="22" stroke-width="2.600" style="fill:var(--hl);stroke:var(--wire)"/>' + T(170, 60, '都靠', { b: 800, z: 12.5 }) + T(170, 75, '信任', { b: 800, z: 12.5 }) +
        T(102, 146, '委任的規定', { b: 800, z: 13, c: 'teal' }) + T(225, 146, '搬過來', { b: 800, z: 13, c: 'purple' }) + row(156, '隨時可以喊停', '第 549 條', '小安能喊停') + row(200, '拿到的要交出來', '第 541 條', '阿哲要過戶') + row(244, '墊的錢要還', '第 546 條', '小安要還錢'));
    },
    /* 申論題：出錢的人和登記的人 */
    essay2: function () {
      return fig(166,
        pawn(48, 54, 'blue', '甲') + house(170, 58, .98) + pawn(292, 54, 'coral', '乙') + arrow(72, 58, 118, 58, 'blue') + arrow(268, 58, 222, 58, 'no') + T(95, 48, '出錢', { b: 800, c: 'blue' }) + T(245, 48, '登記', { b: 800, c: 'no' }) + T(48, 98, '真正的買主', { b: 1 }) + T(292, 98, '登記的名字', { b: 1 }) +
        T(48, 116, '住在裡面、繳稅', { z: 11.5, c: 'sub' }) + T(292, 116, '只是掛名', { z: 11.5, c: 'sub' }) + arrow(100, 134, 240, 134, 'purple') + T(170, 154, '三年後：請你移轉登記給我', { b: 800, c: 'purple' }));
    },

    /* ──────── 第 3 章：封面和六格漫畫 ──────── */
    cover3: function () {
      return scene(214, R(0, 0, 360, 214, '#ffb3c4') + K.rays(180, 120, 330, 16, '#ffd3dd', .9) + ink(R(-10, 184, 380, 60, '#f2c479')) + K.carton(180, 116, 1.12, '') +
        K.notice(158, 134, .58, -4, [['恕不退換', 27, '#e5392d']], 140, 70) + put(K.kid('an', { f: 'shock' }), 52, 116, 1.04) + put(K.kid('shop', { f: 'grin', m: 1 }), 310, 116, 1.04) +
        P('M222 133l5-9M236 141l9-6M241 155l10-1', '', 'stroke="#e5392d" stroke-width="4" stroke-linecap="round"') + K.dino(217, 163, .4) + mark(180, 36, '?'));
    },
    c3a: function () {
      var bed = ink(P('M-8 86C20 74 96 74 124 88L128 170H-8Z', '#fff')) + put(K.kid('an', { f: 'wow' }), 78, 100, 1.02);
      return scene(196, R(0, 0, 360, 196, '#39508f') + K.tone(0, 0, 360, 196, '#0f1a44', .3) + ink(R(16, 12, 78, 58, '#17235a', 'rx="5"')) + ink(R(16, 12, 78, 58, 'none', 'rx="5" stroke="#fff" ' + sw(3))) + C(70, 34, 12, '#ffe9a8') + C(75, 31, 10, '#17235a') +
        P('M32 28v6M29 31h6M48 48v6M45 51h6', '', 'stroke="#ffe9a8" stroke-width="2.200" stroke-linecap="round"') + '<path d="M108 74L196 8V188L108 130Z" fill="#cdeffc" opacity=".28"/>' + bed + ink(P('M-10 152C30 134 120 134 160 154V206H-10Z', '#8fb3ff')) + P('M10 172c22-8 60-10 92-6', '', 'stroke="#fff" ' + sw(3.4) + ' stroke-linecap="round"') +
        K.phone(262, 98, 1, 5, K.rays(0, 10, 170, 14, '#fff3a8', 1) + K.dino(4, 20, 1.04) + ink(R(-70, -84, 140, 30, '#e5392d', NO)) + '<text x="0" y="-61" text-anchor="middle" font-size="19" font-weight="900" fill="#fff">超大隻！</text>', 134, 184, '#ffe27a') +
        put(boom('499 元', 0, 0, 33, '#ffe45c', 0, 8), 272, 178, 1, -5) + K.limb('M108 150C136 158 164 150 188 136', 13, '#3f86f4') + ink(C(194, 132, 9.5, '#ffdcb8')));
    },
    c3b: function () {
      return scene(196, R(0, 0, 360, 196, '#ffb52e') + K.rays(146, 104, 320, 16, '#ffd43b', .9) + fade(360, 196, '#ffb52e') + K.carton(262, 122, 1.16, '超大') + put(K.kid('an', { f: 'shock' }), 72, 108, 1.1) + K.limb('M98 156C112 162 128 156 136 146', 13, '#3f86f4') +
        ink(P('M124 128C131 135 161 135 168 127 169 140 158 146 146 146S124 141 124 128Z', '#ffdcb8') + C(166, 128, 5, '#ffdcb8')) + K.dino(147, 111, .36) + P('M118 96l-11-6M124 82l-8-10M176 96l11-6M170 82l8-10', '', 'stroke="#e5392d" stroke-width="4" stroke-linecap="round"') + boom('好小！', 206, 46, 40, '#fff', -6, 9));
    },
    c3c: function () {
      return scene(216, R(0, 0, 360, 216, '#ffa3bd') + K.speed(180, 110, 360, 44, '#ffd3e0', 168, 96) + fade(360, 216, '#ffa3bd', 40) + put(K.kid('shop', { f: 'grin' }), 180, 50, .98) + K.notice(180, 142, 1, -2, [['特價商品', 27], ['恕不退換', 38, '#e5392d']], 262, 118, '本店公告') +
        ink(C(72, 90, 10, '#ffdcb8') + C(286, 82, 10, '#ffdcb8')) + P('M66 86v8M72 84v9M280 78v8M286 76v9', '', 'stroke="' + INK + '" stroke-width="2.200" stroke-linecap="round"'));
    },
    c3d: function () {
      return half(152, R(0, 0, 180, 152, '#ffbd75') + K.rays(126, 90, 200, 12, '#ff9f2e', .45) + fade(180, 152, '#ffbd75') + K.notice(138, 94, .74, 4, [['恕不', 25], ['退換', 25]], 84, 104) + put(ink(P('M-24 12L-28 -14 -12 -2 0 -20 12 -2 28 -14 24 12Z', '#ffd43b') + C(-28, -15, 3.4, '#ff5a4d', sw(2)) + C(0, -21, 3.4, '#ff5a4d', sw(2)) + C(28, -15, 3.4, '#ff5a4d', sw(2))), 141, 44, .84, 4) +
        put(K.kid('zhe', { f: 'grin', arm: 'point' }), 36, 100, .84) + boom('最大！', 58, 31, 31, '#fff', -6, 7));
    },
    c3e: function () {
      return half(152, R(0, 0, 180, 152, '#9fd3ff') + K.tone(0, 0, 180, 152, '#1d5fd1', .16) + fade(180, 152, '#9fd3ff') + put(K.kid('an', { f: 'worry' }), 62, 84, .96) + K.limb('M84 132C96 138 108 138 118 134', 12, '#3f86f4') + ink(P('M108 117C116 125 148 125 156 116 157 129 146 135 132 135S108 130 108 117Z', '#ffdcb8') + C(154, 117, 5, '#ffdcb8')) + K.dino(132, 99, .42) +
        ink(P('M112 20h46a9 9 0 0 1 9 9v10a9 9 0 0 1-9 9h-38l-10 9 2-9a9 9 0 0 1-9-9V29a9 9 0 0 1 9-9Z', '#fff', sw(2.6))) + C(122, 34, 3.4, INK) + C(135, 34, 3.4, INK) + C(148, 34, 3.4, INK));
    },
    c3f: function () {
      function layer(y1, y2, c, t, z) { var a = (y1 - 50) * .56, b = (y2 - 50) * .56; return ink(P('M' + (176 - a) + ' ' + y1 + 'H' + (176 + a) + 'L' + (176 + b) + ' ' + y2 + 'H' + (176 - b) + 'Z', c)) + '<text x="176" y="' + (y2 - 11) + '" text-anchor="middle" font-size="' + z + '" font-weight="900" fill="' + INK + '">' + t + '</text>'; }
      return scene(218, R(0, 0, 360, 218, '#b79bff') + K.speed(176, 126, 380, 46, '#dccfff', 150, 104) + fade(360, 218, '#b79bff') + layer(50, 106, '#ff8f80', '憲法', 16) + layer(108, 150, '#ffd43b', '法律', 21) + layer(152, 196, '#7cc0ff', '命令', 21) +
        put(K.xieG({ f: 'stern', p: 'stop' }), 54, 140, .78) + put(K.kid('qing', { f: 'calm', arm: 'point', m: 1 }), 324, 127, .96) + K.notice(276, 176, .42, 24, [['恕不', 25], ['退換', 25]], 84, 104) + boom('沒你的位子！', 182, 40, 34, '#ffe45c', -3, 8));
    },

    /* ──────── 第 3 章：圖解 ──────── */
    /* 每個規定是誰訂的 */
    relation3: function () {
      function name(x, y, a, b) { return T(x, y, a, { b: 800, z: 13.5 }) + (b ? T(x, y + 15, b, { z: 11.5, c: 'sub' }) : ''); }
      return fig(356,
        arrow(48, 110, 48, 232, 'teal') + arrow(292, 110, 292, 232, 'blue') + arrow(92, 40, 248, 40, 'purple') + arrow(256, 256, 82, 256, 'no', 1) + arrow(82, 302, 256, 302, 'teal') +
        tagbox(74, 170, 142, 42, '① 7 天內可以退', '消費者保護法第 19 條', 'teal') + tagbox(268, 170, 138, 42, '③ 只有七種例外', '例外情事準則第 2 條', 'blue') + tagbox(170, 40, 104, 42, '② 例外給你訂', '這叫做「授權」', 'purple') +
        tagbox(169, 247, 112, 40, '④ 恕不退換', '自己貼的公告', 'coral') + tagbox(169, 304, 112, 40, '⑤ 我要退貨', '收到的第 2 天', 'teal') +
        hall(48, 42, .9) + name(48, 86, '立法院', '訂法律') + office(292, 42, .9, '行政院') + name(292, 86, '行政院', '訂命令') +
        face('an', 46, 278) + name(46, 322, '小安', '收到迷你恐龍') + face('shop', 294, 278) + name(294, 322, '店家', '貼公告的人'));
    },
    /* 法規金字塔 */
    pyramid: function () {
      function hw(y) { return (y - 8) * 120 / 190; }
      function layer(y1, y2, c) { var a = hw(y1), b = hw(y2); return '<path d="M' + (128 - a).toFixed(1) + ' ' + y1 + 'H' + (128 + a).toFixed(1) + 'L' + (128 + b).toFixed(1) + ' ' + y2 + 'H' + (128 - b).toFixed(1) + 'Z" stroke-width="3" stroke-linejoin="round" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/>'; }
      return fig(306,
        layer(8, 78, 'purple') + layer(83, 138, 'coral') + layer(143, 198, 'blue') + T(128, 66, '憲法', { b: 900, z: 17, c: 'purple' }) + T(128, 109, '法律', { b: 900, z: 19, c: 'coral' }) + T(128, 128, '立法院通過，總統公布', { z: 11.5 }) + T(128, 169, '命令', { b: 900, z: 19, c: 'blue' }) + T(128, 188, '行政機關訂的', { z: 11.5 }) +
        T(172, 40, '國家的根本大法', { a: 'start', z: 12 }) + '<path d="M150 36H168" stroke-width="2" stroke-linecap="round" style="stroke:var(--purple)"/>' + arrow(22, 112, 22, 34, 'no') + T(22, 24, '大', { b: 900, z: 17, c: 'no' }) + T(22, 131, '小', { b: 900, z: 13, c: 'no' }) +
        '<path d="M296 92L338 198H254Z" stroke-width="3" stroke-linejoin="round" style="fill:var(--teal-b);stroke:var(--teal)"/>' + T(296, 165, '自治', { b: 900, z: 14, c: 'teal' }) + T(296, 183, '法規', { b: 900, z: 14, c: 'teal' }) +
        '<path d="M2 202H338" stroke-width="3" stroke-linecap="round" style="stroke:var(--wire)"/>' + T(128, 220, '中央訂的', { b: 1, z: 12.5 }) + T(296, 220, '地方訂的', { b: 1, z: 12.5 }) +
        '<rect x="3" y="236" width="334" height="66" rx="12" stroke-width="2.400" stroke-dasharray="7 6" style="fill:var(--card);stroke:var(--sub)"/>' + K.notice(42, 270, .4, -6, [['恕不', 25], ['退換', 25]], 84, 104) + T(80, 263, '店家公告、公司規定', { a: 'start', b: 800, z: 14 }) + T(80, 283, '不是法規，只是約定，站在金字塔外面', { a: 'start', z: 12, c: 'sub' }));
    },
    /* 法律 4 種名字、命令 7 種名字 */
    names: function () {
      function chip(i, y, t, l, c) {
        var x = 10 + i * 81.5;
        return '<rect x="' + x + '" y="' + y + '" width="75.500" height="68" rx="10" stroke-width="2" style="fill:var(--card);stroke:var(--' + c + ')"/>' + T(x + 37.75, y + 25, t, { b: 900, z: 18, c: c }) + T(x + 37.75, y + 44, l[0], { z: 11.5 }) + T(x + 37.75, y + 59, l[1] || '', { z: 11.5 });
      }
      function brace(x1, x2, y, t) { return '<path d="M' + x1 + ' ' + y + 'v5H' + x2 + 'v-5" fill="none" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--blue)"/>' + T((x1 + x2) / 2, y + 20, t, { b: 900, z: 13.5, c: 'blue' }); }
      return fig(362,
        '<rect x="2" y="2" width="336" height="112" rx="14" style="fill:var(--coral-b)"/><rect x="2" y="124" width="336" height="236" rx="14" style="fill:var(--blue-b)"/>' + T(14, 26, '法律：4 種名字', { a: 'start', b: 900, z: 16, c: 'coral' }) + T(14, 148, '命令：7 種名字', { a: 'start', b: 900, z: 16, c: 'blue' }) +
        chip(0, 38, '法', ['民法'], 'coral') + chip(1, 38, '律', ['現在', '一部都沒有'], 'coral') + chip(2, 38, '條例', ['道路交通管理', '處罰條例'], 'coral') + chip(3, 38, '通則', ['地方稅法', '通則'], 'coral') +
        chip(0, 160, '規則', ['道路交通', '安全規則'], 'blue') + chip(1, 160, '細則', ['消保法', '施行細則'], 'blue') + chip(2, 160, '準則', ['例外情事', '準則'], 'blue') + chip(3, 160, '辦法', ['役男出境', '處理辦法'], 'blue') + brace(14, 244, 232, '三則') + brace(258, 326, 232, '一辦') +
        chip(0, 262, '規程', ['各機關', '組織規程'], 'blue') + chip(1, 262, '綱要', ['電力調度', '原則綱要'], 'blue') + chip(2, 262, '標準', ['噪音管制', '標準'], 'blue') + brace(14, 244, 334, '程、綱、標') + put(K.xieG({ f: 'happy', p: 'sit' }), 292, 304, .5));
    },
    /* 七種例外：圍欄裡面；特價恐龍在外面 */
    seven: function () {
      var IC = [
        ink(P('M-20 -2H20L15 20H-15Z', '#ffd43b', sw(2.6)) + P('M-23 -2C-25 -12 -14 -18 -9 -15 -6 -24 8 -24 10 -15 18 -18 25 -10 23 -2Z', '#fff', sw(2.6)) + C(0, -25, 4.6, '#ff5a4d', sw(2.4)) + P('M-9 0L-7 19M0 0V19M9 0L7 19', '', sw(2))),
        ink(P('M14 -12C30 -14 30 12 13 11', '', sw(8)) + P('M14 -12C30 -14 30 12 13 11', '', 'stroke="#8fd0ff" ' + sw(3)) + P('M-20 -20H15V18C15 21 13 22 11 22H-16C-18 22 -20 21 -20 18Z', '#8fd0ff', sw(2.6))) + '<text x="-2.500" y="8" text-anchor="middle" font-size="20" font-weight="900" fill="' + INK + '">安</text>',
        ink(P('M-24 -20H16V22H-18C-22 22 -24 20 -24 16Z', '#fff', sw(2.6)) + P('M16 -8H24V16C24 20 22 22 18 22 16 22 16 20 16 18Z', '#e6e1f2', sw(2.6)) + P('M-18 -13H10V-4H-18Z', '#ff8f80', sw(2)) + P('M-17 3H-5V14H-17ZM1 3H10M1 9H10M1 15H10', '#cfe3ff', sw(2.2))),
        ink(C(4, 0, 21, '#d9ecff', sw(2.6)) + C(4, 0, 7, '#fff', sw(2.4)) + C(4, 0, 2, INK, NO) + P('M-26 -22H-6L-2 -14 -8 -6 -3 2 -8 10 -4 22H-26Z', '#ff9f8c', sw(2.6))) + P('M14 -13C18 -10 20 -6 20 -1', '', 'stroke="#fff" stroke-width="3" stroke-linecap="round"'),
        ink('<rect x="-17" y="-24" width="34" height="48" rx="6" fill="#3a3347" stroke-width="2.600"/>' + P('M-12 -18H12V15H-12Z', '#cdeffc', sw(2)) + P('M-5 -10L8 -2 -5 6Z', '#ff5a4d', sw(2.4))),
        put(ink(P('M-26 -4H10V5H-26C-31 5 -31 -4 -26 -4Z', '#7ed0a8', sw(2.6)) + P('M10 -5H26V6H10Z', '#7ed0a8', sw(2.6)) + P('M10 -14H26V-5H10Z', '#fff', sw(2.4)) + P('M15 -14V-5M21 -14V-5', '', sw(1.8)) + P('M9 -14C12 -22 24 -22 28 -15Z', '#8fd0ff', sw(2.4))), 0, 3, .96, -28),
        put(ink(P('M-26 2C-30 -4 -26 -8 -20 -6L16 -6C26 -6 30 2 24 5L-14 7C-20 7 -24 6 -26 2Z', '#fff', sw(2.6)) + P('M-24 -5L-31 -19H-23L-12 -6Z', '#4f9dff', sw(2.6)) + P('M0 0L-13 20H-4L14 1Z', '#4f9dff', sw(2.6)) + P('M2 -6L-4 -17H3L13 -6Z', '#4f9dff', sw(2.4)) + C(17, -1, 1.8, INK, NO) + C(9, -1, 1.8, INK, NO)), 0, 0, .98, -10)
      ], TX = [['① 容易壞掉', '蛋糕、生鮮'], ['② 訂做的', '刻你的名字'], ['③ 報紙雜誌', ''], ['④ 影音、軟體', '已經拆封'], ['⑤ 線上內容', '同意後才給'], ['⑥ 衛生用品', '已經拆封'], ['⑦ 國際機票', '']];
      var g = '', i, x, y;
      for (i = 0; i < 7; i++) { x = 45 + (i % 4) * 83.3; y = i < 4 ? 36 : 134; g += '<circle cx="' + x + '" cy="' + y + '" r="31" style="fill:var(--card)"/>' + put(IC[i], x, y, i === 6 ? .92 : .9) + T(x, y + 48, TX[i][0], { b: 800, z: 12.5 }) + (TX[i][1] ? T(x, y + 63, TX[i][1], { z: 11.5, c: 'sub' }) : ''); }
      var pk = '';
      for (i = 0; i < 14; i++) pk += P('M' + (4 + i * 24.4) + ' 250V222L' + (12 + i * 24.4) + ' 212 ' + (20 + i * 24.4) + ' 222V250Z', '#ffe0b0', sw(2.4));
      return fig(346, '<rect x="1" y="1" width="338" height="236" rx="14" style="fill:var(--amber-b)"/>' + g + '<rect x="258" y="106" width="76" height="58" rx="11" stroke-width="2.400" style="fill:var(--hl);stroke:var(--wire)"/>' + T(296, 131, '店家要', { b: 800, z: 13 }) + T(296, 149, '先告訴你', { b: 800, z: 13 }) +
        ink(P('M-2 226H342V232H-2ZM-2 240H342V246H-2Z', '#d99e5f', sw(2.4)) + pk) + K.dino(66, 304, .72) + put(ink(P('M-22 -12H16L26 0 16 12H-22Z', '#ffe45c', sw(2.6)) + C(17, 0, 2.6, '#fff', sw(2))) + '<text x="-4" y="5" text-anchor="middle" font-size="14" font-weight="900" fill="#e5392d">特價</text>', 118, 326, .96, -8) +
        T(150, 286, '特價品不在裡面', { a: 'start', b: 900, z: 17, c: 'teal' }) + T(150, 306, '收到後 7 天內，可以退', { a: 'start', b: 1, z: 13 }));
    },
    /* 法律保留的四層階梯 */
    levels: function () {
      function step(i, c, a, b) {
        var w = 208 + i * 43, y = 4 + i * 64;
        return '<rect x="' + (338 - w) + '" y="' + y + '" width="' + w + '" height="58" rx="11" stroke-width="2.400" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/><circle cx="' + (338 - w + 22) + '" cy="' + (y + 29) + '" r="13" style="fill:var(--' + c + '-f)"/><text x="' + (338 - w + 22) + '" y="' + (y + 34.5) + '" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">' + (i + 1) + '</text>' +
          T(338 - w + 43, y + 25, a, { a: 'start', b: 900, z: 14, c: c }) + T(338 - w + 43, y + 44, b, { a: 'start', z: 11.5 });
      }
      return fig(262, step(0, 'purple', '憲法自己寫好', '人身自由的基本保障') + step(1, 'coral', '一定要用法律', '剝奪生命、限制人身自由') + step(2, 'amber', '法律，或法律明確授權的命令', '限制其他的自由和權利') + step(3, 'blue', '命令就可以', '執行法律的細節、技術，影響不大的小事') + arrow(24, 176, 24, 44, 'no') + T(36, 26, '越重要', { b: 900, z: 14, c: 'no' }));
    },
    /* 申論題：要點上面沒有東西撐著 */
    essay3: function () {
      function ghost(x, t) { return '<rect x="' + (x - 42) + '" y="6" width="84" height="32" rx="9" stroke-width="2.200" stroke-dasharray="6 5" style="fill:var(--card);stroke:var(--no)"/>' + T(x, 27, t, { b: 800, z: 13.5, c: 'sub' }) + '<path d="M' + (x + 34) + ' 1l12 12M' + (x + 46) + ' 1l-12 12" stroke-width="3.600" stroke-linecap="round" style="stroke:var(--no)"/>'; }
      return fig(182,
        ghost(118, '法律') + ghost(222, '自治條例') + '<path d="M118 42V58M222 42V58" stroke-width="2.400" stroke-dasharray="4 5" stroke-linecap="round" style="stroke:var(--no)"/>' + office(44, 100, .92, '環保局') + T(44, 146, 'A 縣環保局', { b: 1 }) + T(44, 163, '自己訂的', { z: 11.5, c: 'sub' }) +
        ink(P('M126 64H214V136H126Z', '#fffdf4', sw(2.6)) + P('M138 106H202M138 116H202M138 126H184', '', 'stroke="#8d86a6" ' + sw(2.4))) + '<text x="170" y="82" text-anchor="middle" font-size="14" font-weight="900" fill="' + INK + '">作業要點</text><text x="170" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#c62f1c">晾衣服罰 3,000</text>' + arrow(82, 100, 120, 100, 'blue') + arrow(220, 100, 264, 100, 'no') + T(241, 90, '罰錢', { b: 800, z: 12, c: 'no' }) +
        pawn(296, 112, 'coral', '甲') + ink(P('M262 66H332', '', sw(2.4)) + P('M272 66L268 72 273 76V84H287V76L292 72 288 66C284 70 276 70 272 66Z', '#8fd0ff', sw(2.2)) + P('M304 66H322L324 84H315L313 74 311 84H302Z', '#ff9f8c', sw(2.2))) + T(296, 152, '在自家陽台', { b: 1 }) + T(296, 169, '晾衣服', { b: 1 }) + T(170, 160, '上面沒有東西撐著', { b: 800, z: 13.5, c: 'purple' }));
    },

    /* ──────── 第 4 章：封面和六格漫畫 ──────── */
    cover4: function () {
      return scene(214, R(0, 0, 360, 214, '#2b3a82') + P('M34 30v7M30.500 33.500h7M92 58v7M88.500 61.500h7M22 74v5M19.500 76.500h5M128 24v6M125 27h6', '', 'stroke="#ffe9a8" stroke-width="2.400" stroke-linecap="round"') +
        ink(P('M186 -10L170 34 190 66 168 110 188 150 172 190 180 230H372V-10Z', '#ffb52e')) + '<defs><clipPath id="cv4"><path d="M186 -10L170 34 190 66 168 110 188 150 172 190 180 230H372V-10Z"/></clipPath></defs><g clip-path="url(#cv4)">' + K.rays(180, 92, 330, 18, '#ffd43b', .95) + '</g>' +
        ink(R(-10, 186, 380, 60, '#8a5a3c')) + K.fw(318, 44, 26, '#ff5a4d', 12) + K.fw(262, 30, 16, '#fff', 10) + put(K.kid('an', { f: 'wow' }), 58, 116, 1.04) + K.guitar(96, 162, .78, 24) + put(K.kid('shop', { f: 'greedy', m: 1 }) + K.hat('#e8507a'), 304, 118, 1.02) +
        K.sheet(246, 160, .62, -7, '契約書', [['48,000 元', 27, '#e5392d']], 140, 104, 1) + K.clock(178, 84, 1.02, 11, 59) + mark(120, 40, '?'));
    },
    /* 樂器行 */
    c4a: function () {
      return scene(200, R(0, 0, 360, 200, '#7fd6c2') + K.tone(0, 0, 360, 200, '#00705a', .14) + ink(R(14, 14, 92, 66, '#17235a', 'rx="5"')) + C(84, 32, 9, '#ffe9a8') + P('M30 28v6M27 31h6M52 24v5M49.500 26.500h5', '', 'stroke="#ffe9a8" stroke-width="2.200" stroke-linecap="round"') +
        P('M18 78V58H32V50H46V62H60V44H74V56H88V66H102V78Z', '#3b4aa0') + P('M36 56v4M52 68v4M66 52v4M66 62v4M80 64v4M94 72v3', '', 'stroke="#ffe45c" stroke-width="3" stroke-linecap="round"') + ink(R(14, 14, 92, 66, 'none', 'rx="5" stroke="#fff" ' + sw(3.4)) + P('M60 14V80', '', 'stroke="#fff" ' + sw(3))) +
        K.clock(318, 44, .62, 11, 50) + ink(R(136, 10, 118, 30, '#e5392d', 'rx="7"')) + '<text x="195" y="32" text-anchor="middle" font-size="17.500" font-weight="900" fill="#fff">包你紅樂器行</text>' +
        P('M196 52H284', '', 'stroke="' + INK + '" stroke-width="5" stroke-linecap="round"') + K.guitar(222, 120, .6, 0, '#3f86f4') + K.guitar(262, 120, .6, 0, '#ffc933') + ink(R(-10, 168, 380, 60, '#c98a4b')) +
        ink(R(292, 104, 60, 66, '#3a3347', 'rx="6"') + C(322, 142, 18, '#6b6580') + C(322, 142, 6, '#3a3347') + R(300, 111, 44, 8, '#cfcadd', sw(2))) +
        put(K.kid('an', { f: 'wow' }), 88, 106, 1.08) + K.guitar(138, 156, .82, 22) + K.limb('M112 158C126 168 136 166 144 158', 12, '#3f86f4') + ink(C(148, 154, 9, '#ffdcb8')) + P('M38 96l-12-3M42 118l-12 4M180 100l11-6M182 122l12 2', '', 'stroke="#ff8b2b" stroke-width="4.500" stroke-linecap="round"'));
    },
    /* 簽契約 */
    c4b: function () {
      return scene(206, R(0, 0, 360, 206, '#ffc933') + K.rays(184, 116, 330, 16, '#ff9f2e', .55) + fade(360, 206, '#ffc933') + put(K.kid('shop', { f: 'greedy' }), 58, 96, 1.04) + put(K.kid('an', { f: 'wow', m: 1 }), 308, 96, 1.04) +
        ink(R(-10, 164, 380, 60, '#b9783c')) + K.sheet(180, 128, 1, -2, '契約書', [['電吉他一把', 17], ['48,000 元', 25, '#e5392d']], 168, 124, 1) + K.limb('M84 150C88 168 94 176 102 178', 12, '#2f9e8f') + ink(C(106, 178, 9, '#ffdcb8')) +
        K.limb('M288 150C286 162 282 168 274 170', 12, '#3f86f4') + ink(P('M250 178L272 156 279 163 256 183Z', '#1a55d6', sw(2.6)) + C(271, 167, 9, '#ffdcb8')) + K.idcard(160, 36, -5, .8) + boom('18 歲', 232, 44, 27, '#fff', 4, 6) + P('M116 34H100M118 48l-13 6M120 20l-12-8', '', 'stroke="#e5392d" stroke-width="4" stroke-linecap="round"'));
    },
    /* 媽媽打電話來 */
    c4c: function () {
      return scene(216, R(0, 0, 360, 216, '#ff8fa8') + K.speed(126, 116, 380, 44, '#ffd3dc', 124, 100) + fade(360, 216, '#ff8fa8') + K.clock(40, 152, .56, 11, 55) +
        put(ink(C(-52, -40, 10, '#fff', sw(2.6)) + C(-68, -56, 7.5, '#fff', sw(2.4)) + C(-80, -70, 5, '#fff', sw(2.2))), 128, 112, 1.08) + put(K.kid('mom', { f: 'angry' }), 128, 112, 1.18) +
        K.limb('M160 178C186 178 184 152 168 134', 14, '#e8507a') + ink(P('M154 100C160 96 168 98 171 104L180 138C181 144 176 149 170 149L162 148Z', '#3a3347') + C(170, 128, 10, '#ffdcb8')) +
        boom('不答應！', 262, 66, 42, '#ffe45c', -7, 9) + P('M206 104q9 8 7 19M222 96q13 13 10 32M238 90q17 18 13 44', '', 'stroke="#e5392d" stroke-width="5" stroke-linecap="round"') +
        put(K.kid('shop', { f: 'shock', m: 1 }), 312, 142, .68) + ink(P('M272 124C268 118 260 120 259 127L258 148C259 155 268 156 271 150Z', '#fff', sw(2.6))));
    },
    c4d: function () {
      return half(152, R(0, 0, 180, 152, '#1f2f7a') + K.fw(40, 34, 27, '#ff8fa8', 12) + K.fw(142, 40, 32, '#ffd43b', 14) + K.fw(94, 20, 15, '#9fe8cb', 10) + fade(180, 152, '#1f2f7a', 50) + P('M0 140V104H18V92H38V110H58V84H76V152H0ZM118 152V98H136V84H154V104H180V152Z', '#3b4aa0') +
        P('M26 102v5M46 118v5M66 96v5M66 110v5M128 108v5M144 96v5M144 112v5M164 114v5', '', 'stroke="#ffe45c" stroke-width="3.400" stroke-linecap="round"') + put(K.kid('zhe', { f: 'grin', arm: 'up' }), 88, 100, .82) + boom('3、2、1', 92, 48, 33, '#ffe45c', -4, 7));
    },
    c4e: function () {
      var i, c = ['#ff5a4d', '#ffe45c', '#3f86f4', '#fff', '#36a269'], d = '';
      for (i = 0; i < 16; i++) d += '<rect x="' + (6 + i * 47 % 170) + '" y="' + (6 + i * 29 % 84) + '" width="8" height="5" rx="1" fill="' + c[i % 5] + '" stroke="' + INK + '" stroke-width="1.600" transform="rotate(' + i * 37 + ' ' + (10 + i * 47 % 170) + ' ' + (8 + i * 29 % 84) + ')"/>';
      return half(152, R(0, 0, 180, 152, '#ffb3d1') + K.rays(66, 96, 200, 12, '#ff8fba', .5) + fade(180, 152, '#ffb3d1') + d + put(K.kid('shop', { f: 'greedy' }) + K.hat('#ffd43b'), 58, 100, .84) + K.sheet(132, 102, .6, 6, '契約書', [['48,000 元', 25, '#e5392d']], 128, 100, 1) + boom('有效！', 126, 50, 31, '#fff', 5, 7));
    },
    /* 半夜的時鐘：左半邊舊法、右半邊新法 */
    c4f: function () {
      return scene(222, R(0, 0, 360, 222, '#b79bff') + K.speed(180, 122, 380, 46, '#dccfff', 150, 108) + fade(360, 222, '#b79bff') +
        ink(P('M180 46A76 76 0 0 0 180 198Z', '#39508f', sw(4)) + P('M180 46A76 76 0 0 1 180 198Z', '#ffe45c', sw(4))) + P('M180 48V196', '', 'stroke="#fff" stroke-width="4"') + P('M180 53V63M180 181V191M111 122H121M239 122H249', '', 'stroke="' + INK + '" stroke-width="4.500" stroke-linecap="round"') +
        '<g font-weight="900" text-anchor="middle"><text x="147" y="154" font-size="22" fill="#fff">舊法</text><text x="149" y="174" font-size="15" fill="#fff">20 歲</text><text x="214" y="154" font-size="22" fill="' + INK + '">新法</text><text x="212" y="174" font-size="15" fill="' + INK + '">18 歲</text></g>' +
        ink('<path d="M180 126V84" transform="rotate(-5 180 122)" stroke-width="8" stroke="' + INK + '"/>' + '<path d="M180 126V64" transform="rotate(-60 180 122)" stroke-width="5" stroke="#e5392d"/>' + C(180, 122, 6, '#e5392d', sw(2.4))) + K.sheet(118, 86, .46, -14, '契約書', [['48,000 元', 27, '#e5392d']], 140, 104, 1) +
        put(K.kid('qing', { f: 'calm', arm: 'point' }), 42, 134, .9) + put(K.xieG({ f: 'stern', p: 'lens' }), 308, 142, .8) + boom('差 10 分鐘', 180, 35, 30, '#ffe45c', -2, 8));
    },

    /* ──────── 第 4 章：圖解 ──────── */
    /* 上半是舊法、下半是新法，中間是半夜 12 點 */
    relation4: function () {
      function band(y, h, c) { return '<rect x="2" y="' + y + '" width="336" height="' + h + '" rx="12" stroke-width="2.400" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/>'; }
      function name(x, y, a, b) { return T(x, y, a, { b: 800, z: 13.5 }) + (b ? T(x, y + 15, b, { z: 11.5 }) : ''); }
      return fig(400, band(4, 238, 'coral') + band(274, 122, 'teal') + T(16, 25, '舊法：滿 20 歲才成年', { a: 'start', b: 900, z: 14, c: 'coral' }) + T(16, 296, '新法：滿 18 歲就成年', { a: 'start', b: 900, z: 14, c: 'teal' }) +
        arrow(80, 66, 256, 66, 'coral') + tagbox(168, 66, 118, 42, '① 簽了契約', '晚上 11 點 50 分', 'purple') + arrow(80, 176, 258, 98, 'no') + tagbox(166, 142, 124, 42, '② 我們不答應', '晚上 11 點 55 分', 'coral') +
        face('an', 46, 66) + name(46, 109, '小安', '18 歲，未成年') + face('mom', 46, 168) + name(46, 211, '媽媽', '爸爸也不答應') + face('shop', 294, 66) + name(294, 109, '店家', '看過證件了') +
        '<rect x="196" y="186" width="132" height="44" rx="10" stroke-width="2.400" style="fill:var(--card);stroke:var(--no)"/>' + T(262, 205, '契約到這裡結束', { b: 900, z: 14, c: 'no' }) + T(262, 222, '民法第 79 條', { z: 11.5 }) + arrow(284, 142, 284, 182, 'no') +
        K.clock(46, 258, .4, 12, 0) + '<path d="M74 258H332" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round" style="stroke:var(--sub)"/>' + '<rect x="100" y="246" width="196" height="24" rx="12" style="fill:var(--card)"/>' + T(198, 263, '半夜 12 點，新法開始施行', { b: 800, z: 13.5 }) +
        arrow(258, 338, 82, 338, 'no', 1) + tagbox(170, 338, 132, 42, '③ 新法了，付錢！', '1 月 1 日零點以後', 'teal') + face('an', 46, 334, 48) + face('shop', 294, 334, 48) + T(46, 376, '小安', { b: 800, z: 13.5 }) + T(294, 376, '店家', { b: 800, z: 13.5 }) + T(170, 382, '契約已經結束了，新法管不到', { b: 800, z: 13, c: 'no' }));
    },
    /* 法律的一生：六站 */
    life: function () {
      function eyes(y, k) { return C(-7, y, 2.2 * k, INK, NO) + C(8, y, 2.2 * k, INK, NO); }
      function book(x, y, s, more, c, mouth) {
        return put(ink(P('M-22 -26H18C23 -26 25 -24 25 -19V26H-17C-22 26 -25 24 -25 19V-22C-25 -25 -24 -26 -22 -26Z', c || '#ff6f5e') + P('M-25 19C-25 15 -22 13 -17 13H25V26H-17C-22 26 -25 24 -25 19Z', '#fffdf4', sw(2.4)) + P('M-12 26v8M12 26v8', '', sw(3.4) + ' style="stroke:var(--wire)"'), 2.8) + eyes(-8, 1) + E(-13, -1, 3.6, 2.2, '#ffb3a6', NO) + E(14, -1, 3.6, 2.2, '#ffb3a6', NO) + (mouth === 0 ? '' : '<path d="' + (mouth || 'M-4 -1Q0.500 4 5 -1') + '" fill="none" stroke="' + INK + '" stroke-width="2.400" stroke-linecap="round"/>') + (more || ''), x, y, s);
      }
      function st(x, y, no, t, d, c) { return '<circle cx="' + (x - 40) + '" cy="' + (y - 40) + '" r="12" style="fill:var(--' + c + '-f)"/><text x="' + (x - 40) + '" y="' + (y - 35) + '" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">' + no + '</text>' + T(x, y + 56, t, { b: 900, z: 16, c: c }) + T(x, y + 74, d[0], { z: 12 }) + T(x, y + 90, d[1], { b: 800, z: 12.5 }); }
      return fig(332,
        arrow(100, 60, 122, 60, 'sub') + arrow(214, 60, 236, 60, 'sub') + '<path d="M326 78C338 100 338 160 330 196" fill="none" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6" style="stroke:var(--sub)"/>' + arrow(331, 192, 326, 212, 'sub') + arrow(240, 230, 218, 230, 'sub') + arrow(134, 230, 112, 230, 'sub') +
        put(ink(P('M0 -30C17 -30 27 -8 27 8 27 23 15 32 0 32S-27 23 -27 8C-27 -8 -17 -30 0 -30Z', '#fffdf4') + P('M-26 4L-17 -4 -9 5 0 -5 9 5 17 -4 26 4', '', sw(2.4)), 2.8) + '<text x="0" y="25" text-anchor="middle" font-size="17" font-weight="900" fill="#e5392d">§</text>' + eyes(-12, .9), 56, 58) + st(56, 58, 1, '提案', ['有人想要一部法律', '還是一顆蛋'], 'amber') +
        book(170, 62, .8, ink(C(.500, 2, 6.5, '#8fd0ff', sw(2.2)) + C(.500, 2, 2.4, '#fff', sw(1.6)) + P('M0 -26C-2 -36 8 -38 9 -32', '', sw(2.6) + ' style="stroke:var(--wire)"')), '', 0) + st(170, 58, 2, '三讀通過', ['立法院表決通過', '生下來了'], 'blue') +
        book(284, 60, .92, ink(P('M-15 4H16V22H-15Z', '#ffe45c', sw(2.4)) + P('M-9 10H10M-9 16H5', '', sw(2)))) + st(284, 58, 3, '公布', ['總統告訴全國', '報戶口'], 'purple') +
        book(284, 228, 1, ink(P('M-4 6H5L8 22 .500 28 -7 22Z', '#3f86f4', sw(2.2)) + P('M24 10H46V28H24Z', '#b9783c', sw(2.4)) + P('M30 10V5H40V10', '', sw(2.4) + ' style="stroke:var(--wire)"') + P('M24 18H46', '', sw(2)))) + st(284, 228, 4, '施行', ['開始有效力', '開始上班'], 'teal') +
        book(170, 228, 1, ink(P('M-26 -28L.500 -40 28 -28 .500 -17Z', '#4b4260', sw(2.4) + ' style="stroke:var(--wire)"') + P('M22 -30V-14', '', 'stroke="#ffc933" ' + sw(3)) + C(22, -12, 3, '#ffc933', sw(1.8)))) + st(170, 228, 5, '修正', ['改幾條、加幾條', '進修'], 'coral') +
        book(56, 228, 1, ink(P('M-13 -1C-15 12 -9 24 .500 26 10 24 16 12 14 -1 9 4 5 1 .500 1 -4 1 -8 4 -13 -1Z', '#fff', sw(2.2)) + P('M31 34V2C31 -6 42 -6 42 2', '', sw(4.4) + ' style="stroke:var(--wire)"')), '#c9877c', 'M-4 5h9') + st(56, 228, 6, '廢止、到期', ['不再有效力', '退休'], 'amber'));
    },
    /* 第三天生效：和「第一天不算」放在一起比 */
    third: function () {
      function day(x, y, c, d, t, n, on) {
        return '<rect x="' + x + '" y="' + y + '" width="100" height="92" rx="11" stroke-width="' + (on ? 3.4 : 2.2) + '" style="fill:var(' + (on ? '--' + c + '-b' : '--card') + ');stroke:var(--' + c + ')"/><path d="M' + x + ' ' + (y + 22) + 'v-11a11 11 0 0 1 11-11h78a11 11 0 0 1 11 11v11Z" style="fill:var(--' + c + '-f)"/><text x="' + (x + 50) + '" y="' + (y + 16.5) + '" text-anchor="middle" font-size="13.500" font-weight="900" fill="#fff">' + d + '</text>' +
          T(x + 50, y + 55, n, { b: 900, z: n.length > 2 ? 19 : 25, c: n === '不算' ? 'sub' : c }) + T(x + 50, y + 80, t, { b: 800, z: 13 });
      }
      return fig(286, T(4, 17, '法律「自公布日施行」', { a: 'start', b: 900, z: 15.5, c: 'blue' }) + T(336, 17, '當天就算第 1 天', { a: 'end', b: 800, z: 13 }) + day(4, 28, 'blue', '5 月 1 日', '公布', '第 1 天') + day(120, 28, 'blue', '5 月 2 日', '還沒生效', '第 2 天') + day(236, 28, 'blue', '5 月 3 日', '開始有效力', '第 3 天', 1) + arrow(104, 74, 119, 74, 'blue') + arrow(220, 74, 235, 74, 'blue') +
        T(4, 161, '網購 7 天反悔', { a: 'start', b: 900, z: 15.5, c: 'amber' }) + T(336, 161, '當天不算', { a: 'end', b: 800, z: 13 }) + day(4, 172, 'amber', '5 月 1 日', '收到包裹', '不算') + day(120, 172, 'amber', '5 月 2 日', '開始算', '第 1 天', 1) + day(236, 172, 'amber', '5 月 3 日', '數到第 7 天', '第 2 天') + arrow(104, 218, 119, 218, 'amber') + arrow(220, 218, 235, 218, 'amber'));
    },
    /* 條號：插隊的拿「之 1」，走掉的留空位 */
    seats: function () {
      function chair(x, y) { return ink(P('M' + (x - 24) + ' ' + (y - 34) + 'H' + (x + 24) + 'V' + (y + 14) + 'H' + (x - 24) + 'Z', '#ffc48a', sw(2.6)) + P('M' + (x - 28) + ' ' + (y + 14) + 'H' + (x + 28) + 'V' + (y + 24) + 'H' + (x - 28) + 'Z', '#d99e5f', sw(2.6)) + P('M' + (x - 22) + ' ' + (y + 24) + 'V' + (y + 36) + 'M' + (x + 22) + ' ' + (y + 24) + 'V' + (y + 36), '', sw(4) + ' style="stroke:var(--wire)"')); }
      function guy(x, y, c, f) { return ink(P('M' + (x - 16) + ' ' + (y - 24) + 'H' + (x + 10) + 'L' + (x + 17) + ' ' + (y - 17) + 'V' + (y + 17) + 'H' + (x - 16) + 'Z', c, sw(2.6)) + P('M' + (x + 10) + ' ' + (y - 24) + 'V' + (y - 17) + 'H' + (x + 17), '#fff', sw(2))) + C(x - 6, y - 5, 2.1, INK) + C(x + 7, y - 5, 2.1, INK) + '<path d="' + (f ? 'M' + (x - 4) + ' ' + (y + 5) + 'Q' + (x + .5) + ' ' + (y + 11) + ' ' + (x + 5) + ' ' + (y + 5) : 'M' + (x - 3) + ' ' + (y + 6) + 'h7') + '" fill="none" stroke="' + INK + '" stroke-width="2.200" stroke-linecap="round"/>'; }
      function plate(x, y, t, c, w) { w = w || 58; return '<rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="24" rx="7" stroke-width="2" style="fill:var(--card);stroke:var(--' + c + ')"/>' + T(x, y + 17, t, { b: 900, z: 13, c: c }); }
      return fig(290, T(4, 16, '多一條：插隊的拿「之 1」', { a: 'start', b: 900, z: 15, c: 'teal' }) + '<path d="M2 118H338" stroke-width="3" stroke-linecap="round" style="stroke:var(--wire)"/>' +
        chair(42, 80) + guy(42, 74, '#fff') + plate(42, 122, '805', 'sub') + chair(127, 80) + guy(127, 74, '#9fe8cb', 1) + plate(127, 122, '805 之 1', 'teal', 78) + chair(212, 80) + guy(212, 74, '#fff') + plate(212, 122, '806', 'sub') + chair(297, 80) + guy(297, 74, '#fff') + plate(297, 122, '807', 'sub') +
        put(boom('新來的', 0, 0, 16, '#ffe45c', -6, 4.5), 140, 40) + T(4, 172, '少一條：人走了，號碼留著', { a: 'start', b: 900, z: 15, c: 'coral' }) + '<path d="M2 258H338" stroke-width="3" stroke-linecap="round" style="stroke:var(--wire)"/>' +
        chair(60, 220) + guy(60, 214, '#fff') + plate(60, 262, '980', 'sub') + chair(170, 220) + put(ink(P('M-22 -12H22V12H-22Z', '#fff', sw(2.4)) + P('M-14 -12L0 -24 14 -12', '', sw(2))) + '<text x="0" y="5.500" text-anchor="middle" font-size="14" font-weight="900" fill="#c62f1c">刪除</text>', 170, 210, 1, -5) + plate(170, 262, '981', 'coral') + chair(280, 220) + guy(280, 214, '#fff') + plate(280, 262, '982', 'sub'));
    },
    /* 三讀 */
    reading: function () {
      function row(i, c, t, d, w) {
        var y = 4 + i * 62;
        return '<rect x="4" y="' + y + '" width="' + (w || 332) + '" height="46" rx="11" stroke-width="2.400" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/><circle cx="28" cy="' + (y + 23) + '" r="14" style="fill:var(--' + c + '-f)"/><text x="28" y="' + (y + 28.5) + '" text-anchor="middle" font-size="15.500" font-weight="900" fill="#fff">' + (i + 1) + '</text>' + T(52, y + 29, t, { a: 'start', b: 900, z: 17, c: c }) + T(t.length > 2 ? 108 : 98, y + 28, d, { a: 'start', z: 13 });
      }
      function dn(i) { return arrow(28, 50 + i * 62, 28, 65 + i * 62, 'sub'); }
      return fig(324, row(0, 'amber', '提案', '政府機關或立法委員提出草案') + row(1, 'blue', '一讀', '唸出標題，交給委員會審查') + row(2, 'blue', '二讀', '回到院會，逐條討論') + row(3, 'blue', '三讀', '通常只改文字，整部表決') + row(4, 'purple', '公布', '總統 10 天內', 192) + dn(0) + dn(1) + dn(2) + dn(3) +
        '<rect x="210" y="252" width="126" height="68" rx="11" stroke-width="2.200" stroke-dasharray="6 5" style="fill:var(--card);stroke:var(--no)"/>' + T(273, 272, '或是走覆議', { b: 900, z: 13.5, c: 'no' }) + T(273, 290, '行政院覺得做不到', { z: 11.5 }) + T(273, 307, '請立法院再投一次', { z: 11.5 }) + arrow(300, 237, 300, 251, 'no', 1));
    },
    /* 申論題：時間線 */
    essay4: function () {
      function dot(x, c) { return '<circle cx="' + x + '" cy="104" r="8" stroke-width="3" style="fill:var(--card);stroke:var(--' + c + ')"/>'; }
      return fig(196, '<rect x="2" y="2" width="146" height="192" rx="12" style="fill:var(--coral-b)"/><rect x="152" y="2" width="186" height="192" rx="12" style="fill:var(--teal-b)"/>' + T(75, 21, '舊法：20 歲成年', { b: 900, z: 13.5, c: 'coral' }) + T(245, 21, '新法：18 歲成年', { b: 900, z: 13.5, c: 'teal' }) +
        '<path d="M14 104H322" stroke-width="4" stroke-linecap="round" style="stroke:var(--wire)"/><path d="M150 30V192" stroke-width="2.400" stroke-dasharray="6 5" style="stroke:var(--sub)"/>' + arrow(300, 104, 330, 104, 'wire') + dot(75, 'coral') + dot(150, 'purple') + dot(252, 'teal') +
        pawn(52, 66, 'purple', '甲') + pawn(98, 66, 'amber', '乙') + T(75, 132, '12 月 31 日', { b: 900, z: 13.5 }) + T(75, 150, '甲 18 歲，簽約', { z: 12.5 }) + T(75, 170, '父母是法定代理人', { b: 800, z: 12, c: 'coral' }) +
        pawn(238, 66, 'coral', '父') + pawn(270, 66, 'coral', '母') + T(252, 132, '1 月 3 日', { b: 900, z: 13.5 }) + T(252, 150, '父母說不承認', { z: 12.5 }) + T(252, 170, '甲已經成年了', { b: 800, z: 12, c: 'teal' }) + T(172, 94, '1 月 1 日', { a: 'start', b: 800, z: 11.5 }).replace('x="172"', 'x="160"'));
    },

    /* ──────── 第 5 章：封面和六格漫畫 ──────── */
    cover5: function () {
      return scene(214, R(0, 0, 360, 214, '#ff9fb8') + K.rays(180, 118, 330, 18, '#ffc9d6', .9) + ink(R(-10, 186, 380, 60, '#b26a35')) + K.env(62, 80, .92, -9, '#3f86f4', '監理站', '罰單') + K.env(300, 56, 1.02, 9, '#ff6f5e', '警察局', '通知書') + K.env(64, 152, .92, 6, '#2f9e8f', '豆花店', '求償信') +
        put(K.kid('shop', { f: 'angry' }) + K.sling(), 304, 138, .8) + put(K.kid('an', { f: 'shock' }), 184, 106, 1.14) + ink(P('M158 70C152 78 156 90 162 88 166 86 164 78 168 72ZM204 68C210 80 208 96 202 94 197 92 200 80 196 72Z', '#fffaf0', sw(2.6))) + K.bowl(184, 58, 1.5, 180) + mark(246, 124, '?'));
    },
    /* 紅燈前 */
    c5a: function () {
      return scene(206, R(0, 0, 360, 206, '#a9e4ff') + ink(P('M-10 104H46V70H92V104H132V52H176V104H214V78H262V104H372V160H-10Z', '#d5e9f5', sw(2.4))) + P('M58 80h10M76 80h8M58 92h10M144 64h10M160 64h8M144 78h10M160 78h8M144 92h10M226 90h10M242 90h10', '', 'stroke="#8fb7cc" ' + sw(4)) + ink(R(-10, 146, 380, 80, '#6b6580')) +
        P('M206 152h17l8 54h-23ZM238 152h17l14 54h-23ZM270 152h17l20 54h-23ZM302 152h17l26 54h-23Z', '#fff') + ink(P('M196 152h7l2 54h-9Z', '#fff', sw(1.6))) + P('M338 148V28H290', '', 'stroke="' + INK + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"') + K.lamp(262, 28, .92, 'r') +
        K.notice(296, 96, .6, 4, [['限量 30 碗', 26, '#e5392d']], 150, 84, '豆花') + put(K.kid('an', { f: 'wow', hat: '#ffd43b' }), 82, 78, .84) + K.limb('M102 124C114 130 124 122 130 110', 12, '#3f86f4') + K.scooter(96, 150, 1, '#3f86f4') + ink(C(132, 105, 7.5, '#ffdcb8')) +
        ink(C(132, 62, 4, '#fff', sw(2.2)) + C(143, 50, 6, '#fff', sw(2.4)) + P('M150 38C140 34 140 18 152 16 154 4 172 2 178 10 190 6 200 16 194 26 198 36 188 44 178 40 172 46 156 46 150 38Z', '#fff', sw(2.6))).replace('<g ', '<g transform="translate(-6 0)" ') + K.bowl(164, 24, .62));
    },
    c5b: function () {
      return scene(216, R(0, 0, 360, 216, '#ffd43b') + K.speed(180, 104, 380, 44, '#fff3a8', 140, 92) + fade(360, 216, '#ffd43b') + ink(R(-10, 184, 380, 60, '#6b6580')) + K.burst(176, 146, 42, 24, 11, '#fff', 6) +
        put(K.cart(0, 0, 1), 284, 156, .9, 9) + put(K.kid('shop', { f: 'shock', m: 1 }), 328, 78, .78, 10) + K.limb('M308 122C296 124 288 112 284 100', 11, '#2f9e8f') + ink(C(283, 94, 8, '#ffdcb8')) +
        put(K.kid('an', { f: 'shock', hat: '#ffd43b' }), 58, 88, .82, -8) + K.scooter(80, 156, .96, '#3f86f4', -13) + K.limb('M80 132C94 136 102 126 106 112', 11, '#3f86f4') + ink(C(107, 106, 7.5, '#ffdcb8')) +
        K.bowl(112, 36, .95, -28) + K.bowl(166, 22, .8, 14) + K.bowl(236, 34, .95, 38) + ink(P('M132 50c6-6 14-2 12 5s-13 5-12-5ZM196 40c5-6 12-2 11 4s-12 5-11-4ZM214 58c4-5 10-2 9 3s-10 4-9-3Z', '#fffaf0', sw(2.2))) + boom('砰！', 174, 96, 44, '#ff5a4d', -6, 9));
    },
    /* 三封信 */
    c5c: function () {
      return scene(214, R(0, 0, 360, 214, '#b79bff') + K.speed(228, 104, 380, 40, '#d8caff', 170, 104) + fade(360, 214, '#b79bff') + ink(P('M8 200V122H26V200', '#8a7bb5', sw(2.6)) + P('M-14 84C-14 66 0 58 17 58S48 66 48 84V124H-14Z', '#e5392d') + P('M-4 92H38V100H-4Z', '#3a3347', sw(2.2))) + '<text x="17" y="118" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">信箱</text>' +
        put(K.kid('an', { f: 'shock', arm: 'think' }), 100, 122, .98) + K.env(196, 58, 1, -9, '#3f86f4', '監理站', '罰單') + K.env(302, 66, 1, 7, '#ff6f5e', '警察局', '通知書') + K.env(250, 146, 1.16, -3, '#2f9e8f', '豆花店', '求償信') + mark(82, 42, '?'));
    },
    c5d: function () {
      return half(152, R(0, 0, 180, 152, '#9fe8cb') + K.rays(60, 96, 200, 12, '#6fd6a8', .6) + fade(180, 152, '#9fe8cb') + put(K.kid('zhe', { f: 'grin' }), 54, 88, .94) + K.limb('M78 140C92 142 100 134 106 128', 12, '#ff8b2b') + K.sheet(136, 104, .56, 7, '罰單', [['1,800 元', 28, '#2456c4']], 126, 92) + ink(C(108, 124, 8, '#ffdcb8')) + boom('沒事啦！', 116, 42, 29, '#ffe45c', 5, 7));
    },
    c5e: function () {
      return half(152, R(0, 0, 180, 152, '#ffb0a3') + K.rays(66, 96, 200, 12, '#ff8f80', .6) + fade(180, 152, '#ffb0a3') + put(K.cart(0, 0, 1), 136, 112, .56, 12) + put(K.kid('shop', { f: 'angry' }) + K.sling(), 50, 90, .94) + boom('誰賠？', 128, 42, 33, '#fff', -5, 7));
    },
    c5f: function () {
      function gate(x, c, t) {
        return ink(P('M' + (x - 31) + ' 182V88A31 31 0 0 1 ' + (x + 31) + ' 88V182Z', c) + P('M' + (x - 22) + ' 182V92A22 22 0 0 1 ' + (x + 22) + ' 92V182Z', '#fffdf4', sw(2.4)) + C(x + 14, 146, 4, '#ffc933', sw(2))) + '<text x="' + x + '" y="122" text-anchor="middle" font-size="19" font-weight="900" fill="' + c + '">' + t + '</text>';
      }
      return scene(222, R(0, 0, 360, 222, '#ffe08a') + K.rays(180, 120, 330, 16, '#ffd052', .8) + ink(R(-10, 180, 380, 60, '#c98a4b')) + gate(110, '#1f8f80', '民事') + gate(175, '#e0523f', '刑事') + gate(240, '#2f6fe0', '行政') +
        put(K.kid('qing', { f: 'calm', arm: 'point' }), 36, 132, .9) + put(K.xieG({ f: 'stern', p: 'lens' }), 306, 142, .78) + boom('三封信，三扇門', 180, 38, 30, '#fff', -2, 8));
    },

    /* ──────── 第 5 章：圖解 ──────── */
    /* 小安、店家、檢察官和法院、監理站：三條線 */
    relation5: function () {
      function name(x, y, a, b) { return T(x, y, a, { b: 800, z: 13.5 }) + (b ? T(x, y + 15, b, { z: 11.5 }) : ''); }
      return fig(408, court(170, 40, 1.05) + name(170, 86, '檢察官、法院', '代表國家') +
        arrow(276, 168, 218, 58, 'coral', 1) + tagbox(272, 118, 106, 42, '去警察局提告', '要有人告才辦', 'coral') + arrow(122, 58, 64, 168, 'coral') + tagbox(70, 118, 132, 42, '② 過失傷害罪', '刑事・刑法第 284 條', 'coral') +
        arrow(88, 190, 250, 190, 'sub') + '<rect x="102" y="162" width="134" height="22" rx="8" style="fill:var(--card)"/>' + T(169, 178, '闖紅燈，撞到人', { b: 800, z: 12.5 }) + arrow(250, 226, 90, 226, 'teal') + tagbox(170, 250, 142, 42, '① 賠我醫藥費、修車費', '民事・民法第 184 條', 'teal') +
        face('an', 52, 206, 62) + name(52, 254, '小安', '騎機車') + face('shop', 288, 206, 62) + name(288, 254, '店家', '手骨折、車壞了') +
        office(214, 356, 1.02, '監理站') + name(214, 402, '監理站') + arrow(172, 352, 70, 278, 'blue') + tagbox(80, 324, 146, 42, '③ 闖紅燈的罰單', '行政・罰鍰', 'blue').replace(/<rect /, '<rect ') +
        '<rect x="262" y="296" width="76" height="86" rx="10" stroke-width="2" stroke-dasharray="5 5" style="fill:var(--card);stroke:var(--purple)"/>' + T(300, 317, '三條線', { b: 900, z: 13.5, c: 'purple' }) + T(300, 336, '各走各的', { z: 12 }) + T(300, 354, '一條結束', { z: 12 }) + T(300, 372, '兩條還在', { z: 12 }));
    },
    /* 三扇門：民事、刑事、行政 */
    three: function () {
      function col(x, c, a) { return T(x, 200, a[0], { b: 900, z: 13.5, c: c }) + T(x, 219, a[1], { z: 12 }) + '<rect x="' + (x - 52) + '" y="230" width="104" height="44" rx="9" stroke-width="2" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/>' + T(x, 248, a[2], { b: 800, z: 12.5 }) + T(x, 265, a[3], { z: 11.5 }); }
      return fig(280, '<path d="M4 176H336" stroke-width="3" stroke-linecap="round" style="stroke:var(--wire)"/>' + door(58, 56, 'teal', 1, '民事') + door(170, 56, 'coral', 2, '刑事') + door(282, 56, 'blue', 3, '行政') +
        col(58, 'teal', ['受害的人找你', '把損失補起來', '賠錢', '錢給受害的人']) + col(170, 'coral', ['國家找你', '處罰犯罪', '坐牢、罰金', '錢給國庫']) + col(282, 'blue', ['行政機關找你', '處罰違規', '罰鍰、記點', '錢給政府']));
    },
    /* 公法、社會法、私法：看誰對誰 */
    family: function () {
      function row(y, c, t, d, l1, l2) { return '<rect x="2" y="' + y + '" width="336" height="108" rx="14" stroke-width="2.400" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/>' + T(150, y + 28, t, { a: 'start', b: 900, z: 19, c: c }) + T(150, y + 50, d, { a: 'start', b: 800, z: 13 }) + T(150, y + 72, l1, { a: 'start', z: 12.5 }) + T(150, y + 91, l2, { a: 'start', z: 12.5 }); }
      return fig(340,
        row(2, 'blue', '公法', '政府用公權力管人民', '憲法、刑法、行政法', '各種訴訟法、稅法') + office(48, 42, .88, '政府') + arrow(78, 48, 106, 70, 'blue') + pawn(120, 80, 'blue', '民') + T(62, 100, '上對下', { b: 900, z: 13, c: 'blue' }) +
        row(116, 'amber', '社會法', '國家出手，保護弱的一方', '勞動基準法', '最低工資法') + put(pawn(0, 0, 'amber', '老闆'.charAt(0)), 40, 172, 1.24) + '<rect x="78" y="190" width="58" height="24" rx="6" stroke-width="2.200" style="fill:var(--card);stroke:var(--amber)"/>' + T(107, 206.5, '最低標準', { b: 900, z: 11.5, c: 'amber' }) + pawn(107, 166, 'teal', '員') + T(40, 214, '老闆', { b: 800, z: 12 }) +
        row(230, 'teal', '私法', '兩邊平等，你情我願', '民法、公司法、票據法', '政府買便當，也算這裡') + pawn(34, 278, 'teal', '買') + pawn(116, 278, 'purple', '賣') + arrow(56, 272, 94, 272, 'teal') + arrow(94, 284, 56, 284, 'teal') + T(75, 322, '平等', { b: 900, z: 13, c: 'teal' }));
    },
    /* 一個動作還是好幾個動作 */
    oneact: function () {
      function box(cx, y, w, h, c, l, on) {
        var o = '<rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" stroke-width="' + (on ? 2 : 2.6) + '" style="fill:var(' + (on ? '--card' : '--' + c + '-b') + ');stroke:var(--' + c + ')"/>', at = y + (h - (l.length - 1) * 18) / 2 + 5;
        l.forEach(function (q, i) { o += T(cx, at + i * 18, q, i ? { z: 12 } : { b: 900, z: 14, c: c }); }); return o;
      }
      return fig(352, box(170, 4, 190, 38, 'purple', ['做了幾個動作？']) + arrow(118, 42, 74, 80, 'sub') + T(70, 62, '好幾個', { b: 800, z: 12.5 }) + arrow(222, 42, 240, 80, 'sub') + T(262, 62, '一個', { b: 800, z: 12.5 }) +
        box(66, 84, 124, 58, 'amber', ['分開罰', '行政罰法第 25 條']) + box(242, 84, 188, 38, 'purple', ['碰到了哪些規定？']) + arrow(196, 122, 110, 172, 'sub') + T(78, 161, '都是行政規定', { b: 800, z: 12 }) + arrow(252, 122, 254, 172, 'sub') + T(262, 152, '還有犯罪', { b: 800, z: 12, a: 'start' }) +
        box(84, 176, 160, 78, 'blue', ['罰最重的那一條', '只罰一次罰鍰', '行政罰法第 24 條']) + box(256, 176, 162, 78, 'coral', ['先照刑法', '罰鍰先等刑事的結果', '行政罰法第 26 條']) + arrow(256, 254, 256, 280, 'coral') + box(256, 284, 162, 62, 'coral', ['記點、吊扣照做', '刑事沒有真的罰到', '再回頭罰鍰'], 1).replace(/<text x="256" y="[\d.]+"/g, function (m) { return m; }));
    },
    /* 申論題：甲酒後騎機車撞傷乙 */
    essay5: function () {
      function box(x, c, a, b, d) { return '<rect x="' + (x - 53) + '" y="150" width="106" height="98" rx="11" stroke-width="2.400" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/>' + T(x, 172, a, { b: 900, z: 13.5, c: c }) + T(x, 212, b, { b: 800, z: 12.5 }) + T(x, 232, d, { z: 11.5 }); }
      return fig(254, pawn(170, 34, 'purple', '甲') + T(170, 74, '酒後騎機車，撞傷乙', { b: 800, z: 13.5 }) + T(170, 92, '吐氣每公升 0.30 毫克', { z: 12 }) + arrow(66, 148, 128, 98, 'coral') + arrow(170, 148, 170, 100, 'blue') + arrow(274, 148, 212, 98, 'teal') +
        box(57, 'coral', '① 檢察官', '緩起訴確定', '付公庫 3 萬元') + box(170, 'blue', '② 主管機關', '可以再罰鍰？', '可以吊扣駕照？') + box(283, 'teal', '③ 乙', '受傷、車壞了', '怎麼要求賠償？') + T(57, 192, '刑事', { b: 800, z: 12, c: 'coral' }) + T(170, 192, '行政', { b: 800, z: 12, c: 'blue' }) + T(283, 192, '民事', { b: 800, z: 12, c: 'teal' }));
    },

    /* ──────── 第 6 章：封面和六格漫畫 ──────── */
    cover6: function () {
      return scene(214, arena(214, 168) + K.boxer(82, 112, .96, { t: '民法', c: '#2f9e8f', g: '#4f9dff', fat: 1, f: 'smug' }) + K.boxer(280, 114, .96, { t: '勞基法', c: '#f08c1a', g: '#ff5a4d', f: 'mad', m: 1 }) +
        put(K.xieG({ f: 'stern', p: 'stop' }), 181, 128, .66) + K.burst(181, 40, 36, 26, 14, '#ffe45c', 6) + K.tea(181, 47, .56));
    },
    /* 打烊前的飲料店 */
    c6a: function () {
      return scene(212, R(0, 0, 360, 212, '#ffe3b8') + K.tone(0, 0, 360, 60, '#ff9f2e', .22) + ink(R(118, 8, 130, 50, '#3a3347', 'rx="7"')) + '<g fill="#fff" font-weight="800" font-size="13.500"><text x="129" y="28">珍珠奶茶</text><text x="129" y="48">古早紅茶</text><text x="238" y="28" text-anchor="end" fill="#ffe45c">60</text><text x="238" y="48" text-anchor="end" fill="#ffe45c">35</text></g>' +
        K.clock(36, 34, .5, 10, 0, '#fff') + ink(R(272, 50, 100, 7, '#b26a35', 'rx="2"')) + K.tea(288, 34, .4) + K.tea(312, 34, .4) + K.tea(336, 34, .4) +
        put(K.kid('an', { f: 'smile' }), 88, 112, .98) + put(K.kid('boss', { f: 'calm', arm: 'up', m: 1 }), 276, 114, .98) + ink(R(-10, 184, 380, 60, '#c98a4b') + R(-10, 176, 380, 12, '#ecbd80')) + K.tea(160, 150, .74) + K.limb('M116 170C126 178 138 172 144 164', 12, '#3f86f4') + ink(C(147, 158, 8, '#ffdcb8')));
    },
    c6b: function () {
      return scene(212, R(0, 0, 360, 212, '#ffb3c7') + K.speed(180, 106, 380, 46, '#ffdbe5', 158, 96) + fade(360, 212, '#ffb3c7') + put(K.kid('an', { f: 'shock' }), 112, 116, 1.2) +
        ink(P('M214 128C226 108 206 98 224 88 240 80 244 96 262 88 284 78 292 98 312 92 334 88 336 110 318 116 300 122 308 138 288 140 270 142 266 128 250 136 236 144 206 146 214 128Z', '#dba06a')) + K.tea(262, 122, 1.02, 64) +
        [[208, 92], [226, 70], [318, 74], [334, 128], [300, 152], [220, 156], [196, 126], [344, 98]].map(function (q) { return ink(C(q[0], q[1], 5, '#3b2418', sw(2))); }).join('') + boom('蛤？！', 256, 56, 48, '#ffe45c', 6, 9));
    },
    c6c: function () {
      return scene(208, R(0, 0, 360, 208, '#8fd0ff') + K.rays(218, 96, 360, 18, '#b5e1ff', .9) + fade(360, 208, '#8fd0ff') + put(K.kid('boss', { f: 'angry' }), 96, 112, 1.1) + K.limb('M126 172C152 176 172 164 182 148', 14, '#a4663c') + K.tome(222, 98, 1.36, 6, { t: '民法', c: '#2f9e8f', fat: 1 }) + ink(C(186, 140, 10, '#ffdcb8') + C(188, 154, 8, '#ffdcb8')) +
        K.burst(310, 50, 48, 37, 13, '#ffe45c', 4) + '<g text-anchor="middle" font-weight="900" fill="' + INK + '"><text x="310" y="47" font-size="13">第 488 條</text><text x="314" y="66" font-size="17" fill="#e5392d">隨時！</text></g>');
    },
    c6d: function () {
      return half(152, R(0, 0, 180, 152, '#ffd27a') + K.rays(66, 96, 200, 12, '#ffbe45', .6) + fade(180, 152, '#ffd27a') + put(K.kid('an', { f: 'angry' }), 50, 90, .94) + K.limb('M74 140C90 146 102 136 108 126', 12, '#3f86f4') + K.tome(132, 104, .8, 8, { t: '勞基法', c: '#f08c1a' }) + ink(C(110, 122, 8, '#ffdcb8')) + boom('20 天！', 118, 40, 32, '#fff', 4, 7));
    },
    c6e: function () {
      return half(152, R(0, 0, 180, 152, '#b8ecc4') + K.rays(110, 96, 200, 12, '#93dba6', .6) + fade(180, 152, '#b8ecc4') + put(K.kid('boss', { f: 'grin', arm: 'up', m: 1 }), 126, 92, .94) + K.tome(38, 106, .74, -7, { t: '民法', c: '#2f9e8f', fat: 1 }) + boom('比較新！', 74, 40, 30, '#ffe45c', -5, 7));
    },
    /* 法律擂台 */
    c6f: function () {
      return scene(226, arena(226, 176) + K.boxer(104, 122, .84, { t: '民法', c: '#2f9e8f', g: '#4f9dff', fat: 1, f: 'smug' }) + K.boxer(266, 124, .84, { t: '勞基法', c: '#f08c1a', g: '#ff5a4d', f: 'mad', m: 1 }) + put(K.xieG({ f: 'stern', p: 'stop' }), 184, 134, .6) +
        put(K.kid('qing', { f: 'calm', arm: 'point' }), 34, 178, .74) + boom('法律擂台', 184, 42, 34, '#ffe45c', -2, 8));
    },

    /* ──────── 第 6 章：圖解 ──────── */
    /* 店長和小安，各拿一本法律 */
    relation6: function () {
      function lawbox(cx, c, a, b, d) { return '<rect x="' + (cx - 80) + '" y="138" width="160" height="86" rx="12" stroke-width="2.400" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/>' + T(cx, 161, a, { b: 900, z: 13.5, c: c }) + T(cx, 183, b, { b: 800, z: 13 }) + T(cx, 206, d, { z: 11.5 }); }
      return fig(300, face('boss', 48, 42, 66) + T(48, 92, '店長', { b: 800, z: 13.5 }) + T(48, 108, '老闆', { z: 11.5 }) + face('an', 292, 42, 66) + T(292, 92, '小安', { b: 800, z: 13.5 }) + T(292, 108, '做了 1 年 6 個月', { z: 11.5 }) +
        T(170, 22, '① 明天不用來了', { b: 800, z: 13, c: 'coral' }) + arrow(88, 34, 252, 34, 'coral') + arrow(252, 62, 88, 62, 'teal') + T(170, 82, '② 20 天的薪水、資遣費', { b: 800, z: 13, c: 'teal' }) +
        '<path d="M48 114V136M292 114V136" fill="none" stroke-width="3" stroke-linecap="round" style="stroke:var(--sub)"/>' + lawbox(84, 'teal', '民法第 488 條', '隨時可以結束', '管所有的僱傭') + lawbox(256, 'amber', '勞動基準法第 16 條', '要提早 20 天講', '只管勞工的工作') +
        '<path d="M84 226V244H256V226M170 244V252" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--purple)"/><rect x="70" y="254" width="200" height="42" rx="12" stroke-width="2.400" style="fill:var(--purple-b);stroke:var(--purple)"/>' + T(170, 280, '同一件事，聽哪一本？', { b: 900, z: 14.5, c: 'purple' }));
    },
    /* 三回合：比高低 → 比專不專 → 比新舊 */
    rounds: function () {
      function row(y, c, no, h, q, e, w1, w2) {
        return '<rect x="2" y="' + y + '" width="336" height="88" rx="14" stroke-width="2.400" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/><circle cx="32" cy="' + (y + 44) + '" r="20" style="fill:var(--' + c + '-f)"/><text x="32" y="' + (y + 52) + '" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">' + no + '</text>' +
          T(62, y + 27, h, { a: 'start', b: 900, z: 16.5, c: c }) + T(62, y + 49, q, { a: 'start', b: 800, z: 12.5 }) + T(62, y + 70, e, { a: 'start', z: 11.5 }) +
          '<rect x="252" y="' + (y + 16) + '" width="78" height="56" rx="10" stroke-width="2" style="fill:var(--card);stroke:var(--' + c + ')"/>' + T(291, y + 40, w1, { b: 900, z: 14.5, c: c }) + T(291, y + 60, w2, { z: 11.5 });
      }
      function next(y, t) { return arrow(32, y, 32, y + 28, 'sub') + T(50, y + 19, t, { a: 'start', b: 800, z: 12.5 }); }
      return fig(332, row(2, 'coral', 1, '比高低', '誰的地位比較高？', '憲法、法律、命令', '高的贏', '不用再比') + next(92, '一樣高，再比') + row(122, 'amber', 2, '比專不專', '誰管的範圍比較小？', '民法和勞動基準法', '專的贏', '不用再比') + next(212, '一樣專，再比') +
        row(242, 'blue', 3, '比新舊', '誰是後來才訂的？', '同一件事的新規定', '新的贏', '比賽結束'));
    },
    /* 一圈一圈：從最裡面開始找 */
    nest: function () {
      function ring(x, y, w, h, c, a, b) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" stroke-width="2.600" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/>' + T(x + 16, y + 27, a, { a: 'start', b: 900, z: 15.5, c: c }) + T(x + 16, y + 46, b, { a: 'start', z: 12 }); }
      function ask(x, y, w, t, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="28" rx="14" stroke-width="2" style="fill:var(--card);stroke:var(--' + c + ')"/>' + T(x + w / 2, y + 19, t, { b: 800, z: 12.5 }); }
      return fig(330, ring(2, 2, 336, 326, 'teal', '民法', '管所有的僱傭') + ask(208, 18, 116, '可以找人代班？', 'teal') + ring(20, 82, 300, 230, 'amber', '勞動基準法', '只管勞工的工作') + ask(194, 98, 112, '提早幾天講？', 'amber') +
        ring(38, 162, 264, 134, 'purple', '勞工退休金條例', '只管退休金、新制的資遣費') + ask(54, 222, 112, '資遣費多少？', 'purple') + T(236, 232, '從最裡面', { b: 900, z: 13, c: 'purple' }) + T(236, 250, '開始找', { b: 900, z: 13, c: 'purple' }) + T(170, 280, '這一圈沒寫到，就往外找一圈', { b: 800, z: 12.5 }));
    },
    /* 國考：法條競合、想像競合、數罪併罰 */
    onecrime: function () {
      function chip(x, y, w, t, c, off) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="27" rx="8" stroke-width="2"' + (off ? ' stroke-dasharray="5 4"' : '') + ' style="fill:var(--' + (off ? 'card' : c + '-b') + ');stroke:var(--' + (off ? 'wire' : c) + ')"/>' + T(x + w / 2 - (off ? 8 : 0), y + 18, t, { b: 800, z: 12, c: off ? 'sub' : 'ink' }) + (off ? '<path d="M' + (x + w - 21) + ' ' + (y + 8.500) + 'l10 10m0-10l-10 10" fill="none" stroke-width="3" stroke-linecap="round" style="stroke:var(--coral)"/>' : ''); }
      function row(y, c, h, d1, d2, a, b, off, r1, r2) {
        return '<rect x="2" y="' + y + '" width="336" height="112" rx="14" style="fill:var(--' + c + '-b)"/>' + T(14, y + 24, h, { a: 'start', b: 900, z: 15.5, c: c }) + pawn(30, y + 62, c, '甲') + T(30, y + 100, d1, { b: 800, z: 11.5 }) + arrow(52, y + 58, 78, y + 46, 'sub') + arrow(52, y + 62, 78, y + 78, 'sub') + chip(82, y + 34, 138, a, c, off) + chip(82, y + 68, 138, b, c) +
          arrow(224, y + 64, 242, y + 64, 'sub') + '<rect x="246" y="' + (y + 36) + '" width="86" height="58" rx="10" stroke-width="2.200" style="fill:var(--card);stroke:var(--' + c + ')"/>' + T(289, y + 61, r1, { b: 900, z: 13, c: c }) + T(289, y + 80, r2, { b: 800, z: 11.5 }) + (d2 ? T(151, y + 108, d2, { z: 11 }) : '');
      }
      return fig(358, row(2, 'blue', '法條競合', '一個動作', '', '刑法第 122 條', '貪污治罪條例第 4 條', 1, '只用一條', '比較專的') + row(122, 'coral', '想像競合', '一個動作', '', '毀損罪', '傷害罪', 0, '都成立', '照最重的判') + row(242, 'purple', '數罪併罰', '兩個動作', '', '星期一：偷車', '星期三：打人', 0, '分開判', '再合起來'));
    },
    /* 申論題：稽查員收錢 */
    essay6: function () {
      function box(x, y, w, h, c, l, dash) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" stroke-width="2.200"' + (dash ? ' stroke-dasharray="5 5"' : '') + ' style="fill:var(--' + (dash ? 'card' : c + '-b') + ');stroke:var(--' + c + ')"/>' + l.map(function (t, i) { return T(x + w / 2, y + 21 + i * 18, t, i ? { z: 11.5 } : { b: 800, z: 12.5 }); }).join(''); }
      return fig(284, pawn(48, 40, 'coral', '甲') + T(48, 80, '稽查員', { b: 800, z: 13 }) + pawn(292, 40, 'blue', '乙') + T(292, 80, '工廠老闆', { b: 800, z: 13 }) + T(170, 18, '現金 20 萬元', { b: 800, z: 12.5, c: 'blue' }) + arrow(266, 28, 76, 28, 'blue') + arrow(76, 50, 266, 50, 'coral') + T(170, 70, '不舉發偷排廢水', { b: 800, z: 12.5, c: 'coral' }) +
        T(84, 110, '收錢的人', { b: 900, z: 13, c: 'coral' }) + T(256, 110, '送錢的人', { b: 900, z: 13, c: 'blue' }) + box(4, 120, 160, 48, 'coral', ['刑法第 122 條', '第 1 項、第 2 項'], 1) + box(176, 120, 160, 48, 'blue', ['刑法第 122 條', '第 3 項'], 1) +
        box(4, 178, 160, 48, 'coral', ['貪污治罪條例第 4 條', '第 1 項第 5 款']) + box(176, 178, 160, 48, 'blue', ['貪污治罪條例第 11 條', '第 1 項']) + '<path d="M84 228V240H256V228" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--purple)"/><rect x="52" y="246" width="236" height="36" rx="11" stroke-width="2.200" style="fill:var(--purple-b);stroke:var(--purple)"/>' + T(170, 269, '兩部法律都有寫，用哪一部？', { b: 900, z: 13.5, c: 'purple' }));
    },

    /* ════════ 法學入門第 7 章：嬰兒車闖公園案 ════════ */
    cover7: function () {
      return scene(214, park(214, 150) + K.nocar(284, 74, .9, { post: 76 }) + K.kick(46, 148, .7) + K.pram(216, 146, .74) + put(K.xieG({ f: 'wow', p: 'lens' }), 132, 130, .8) + boom('車？', 184, 62, 38, '#ffe45c', 5, 7.5));
    },
    c7a: function () {
      return scene(216, park(216, 156) + K.nocar(186, 66, .84, { post: 92 }) + put(K.kid('an', { f: 'wow' }), 42, 104, 1.16) + K.pram(144, 160, .82) + K.limb('M62 172C74 180 82 170 80 156', 12, '#3f86f4') + ink(C(80, 150, 8, '#ffdcb8')) +
        put(K.kid('guard', { f: 'angry', m: 1 }), 300, 118, 1.04) + K.limb('M278 178C258 176 246 164 238 148', 14, '#6f9a45') + ink(P('M226 122h20a6 6 0 0 1 6 6v18a7 7 0 0 1-7 7h-14a8 8 0 0 1-8-8v-20a3 3 0 0 1 3-3Z', '#ffdcb8') + P('M231 122v14M238 122v14M245 124v12', '', sw(2))) + boom('嗶！', 296, 48, 38, '#ffe45c', 6, 8));
    },
    c7b: function () {
      return scene(212, R(0, 0, 360, 212, '#ffc9d6') + K.rays(180, 110, 380, 20, '#ffdfe7', .9) + fade(360, 212, '#ffc9d6') + K.pram(74, 138, 1) + put(K.kid('an', { f: 'angry' }), 164, 112, .98) + K.limb('M140 166C130 160 126 150 124 142', 12, '#3f86f4') + ink(C(123, 138, 8, '#ffdcb8')) +
        put(K.kid('guard', { f: 'calm', m: 1 }), 292, 114, 1) + K.limb('M270 170C256 168 246 158 238 150', 13, '#6f9a45') + ink(C(235, 147, 8.5, '#ffdcb8') + P('M230 143L214 134', '', sw(9.5)) + P('M230 143L214 134', '', 'stroke="#ffdcb8" ' + sw(4.5))) + '<g fill="none" stroke="#e5392d" stroke-width="4" stroke-dasharray="7 6"><circle cx="45" cy="198" r="18"/><circle cx="114" cy="198" r="18"/></g>' + boom('有輪子！', 252, 36, 30, '#fff', 3, 7));
    },
    c7c: function () {
      return scene(208, park(208, 150) + K.speed(214, 108, 330, 34, '#ffffff', 120, 86) + K.kick(214, 156, .98, '#2fbf71', -4) + K.limb('M194 128L186 152', 13, '#5a6b8f') + K.limb('M212 128L216 152', 13, '#5a6b8f') + ink(P('M174 156h22v8h-26ZM206 156h24v8h-24Z', '#fff', sw(2.6))) + put(K.kid('zhe', { f: 'grin' }), 200, 62, .82, 4) + K.limb('M218 106C230 106 238 96 240 86', 11, '#ff8b2b') + ink(C(241, 82, 7.5, '#ffdcb8')) +
        P('M96 176h-34M112 156h-46M90 140h-26', '', 'stroke="#fff" stroke-width="6" stroke-linecap="round"') + boom('咻～', 80, 62, 40, '#ffe45c', -8, 8) + K.nocar(326, 76, .62, { post: 100 }));
    },
    c7d: function () {
      return half(156, R(0, 0, 180, 156, '#ffd0c4') + K.rays(66, 40, 220, 14, '#ffb6a6', .75) + fade(180, 156, '#ffd0c4', 50) + K.ambu(92, 98, 1.02) + boom('喔咿喔咿', 92, 31, 27, '#ffe45c', -4, 6.5));
    },
    c7e: function () {
      return half(156, R(0, 0, 180, 156, '#cdeac0') + P('M0 116Q50 106 100 114T180 110V156H0Z', '#a3d68f') + grass(12, 150) + grass(158, 146) + K.horse(82, 108, .86) + put(K.kid('qing', { f: 'smile' }), 72, 46, .56) + K.limb('M86 84C96 88 104 84 110 78', 7, '#9166f2') + ink(P('M62 92C60 104 64 112 70 118', '', sw(12)) + P('M62 92C60 104 64 112 70 118', '', 'stroke="#5a6b8f" ' + sw(7)) + C(112, 76, 5, '#ffdcb8', sw(2.2))));
    },
    c7f: function () {
      return scene(232, park(232, 168) + K.nocar(180, 58, .8, { post: 60 }) + put(K.kid('an', { f: 'worry' }), 36, 122, .66) + K.pram(74, 196, .56) + put(K.kid('zhe', { f: 'grin' }), 110, 112, .62) + put(K.kid('qing', { f: 'calm', m: 1 }), 254, 112, .62) + put(K.kid('guard', { f: 'worry', m: 1 }), 322, 124, .74) + put(K.xieG({ f: 'stern', p: 'stop' }), 182, 172, .8) + boom('先等一下！', 70, 40, 23, '#ffe45c', -4, 6));
    },

    /* ──────── 第 7 章：圖解 ──────── */
    /* 一塊牌子，四個問題 */
    relation7: function () {
      function q(x, y, c, art, a, b) { return '<rect x="' + x + '" y="' + y + '" width="160" height="104" rx="14" stroke-width="2.400" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/>' + art + T(x + 80, y + 78, a, { b: 900, z: 14, c: c }) + T(x + 80, y + 95, b, { z: 11.5 }); }
      return fig(354, '<path d="M170 112V300M162 188H178M162 300H178" fill="none" stroke-width="3" style="stroke:var(--wire)"/>' + K.nocar(170, 60, 1.02, { post: 0 }) + q(4, 136, 'coral', K.pram(84, 170, .4), '嬰兒車', '有輪子，就算嗎？') + q(176, 136, 'teal', K.kick(256, 184, .46), '電動滑板車', '叫「板」，就不算？') +
        q(4, 248, 'blue', K.ambu(84, 284, .5), '救護車', '要救人，也擋？') + q(176, 248, 'amber', K.horse(256, 288, .38), '騎馬', '不是車，就可以？'));
    },
    /* 字的三圈 */
    rings: function () {
      function lab(x, y, t, c) { return T(x, y, t, { b: 900, z: 13, c: c }); }
      return fig(364, '<rect x="2" y="2" width="336" height="360" rx="20" stroke-width="2.400" stroke-dasharray="7 6" style="fill:var(--amber-b);stroke:var(--amber)"/><circle cx="170" cy="196" r="138" stroke-width="2.600" style="fill:var(--blue-b);stroke:var(--blue)"/><circle cx="170" cy="222" r="66" stroke-width="2.600" style="fill:var(--coral-b);stroke:var(--coral)"/>' +
        T(16, 28, '外面：怎麼講都不算', { a: 'start', b: 900, z: 14.5, c: 'amber' }) + K.horse(296, 50, .36) + lab(296, 84, '馬', 'ink') + pawn(34, 62, 'amber', '人') + lab(34, 98, '走路的人', 'ink') +
        T(170, 86, '邊邊：看目的', { b: 900, z: 14.5, c: 'blue' }) + K.pram(112, 118, .34) + lab(108, 156, '嬰兒車', 'ink') + K.kick(228, 128, .38) + lab(230, 156, '電動滑板車', 'ink') +
        T(170, 184, '中間：一定算', { b: 900, z: 14.5, c: 'coral' }) + car(144, 212, .5, '#4f9dff') + K.scooter(198, 212, .28) + lab(170, 238, '汽車、機車', 'ink') + K.ambu(170, 258, .28) + T(170, 283, '救護車', { b: 900, z: 12 }) +
        T(170, 354, '罰人的時候，不可以把外面的拉進來', { z: 12, b: 900, c: 'coral' }));
    },
    /* 誰說了算：一層一層往上 */
    who7: function () {
      function step(y, x, c, no, h, d, w) {
        return '<rect x="' + x + '" y="' + y + '" width="' + (336 - x) + '" height="74" rx="14" stroke-width="2.400" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/><circle cx="' + (x + 24) + '" cy="' + (y + 24) + '" r="14" style="fill:var(--' + c + '-f)"/><text x="' + (x + 24) + '" y="' + (y + 30) + '" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">' + no + '</text>' +
          T(x + 46, y + 29, h, { a: 'start', b: 900, z: 15.5, c: c }) + T(x + 16, y + 58, d, { a: 'start', z: 12 }) + '<rect x="' + (326 - w) + '" y="' + (y + 10) + '" width="' + w + '" height="26" rx="13" stroke-width="2" style="fill:var(--card);stroke:var(--' + c + ')"/>' + T(326 - w / 2, y + 28, { 1: '只是看法', 2: '自己人要照做', 3: '這一件聽它的', 4: '大家都要照做' }[no], { b: 800, z: 11.5 });
      }
      function up(y, t) { return arrow(150, y + 26, 150, y + 2, 'sub') + T(164, y + 19, t, { a: 'start', b: 800, z: 12 }); }
      return fig(396, step(2, 2, 'purple', 4, '憲法法庭', '解釋憲法。法院說法不同，也由它統一。', 98) + up(80, '官司打完了，還覺得違憲') + step(108, 2, 'blue', 3, '法院', '可以參考函釋，也可以不採用。', 98) + up(186, '不服，先訴願，再打行政訴訟') + step(214, 2, 'teal', 2, '主管機關', '發函釋，說明這一條怎麼用。', 98) + up(292, '不確定，可以寫信問') + step(320, 2, 'amber', 1, '你和管理員', '各說各的，誰都不能說「我說了算」。', 74));
    },
    /* 國考申論：微型電動二輪車，算不算動力交通工具 */
    essay7: function () {
      function card(x, c, art, a, b) { return '<rect x="' + x + '" y="112" width="160" height="128" rx="14" stroke-width="2.400" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/>' + art + T(x + 80, 214, a, { b: 900, z: 13.5, c: c }) + T(x + 80, 231, b, { z: 11.5 }); }
      return fig(306, pawn(44, 40, 'coral', '甲') + T(44, 78, '喝了酒', { b: 800, z: 12.5 }) + '<rect x="88" y="14" width="248" height="58" rx="12" stroke-width="2.400" style="fill:var(--coral-b);stroke:var(--coral)"/>' + T(212, 38, '每公升 0.40 毫克', { b: 900, z: 17, c: 'coral' }) + T(212, 59, '超過刑法的 0.25 毫克', { z: 12 }) + arrow(84, 90, 84, 110, 'sub') + arrow(256, 90, 256, 110, 'sub') + '<path d="M84 90H256" fill="none" stroke-width="3" stroke-linecap="round" style="stroke:var(--sub)"/>' +
        card(4, 'purple', K.bike(84, 158, .82, '#2fbf71', 1), '微型電動二輪車', '電力為主') + card(176, 'teal', K.bike(256, 158, .82, '#4f9dff'), '腳踏自行車', '全靠人踩') +
        '<path d="M84 240V254H256V240M170 254V262" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--blue)"/><rect x="50" y="264" width="240" height="38" rx="12" stroke-width="2.400" style="fill:var(--blue-b);stroke:var(--blue)"/>' + T(170, 288, '是不是「動力交通工具」？', { b: 900, z: 14.5, c: 'blue' }));
    },

    /* ──────── 第 8 章：封面和六格漫畫 ──────── */
    cover8: function () {
      return scene(214, R(0, 0, 360, 214, '#ffd97a') + K.rays(196, 100, 340, 18, '#ffeab5', .9) + ink(R(-10, 188, 380, 60, '#c98a4b')) + K.sheet(204, 98, 1.02, 3, '試用契約', [['視為購買', 31, '#e5392d'], ['推定是你弄的', 22, '#1a55d6']], 176, 132) +
        put(K.xieG({ f: 'wow', p: 'lens' }), 78, 134, .9) + K.sweep(292, 170, .94, { brow: 1 }) + mark(322, 48, '?'));
    },
    /* 電器行：免費試用 */
    c8a: function () {
      return scene(216, R(0, 0, 360, 216, '#bfe0ff') + K.rays(180, 150, 380, 20, '#d9ecff', .95) + ink(R(92, 8, 176, 30, '#2f9e8f', 'rx="7"')) + '<text x="180" y="30" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">轉個不停電器行</text>' +
        put(K.kid('an', { f: 'wow' }), 56, 108, 1.04) + put(K.kid('shop', { f: 'grin', m: 1 }), 306, 108, 1.04) + ink(R(-10, 176, 380, 60, '#f2c479')) + shine(180, 142) + K.sweep(180, 156, 1.16) + K.limb('M282 168C266 166 254 158 246 148', 13, '#2f9e8f') + ink(C(242, 144, 9, '#ffdcb8')) + boom('免費試用 7 天！', 180, 70, 32, '#ffe45c', -2, 8));
    },
    /* 字很小的契約 */
    c8b: function () {
      var i, t = '';
      for (i = 0; i < 9; i++) t += P('M-56 ' + (-26 + i * 9) + 'h' + (i % 3 === 2 ? 74 : 112), '', 'stroke="#8d86a6" stroke-width="3" stroke-dasharray="3 1.6"');
      return scene(212, R(0, 0, 360, 212, '#ffc9d6') + K.rays(180, 110, 380, 20, '#ffdfe7', .9) + fade(360, 212, '#ffc9d6') + put(K.kid('shop', { f: 'greedy', m: 1 }), 306, 108, 1.06) + put(K.kid('an', { f: 'grin' }), 52, 108, 1.06) + ink(R(-10, 176, 380, 60, '#b9783c')) +
        put(ink(P('M-72 -66H72V66H-72Z', '#fffdf4')) + '<text x="0" y="-42" text-anchor="middle" font-size="17" font-weight="900" fill="' + INK + '">試用契約</text>' + t + P('M8 58c5-13 9-11 8-3s7 5 10-3 6-6 6 1 8 3 14-4', '', 'stroke="#1a55d6" stroke-width="3" stroke-linecap="round"'), 182, 116, 1, -2) +
        K.limb('M78 156C96 176 140 184 186 176', 12, '#3f86f4') + ink(P('M206 172L236 146 243 153 212 178Z', '#1a55d6', sw(2.6)) + C(198, 174, 9.5, '#ffdcb8')) + boom('唰唰！', 250, 40, 34, '#fff', 6, 8) +
        ink(P('M121 66l-5 8M127 68l-1 9M133 67l4 8', '', sw(1.8)) + E(136, 63, 6, 4.4, '#7a4a2b', sw(2)) + C(127, 63, 3.4, '#7a4a2b', sw(2)) + C(119, 61, 4.6, '#7a4a2b', sw(2)) + P('M116 57l-4-5M119 56l0-6', '', sw(1.8)) + C(116.500, 61, 2.6, '#fff', 'fill-opacity=".55" ' + sw(1.5))) + bubble(80, 20, 42, 28, '…', '#fff', 0));
    },
    /* 阿哲畫眉毛 */
    c8c: function () {
      return scene(208, R(0, 0, 360, 208, '#c9f0e0') + ink(R(20, 16, 66, 54, '#fff', 'rx="5"') + R(26, 22, 54, 42, '#9bdcff', sw(2.4))) + P('M53 22V64M26 43H80', '', sw(2.6)) + ink(R(-10, 158, 380, 60, '#f0d3a0')) + P('M0 182H360M70 158L52 208M180 158V208M290 158L308 208', '', 'stroke="#d9b070" stroke-width="3"') +
        put(K.kid('zhe', { f: 'grin', m: 1 }), 286, 100, 1.1) + K.limb('M262 160C250 162 240 152 232 142', 13, '#ff8b2b') + put(K.kid('an', { f: 'shock' }), 58, 112, 1.04) + K.sweep(176, 162, 1.36, { brow: 1 }) + ink(P('M204 160L222 134 232 141 212 165 203 169Z', '#e5392d', sw(2.6)) + P('M204 160L212 165 203 169Z', INK, NO) + C(229, 138, 9.5, '#ffdcb8')) + boom('好帥！', 178, 74, 42, '#ffe45c', -5, 9));
    },
    /* 12 月 8 日晚上 8 點 */
    c8d: function () {
      return half(156, R(0, 0, 180, 156, '#39508f') + K.tone(0, 0, 180, 156, '#0f1a44', .3) + ink(R(8, 12, 52, 44, '#17235a', 'rx="4" stroke="#fff" ' + sw(3))) + C(42, 28, 8, '#ffe9a8') + C(46, 26, 7, '#17235a') + K.clock(142, 40, .56, 8, 0) + put(K.kid('an', { f: 'calm' }), 76, 88, 1) +
        K.limb('M100 144C120 146 118 116 108 100', 12, '#3f86f4') + ink(P('M98 70C102 67 109 69 111 73L117 98C118 103 114 107 109 107L103 106Z', '#3a3347') + C(110, 98, 8.500, '#ffdcb8')) + P('M122 74q7 6 6 14M130 68q10 9 8 22', '', 'stroke="#ffe45c" stroke-width="4" stroke-linecap="round"'));
    },
    /* 店家指著日曆 */
    c8e: function () {
      var i, t = '';
      for (i = 0; i < 14; i++) if (i > 1) t += '<text x="' + (-34.5 + (i % 7) * 11.5).toFixed(1) + '" y="' + (4 + Math.floor(i / 7) * 17) + '" text-anchor="middle" font-size="9.500" font-weight="900" fill="' + INK + '">' + (i - 1) + '</text>';
      return half(156, R(0, 0, 180, 156, '#ffd0c4') + K.rays(56, 60, 220, 14, '#ffb6a6', .6) + fade(180, 156, '#ffd0c4', 50) + put(ink(P('M-42 -34H42V34H-42Z', '#fff') + P('M-42 -34H42V-14H-42Z', '#e5392d') + P('M-24 -40V-28M24 -40V-28', '', sw(4))) + '<text x="0" y="-18.500" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">12 月</text>' + t + C(-23, 17.600, 7.600, 'none', 'stroke="#e5392d" stroke-width="2.800"'), 130, 62, 1.02, 3) +
        put(K.kid('shop', { f: 'angry', arm: 'point' }), 34, 104, .84) + boom('到期！', 46, 38, 27, '#ffe45c', -6, 6.500));
    },
    /* 四個字跳出來 */
    c8f: function () {
      function tag(x, y, t, c, r) { return put(ink(R(-31, -17, 62, 34, c, 'rx="8"')) + '<text x="0" y="8.500" text-anchor="middle" font-size="23" font-weight="900" fill="' + INK + '">' + t + '</text>', x, y, 1, r); }
      return scene(236, R(0, 0, 360, 236, '#b9e8c9') + K.speed(180, 100, 400, 48, '#dff6e6', 150, 96) + fade(360, 236, '#b9e8c9') + put(K.kid('an', { f: 'worry' }), 40, 126, .82) + put(K.kid('shop', { f: 'angry', m: 1 }), 320, 126, .82) + put(K.kid('qing', { f: 'smile', m: 1 }), 250, 128, .74) + ink(R(-10, 204, 380, 60, '#8fd0a8')) +
        K.sheet(152, 92, .9, -3, '試用契約', [], 150, 132) + tag(122, 78, '應', '#ff9d8f', -8) + tag(186, 74, '得', '#ffe45c', 6) + tag(116, 118, '視為', '#c9b3ff', 5) + tag(188, 116, '推定', '#8fd0ff', -6) + put(K.xieG({ f: 'stern', p: 'lens' }), 130, 180, .72) + K.sweep(212, 206, .74, { brow: 1 }) + boom('慢著！', 290, 52, 36, '#ffe45c', 5, 8));
    },

    /* ──────── 第 8 章：圖解 ──────── */
    /* 契約上的四句話 */
    relation8: function () {
      function line(x, y, s, c) { return '<text x="' + x + '" y="' + y + '" font-size="14.500" style="fill:var(--ink)">' + s.replace(/\{([^}]*)\}/g, '<tspan font-size="18" font-weight="900" style="fill:var(--' + c + ')">$1</tspan>') + '</text>'; }
      function row(i, c, a, b) { var y = 66 + i * 55; return '<circle cx="28" cy="' + (y + 6) + '" r="13" style="fill:var(--' + c + '-f)"/><text x="28" y="' + (y + 11.5) + '" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">' + (i + 1) + '</text>' + line(50, y, a, c) + line(50, y + 22, b, c); }
      function say(x, w, c, a, b, d) { return '<rect x="' + x + '" y="296" width="162" height="86" rx="13" stroke-width="2.400" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/>' + face(w, x + 28, 326, 44) + T(x + 104, 322, a, { b: 900, z: 14, c: c }) + T(x + 104, 340, b, { z: 12.5, b: 800 }) + T(x + 81, 370, d, { z: 12.5, b: 800, c: c }); }
      return fig(386, '<path d="M4 18A12 12 0 0 1 16 6H324A12 12 0 0 1 336 18V280H4Z" stroke-width="2.600" style="fill:var(--card);stroke:var(--wire)"/>' + T(170, 34, '試用契約（乙方＝小安）', { b: 900, z: 15.5 }) +
        row(0, 'coral', '乙方{應}保持機器完整，', '{不得}轉賣或出借。') + row(1, 'teal', '乙方{得}在收到後 7 天{以內}，', '通知店家不購買。') + row(2, 'purple', '期滿沒有通知，{視為}購買，', '應付 12,800 元。') + row(3, 'blue', '機器有刮傷，', '{推定}是乙方造成的。') +
        say(4, 'shop', 'coral', '店家', '1 日算第 1 天', '7 日就過期了！') + say(174, 'an', 'teal', '小安', '1 日收到不算', '8 日還來得及！'));
    },
    /* 推定是一扇門，視為是一面牆 */
    push8: function () {
      var i, b = '';
      for (i = 0; i < 6; i++) b += '<path d="M282 ' + (68 + i * 18) + 'H328M' + (i % 2 ? '305 ' : '296 ') + (68 + i * 18) + 'v18' + (i % 2 ? '' : 'M316 ' + (68 + i * 18) + 'v18') + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
      return fig(292, '<rect x="2" y="2" width="164" height="288" rx="15" stroke-width="2.400" style="fill:var(--blue-b);stroke:var(--blue)"/><rect x="174" y="2" width="164" height="288" rx="15" stroke-width="2.400" style="fill:var(--purple-b);stroke:var(--purple)"/>' +
        T(84, 36, '推定', { b: 900, z: 25, c: 'blue' }) + T(256, 36, '視為', { b: 900, z: 25, c: 'purple' }) +
        ink(R(100, 58, 54, 122, '#ffe9a8')) + ink(P('M154 58L128 70V192L154 180Z', '#c98a4b') + C(134, 128, 3, '#ffc933', sw(1.6))) + '<rect x="6" y="180" width="156" height="4" style="fill:var(--blue)"/>' + put(K.kid('an', { f: 'grin' }), 44, 122, .6) + K.limb('M60 154C76 154 96 142 110 134', 8, '#3f86f4') + ink(C(114, 132, 6, '#ffdcb8', sw(2.4)) + P('M62 82H102V108H62Z', '#fff', sw(2.6))) + '<text x="82" y="100" text-anchor="middle" font-size="14" font-weight="900" fill="#e5392d">反證</text>' +
        ink(R(282, 50, 46, 130, '#ff8b6b')) + b + '<rect x="178" y="180" width="156" height="4" style="fill:var(--purple)"/>' + put(K.kid('zhe', { f: 'worry' }), 226, 122, .6) + K.limb('M242 154C254 154 264 144 272 138', 8, '#ff8b2b') + ink(C(275, 136, 6, '#ffdcb8', sw(2.4))) + P('M262 92l7-8M256 86l3-10M268 100l10-4', '', 'stroke="#e5392d" stroke-width="3" stroke-linecap="round"') +
        T(84, 212, '先當作是這樣', { b: 800, z: 14 }) + T(84, 236, '有{反證}，推得開'.replace(/[{}]/g, ''), { b: 900, z: 15, c: 'blue' }) + T(84, 266, '要做的事：找證據', { z: 13, b: 800 }) + T(256, 212, '就當作是這樣', { b: 800, z: 14 }) + T(256, 236, '有證據也推不動', { b: 900, z: 15, c: 'purple' }) + T(256, 266, '要做的事：看條件', { z: 13, b: 800 }));
    },
    /* 十二月的日曆：第一天不算 */
    days8: function () {
      var g = '', i, n, x, y, c, W = 46, X = 9;
      for (i = 0; i < 14; i++) {
        n = i - 1; x = X + (i % 7) * W; y = 62 + Math.floor(i / 7) * 60; c = n === 1 ? 'amber' : n > 1 && n < 9 ? 'teal' : '';
        g += '<rect x="' + x + '" y="' + y + '" width="' + W + '" height="60" stroke-width="' + (n === 8 ? 3.4 : 1.6) + '" style="fill:var(--' + (c ? c + '-b' : 'card') + ');stroke:var(--' + (n === 8 ? 'teal' : 'wire') + ')"/>';
        if (n > 0) g += T(x + W / 2, y + 22, n, { b: 900, z: 17, c: c || 'sub' }) + (n === 1 ? T(x + W / 2, y + 38, '收到', { z: 11.5, b: 800 }) + T(x + W / 2, y + 52, '不算', { z: 12, b: 900, c: 'amber' }) : c ? T(x + W / 2, y + 40, '第', { z: 11 }) + T(x + W / 2, y + 53, (n - 1) + ' 天', { z: 12.5, b: 900, c: 'teal' }) : '');
      }
      function box(y, c, h, a, b) { return '<rect x="4" y="' + y + '" width="332" height="58" rx="12" stroke-width="2.200" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/>' + T(18, y + 24, h, { a: 'start', b: 900, z: 14.5, c: c }) + T(18, y + 45, a, { a: 'start', z: 13 }) + T(322, y + 34, b, { a: 'end', b: 900, z: 17, c: c }); }
      return fig(334, '<path d="M9 34V20A12 12 0 0 1 21 8H319A12 12 0 0 1 331 20V34Z" style="fill:var(--coral-f)"/>' + '<text x="170" y="27" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">12 月</text>' + ['日', '一', '二', '三', '四', '五', '六'].map(function (t, k) { return T(X + k * W + W / 2, 53, t, { z: 12.5, b: 800, c: 'sub' }); }).join('') + g +
        '<path d="M124 182v7" stroke-width="3" style="stroke:var(--teal)"/>' + T(124, 201, '晚上 8 點打電話', { b: 900, z: 13, c: 'teal' }) + box(210, 'coral', '店家：收到那天算第 1 天', '契約沒有這樣寫，不能事後才說', '7 日') + box(272, 'teal', '民法：第一天不算', '最後一天要過完，半夜 12 點才到期', '8 日'));
    },
    /* 數線：實心包括，空心不包括 */
    line8: function () {
      function row(y, c, h, d, n, on, dir) {
        var x = 226, e = dir > 0 ? 328 : 124;
        return T(10, y - 2, h, { a: 'start', b: 900, z: 15.5, c: c }) + T(10, y + 17, d, { a: 'start', z: 12 }) + '<path d="M124 ' + y + 'H328" stroke-width="2.400" style="stroke:var(--wire)"/><path d="M' + (x + dir * 8) + ' ' + y + 'H' + (e - dir * 8) + '" stroke-width="8" stroke-linecap="round" style="stroke:var(--' + c + ')"/><path d="M' + (e - dir * 12) + ' ' + (y - 10) + 'L' + e + ' ' + y + 'L' + (e - dir * 12) + ' ' + (y + 10) + '" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--' + c + ')"/>' +
          '<circle cx="' + x + '" cy="' + y + '" r="9.500" stroke-width="4.500" style="fill:var(--' + (on ? c : 'card') + ');stroke:var(--' + c + ')"/>' + T(x, y - 17, n, { b: 900, z: 15 }) + T(x, y + 27, on ? '算' : '不算', { b: 900, z: 13, c: c });
      }
      return fig(336, '<path d="M4 88H336M4 166H336M4 244H336" stroke-width="1.600" stroke-dasharray="5 6" style="stroke:var(--wire)"/>' + row(44, 'teal', '14 歲以上', '14 歲生日就算', '14', 1, 1) + row(122, 'coral', '未滿 18 歲', '18 歲生日就不算', '18', 0, -1) + row(200, 'teal', '7 天以內', '第 7 天也算', '7', 1, -1) + row(278, 'coral', '超過 10 分鐘', '剛好 10 分鐘不算', '10', 0, 1) +
        T(170, 326, '實心的點：包括。空心的點：不包括。', { b: 800, z: 13 }));
    },
    /* 一家人：誰先走，不知道 */
    essay8: function () {
      function ln(d) { return '<path d="' + d + '" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--wire)"/>'; }
      function q(x, c, a, b, d) { return '<rect x="' + x + '" y="266" width="162" height="74" rx="13" stroke-width="2.400" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/>' + T(x + 81, 289, a, { b: 900, z: 14, c: c }) + T(x + 81, 309, b, { z: 13, b: 800 }) + T(x + 81, 328, d, { z: 12.5 }); }
      return fig(344, '<rect x="18" y="94" width="126" height="160" rx="16" stroke-width="2.400" stroke-dasharray="7 6" style="fill:var(--coral-b);stroke:var(--coral)"/>' + ln('M92 62V104M112 128H232M172 128V178H92V194M172 178H258V194') + pawn(92, 38, 'amber', '丁') + T(116, 40, '甲的母親', { a: 'start', b: 800, z: 13 }) + pawn(92, 132, 'coral', '甲') + pawn(258, 132, 'purple', '丙') + T(258, 172, '甲的妻子', { b: 800, z: 13 }) +
        pawn(92, 216, 'coral', '乙') + '<g opacity=".9">' + pawn(258, 216, 'teal', '戊') + '</g>' + T(258, 252, '還沒出生', { b: 800, z: 13, c: 'teal' }) + T(46, 168, '同時', { b: 900, z: 13, c: 'coral' }) + T(46, 184, '遇難', { b: 900, z: 13, c: 'coral' }) + T(172, 120, '夫妻', { z: 12.5, b: 800 }) +
        '<rect x="196" y="54" width="140" height="32" rx="10" stroke-width="2.200" style="fill:var(--card);stroke:var(--wire)"/>' + T(266, 75, '甲的遺產 600 萬元', { b: 900, z: 13.5 }) + q(4, 'purple', '（一）', '先後查不出來', '遺產怎麼分？') + q(174, 'blue', '（二）', '乙晚了 10 分鐘', '結果一樣嗎？'));
    },

    /* ──────── 申論題 ──────── */
    /* 左邊四個人各做了什麼、心裡怎麼想；右邊是同一時間 A 真正的狀況 */
    dog115: function () {
      var L = [['甲', 'purple', '抱走小狗，載去乙家', '知道是鄰居 A 的狗', car(0, 4, .42, '#ffd43b')], ['乙', 'blue', '替甲照顧小狗', '先不知道，後來才知道', K.pup(-2, 4, .46)],
        ['丙', 'coral', '拿磚塊打 A 的頭', '以為 A 死了', K.brick(0, 2, .72, -12)], ['丁', 'amber', '放火燒 A 和倉庫', '以為燒的是屍體', K.flame(0, 1, .68)]],
        A = [['小狗被偷走', '持有被破壞', 'purple'], ['到處找狗', '一直找不到', 'blue'], ['昏迷', '其實還活著', 'coral'], ['被濃煙嗆死', '這時候才死亡', 'amber']];
      return fig(372, T(110, 18, '做的事，和心裡想的', { b: 800, z: 13 }) + T(287, 18, '狗主人 A 的狀況', { b: 800, z: 13 }) +
        '<path d="M287 34V346" fill="none" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" style="stroke:var(--sub)"/>' +
        L.map(function (r, i) {
          var y = 66 + i * 86, a = A[i];
          return '<rect x="3" y="' + (y - 37) + '" width="219" height="74" rx="13" style="fill:var(--' + r[1] + '-b)"/>' + pawn(25, y + 3, r[1], r[0]) + T(47, y - 5, r[2], { a: 'start', b: 800, z: 13 }) + T(47, y + 15, r[3], { a: 'start', z: 12 }) + put(r[4], 198, y) +
            arrow(224, y, 240, y, r[1]) + '<rect x="241" y="' + (y - 28) + '" width="94" height="56" rx="11" stroke-width="2.2" style="fill:var(--card);stroke:var(--' + a[2] + ')"/>' + T(288, y - 4, a[0], { b: 800, z: 13 }) + T(288, y + 14, a[1], { z: 11.5, b: i === 2 ? 800 : 0, c: i === 2 ? 'coral' : 'ink' });
        }).join(''));
    },
    drone115: function () {
      function band(y, h, c, n, t) { return '<rect x="3" y="' + y + '" width="334" height="' + h + '" rx="14" style="fill:var(--' + c + '-b)"/>' + T(14, y + 20, n, { a: 'start', b: 800, z: 13, c: c }) + T(326, y + 20, t, { a: 'end', b: 800, z: 13 }); }
      function tick(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="6.500" stroke-width="3" style="fill:var(--card);stroke:var(--' + c + ')"/>'; }
      function ox(x, y, s) { return '<circle cx="' + x + '" cy="' + y + '" r="11" style="fill:var(--coral)"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="14" font-weight="900" style="fill:var(--card)">' + s + '</text>'; }
      return fig(462, band(3, 208, 'blue', '問題 1（45 分）', '無人機拍到的影片') +
        R(12, 96, 316, 13, '#6b6580', 'rx="6"') + P('M20 102.500H322', '', 'stroke="#ffe45c" stroke-width="2.500" stroke-dasharray="14 9"') +
        P('M150 60 112 78M156 62 140 88', '', 'stroke="#e5392d" stroke-width="2.200" stroke-dasharray="4 5"') + drone(166, 48, .82) + K.scooter(104, 82, .48) + K.burst(232, 76, 23, 13, 9, '#ffe45c', 8) + boom('!', 232, 85, 22, '#e5392d', 0, 5) + pawn(280, 78, 'coral', 'B') +
        T(92, 126, 'A 騎車逃跑', { b: 800, z: 12.5 }) + T(254, 126, '撞到 B，B 隔天死亡', { b: 800, z: 12.5 }) +
        '<path d="M44 152H226" fill="none" stroke-width="5" stroke-linecap="round" style="stroke:var(--teal)"/><path d="M226 152H296" fill="none" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 9" style="stroke:var(--coral)"/>' + tick(44, 152, 'teal') + tick(226, 152, 'teal') + tick(296, 152, 'coral') +
        T(135, 145, '30 天', { b: 800, z: 12.5, c: 'teal' }) + T(44, 177, '3 月 1 日', { b: 800, z: 12.5 }) + T(44, 194, '拍完，收回', { z: 12 }) + T(214, 177, '3 月 31 日', { b: 800, z: 12.5 }) + T(214, 194, '最後一天', { z: 12 }) + T(294, 177, '4 月 2 日', { b: 800, z: 12.5, c: 'coral' }) + T(294, 194, '才報給法院', { z: 12, c: 'coral' }) +
        band(219, 106, 'purple', '問題 2（20 分）', '「再」執行羈押？') +
        [['沒關過', '問過話', 'blue'], ['限制住居', '不用關', 'blue'], ['搬走了', '沒說一聲', 'amber'], ['再執行？', '當庭宣布', 'coral']].map(function (r, i) { var x = 45 + i * 83.4; return tagbox(x, 282, 68, 48, r[0], r[1], r[2]) + (i ? arrow(x - 49, 282, x - 35, 282, 'sub') : ''); }).join('') +
        band(333, 126, 'teal', '問題 3（35 分）', '醫院的鑑定書') +
        put(ink(P('M-26 -36H16L28 -24V36H-26Z', '#fff') + P('M16 -36V-24H28', '#dfe8fb') + P('M-16 -14H16M-16 -3H18M-16 8H8', '', 'stroke="#8d86a6" ' + sw(3)) + P('M-16 25H16', '', 'stroke="#e5392d" stroke-dasharray="4 4" ' + sw(2.6))) + '<text x="-5" y="-21" text-anchor="middle" font-size="11" font-weight="900" fill="' + INK + '">鑑定書</text>', 52, 404, .98, -4) +
        ox(106, 372, '✕') + T(124, 377, '醫師 C 沒有具名', { a: 'start', b: 800, z: 13.5 }) + ox(106, 402, '✕') + T(124, 407, '醫師 C 沒有具結', { a: 'start', b: 800, z: 13.5 }) + ox(106, 432, '？') + T(124, 437, 'A 聽不太懂，還是說同意', { a: 'start', b: 800, z: 13.5 }));
    },
    /* 114 年第一題：照時間排，每一件事是誰做的 */
    vote114: function () {
      function hot(s) { return '<tspan font-weight="800" style="fill:var(--coral)">' + s + '</tspan>'; }
      var box = ink(P('M-25 -4H25V26H-25Z', '#8fc4ff') + P('M-30 -12H30V-2H-30Z', '#4f9dff') + P('M-12 -34H12V-9H-12Z', '#fff')) + P('M-6 -24 -1 -18 7 -29', '', 'stroke="#e5392d" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"') + P('M-17 -7H17', '', sw(3.4)),
        pc = ink(P('M-28 -24H28V12H-28Z', '#3a3347') + P('M-23 -19H23V7H-23Z', '#8fd0ff', sw(2)) + P('M-7 12H7L10 22H-10Z', '#cfcadd', sw(2.4)) + P('M-16 22H16', '', sw(4))) + P('M-6 -13 9 -6 -6 1Z', '#fff'),
        tree = ink(P('M-5 4H5V28H-5Z', '#a86f45') + C(-11, -2, 13, '#58b45a') + C(11, -2, 13, '#58b45a') + C(0, -14, 15, '#6cc76a')) + grass(-24, 29) + grass(15, 29),
        doc = ink(P('M-19 -27H12L21 -18V27H-19Z', '#fff') + P('M12 -27V-18H21', '#dfe8fb', sw(2.4)) + P('M-11 -10H11M-11 0H13M-11 10H4', '', 'stroke="#8d86a6" ' + sw(3))) + '<circle cx="12" cy="17" r="9" fill="none" stroke="#e5392d" stroke-width="3"/>' + P('M19 24 26 31', '', 'stroke="#e5392d" stroke-width="4" stroke-linecap="round"'),
        ph = ink('<rect x="-14" y="-25" width="28" height="50" rx="6" fill="#3a3347"/>') + R(-10, -19, 20, 36, '#cdeffc', 'rx="2"') + C(0, -1, 6, '#e5392d', NO),
        L = [['競選期間', 'purple', ['甲'], '答應 A：當選後推薦兒子上班', '對員工乙說：「我支持你的想法！」', box],
          ['當天夜裡', 'blue', ['乙'], '錄下丙的車，傳給甲', '錄到聲音和晃動，沒有拍到人', ph],
          ['接著', 'coral', ['丙', '丁'], '丙開車追乙，丁一直催', '撞昏路人 B，兩個人都離開', car(0, 2, .56, '#ffd43b')],
          ['半小時後', 'coral', ['丙'], hot('一個人') + '回來，把 B 掩埋', hot('以為') + ' B 死了。B 這時候才真的死亡', tree],
          ['隔天', 'purple', ['甲'], '用電腦合成影片', '打算選前散布，' + hot('還沒') + '散布', pc],
          ['兩天後', 'teal', [], '法醫查出 B 的死因', '是掩埋，不是撞擊', doc]];
      return fig(492, '<path d="M26 30V470" fill="none" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" style="stroke:var(--sub)"/>' + L.map(function (r, i) {
        var y = 41 + i * 82, x = r[2].length === 2 ? 82 : r[2].length ? 50 : 16;
        return '<rect x="3" y="' + (y - 38) + '" width="334" height="75" rx="13" style="fill:var(--' + r[1] + '-b)"/>' + r[2].map(function (n, k) { return pawn(26 + k * 32, y + 8, n === '丁' ? 'amber' : r[1], n); }).join('') +
          T(x, y - 18, r[0], { a: 'start', b: 800, z: 12, c: r[1] }) + T(x, y + 3, r[3], { a: 'start', b: 800, z: 13.5 }) + T(x, y + 24, r[4], { a: 'start', z: 12 }) + put(r[5], 304, y - 1, .9);
      }).join(''));
    },
    /* 114 年第二題：兩件案子，同一條時間線；粗線是緩起訴期間 */
    bag114: function () {
      function bag(x, y, s) { return put(ink(P('M-11 -8C-11 -24 11 -24 11 -8', '', sw(5)) + P('M-17 -9H17L22 18H-22Z', '#ff9eb5') + P('M-18.500 0C-9 6 9 6 18.500 0', '', sw(2.4)) + C(0, 4, 3.4, '#ffd43b', sw(2))), x, y, s); }
      function watch(x, y, s) { return put(ink(P('M-7 -24H7V24H-7Z', '#b9783c') + C(0, 0, 14, '#ffd43b') + C(0, 0, 9, '#fff', sw(2)) + P('M0 -5V0L4 3', '', sw(2.4)) + P('M14 -2h4v4h-4Z', '#ffd43b', sw(2))), x, y, s); }
      function card(x, y, c, a, b, on) { return '<rect x="' + x + '" y="' + (y - 23) + '" width="110" height="46" rx="11" stroke-width="' + (on ? 3 : 2) + '" style="fill:var(--' + c + '-b);stroke:var(--' + c + ')"/>' + T(x + 55, y - 3, a, { b: 800, z: 13, c: on ? c : 'ink' }) + T(x + 55, y + 14, b, { z: 11.5 }); }
      function day(y, t, on) { var w = t.length > 9 ? 100 : 78; return '<rect x="' + (170 - w / 2) + '" y="' + (y - 13) + '" width="' + w + '" height="26" rx="13" stroke-width="2.200" style="fill:var(--card);stroke:var(--' + (on ? 'coral' : 'sub') + ')"/>' + T(170, y + 4.5, t, { b: 800, z: 12, c: on ? 'coral' : 'ink' }); }
      var l = 3, r = 227;
      return fig(486, bag(24, 28, .92) + T(50, 25, '案件 1', { a: 'start', b: 900, z: 14.5, c: 'blue' }) + T(50, 42, '偷名牌包', { a: 'start', b: 800, z: 12.5 }) + watch(250, 28, .92) + T(276, 25, '案件 2', { a: 'start', b: 900, z: 14.5, c: 'purple' }) + T(276, 42, '搶名錶', { a: 'start', b: 800, z: 12.5 }) +
        '<path d="M170 86V428" fill="none" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" style="stroke:var(--sub)"/><path d="M170 140V428" fill="none" stroke-width="13" stroke-linecap="round" style="stroke:var(--teal);opacity:.55"/>' +
        card(l, 86, 'blue', '先扣押', '再叫醒、逮捕甲') + day(86, '113 年 3 月') + card(l, 142, 'blue', '緩起訴開始', '甲要接受治療') + day(142, '4 月 8 日') +
        day(198, '5 月') + card(r, 198, 'purple', '搶名錶', '很便宜賣給丁') + card(l, 256, 'blue', '撤銷緩起訴', '因為又犯了案件 2') + day(256, '6 月') + card(r, 256, 'purple', '被起訴', '沒有聲請沒收') +
        day(314, '114 年 2 月 4 日', 1) + card(r, 314, 'coral', '無罪確定', '監護 5 年、沒收錶', 1) + card(l, 371, 'coral', '起訴案件 1', '還沒有期滿！', 1) + day(371, '2 月 21 日', 1) + card(l, 428, 'blue', '本來的期滿日', '緩起訴到這一天') + day(428, '4 月 7 日') +
        '<path d="M92 468H124" fill="none" stroke-width="13" stroke-linecap="round" style="stroke:var(--teal);opacity:.55"/>' + T(140, 473, '緩起訴期間：1 年', { a: 'start', b: 800, z: 12.5, c: 'teal' }));
    },
    tvote: function () { return tile(put(ink(P('M-30 -2H30V30H-30Z', '#8fc4ff') + P('M-35 -12H35V0H-35Z', '#4f9dff') + P('M-15 -40H15V-8H-15Z', '#fff')) + P('M-8 -27 -2 -20 9 -33', '', 'stroke="#e5392d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"') + P('M-20 -6H20', '', sw(3.6)), 42, 48, .98) + car(92, 58, .44, '#ffd43b')); },
    tbag: function () { return tile(put(ink(P('M-13 -8C-13 -28 13 -28 13 -8', '', sw(5.4)) + P('M-21 -10H21L27 24H-27Z', '#ff9eb5') + P('M-22.500 2C-10 9 10 9 22.500 2', '', sw(2.6)) + C(0, 7, 4, '#ffd43b', sw(2.2))), 42, 48, 1.02) + put(ink(P('M-8 -27H8V27H-8Z', '#b9783c') + C(0, 0, 16, '#ffd43b') + C(0, 0, 10.500, '#fff', sw(2.2)) + P('M0 -6V0L5 3', '', sw(2.6))), 93, 45, 1)); },
    /* 112 年第一題：照時間排，每一件事是誰做的（中性的畫法：只畫告示、門、收銀機、盾牌、麥克風、筆錄） */
    shop112: function () {
      function hot(s) { return '<tspan font-weight="800" style="fill:var(--coral)">' + s + '</tspan>'; }
      var WHO = { '甲': 'coral', '乙': 'blue', '丙': 'teal', '丁': 'purple' },
        sign = ink(P('M-24 -27H24V27H-24Z', '#fff') + P('M-24 -27H24V-11H-24Z', '#ff6f5e')) + '<text x="0" y="-15" text-anchor="middle" font-size="11.500" font-weight="900" fill="#fff">10 點後</text><text x="0" y="8" text-anchor="middle" font-size="17" font-weight="900" fill="' + INK + '">1000</text><text x="0" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="' + INK + '">元以下</text>',
        door = ink(P('M-26 -28H6V28H-26Z', '#8fd0ff') + P('M-20 -21H0V-2H-20Z', '#dff2ff', sw(2.2)) + C(0, 7, 2.6, '#ffd43b', sw(1.8))) + P('M-6 12H25M16 3 25 12 16 21', '', 'stroke="#e5392d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"'),
        till = ink(P('M-5 -29H17V-14H-5Z', '#3a3347') + P('M-19 -15H19L24 4H-24Z', '#8fc4ff') + P('M-27 4H27V26H-27Z', '#4f9dff')) + P('M-12 -9H-6M-1 -9H5M10 -9H16M-14 -2H-7M-1 -2H6M12 -2H18', '', 'stroke="#fff" ' + sw(3.4)) + ink(P('M-9 15H9', '', sw(4))) + '<text x="6" y="-17.500" text-anchor="middle" font-size="10" font-weight="900" fill="#7CFFB2">$0</text>',
        shield = ink(P('M0 -29 25 -20V1C25 16 13 25 0 30C-13 25 -25 16 -25 1V-20Z', '#4fc3a1')) + P('M-11 1 -3 10 12 -9', '', 'stroke="#fff" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"'),
        mic = '<g transform="translate(-4 0) rotate(24)">' + ink(P('M-6 -4H6L4 30H-4Z', '#5b5570') + C(0, -14, 14, '#cfcadd') + P('M-14 -6H14V1H-14Z', '#ff6f5e', sw(2.4))) + P('M-9 -21 8 -21M-12 -14H12', '', sw(1.8)) + '</g>' + P('M15 -26q7 5 8 12M20 -32q9 6 11 16', '', 'stroke="#e5392d" stroke-width="3" stroke-linecap="round"'),
        rec = ink(P('M-20 -28H12L21 -19V28H-20Z', '#fff') + P('M12 -28V-19H21', '#dfe8fb', sw(2.4))) + P('M-12 -14H6M-12 -5H12M-12 18H10', '', 'stroke="#8d86a6" ' + sw(3)) + P('M-12 7H12', '', 'stroke="#e5392d" stroke-width="4" stroke-dasharray="5 4"'),
        L = [['深夜，超商門口', 'amber', ['甲', '乙'], '各帶一把金屬玩具槍', '看到告示：現金很少', sign],
          ['接著', 'blue', ['乙'], '「我不做了」', '告訴甲，然後離開', door],
          ['店裡', 'coral', ['甲'], hot('獨自') + '進去，叫店員丙交錢', '錢' + hot('還沒') + '拿到，又強制猥褻丙', till],
          ['當下', 'teal', ['丙'], '用棒球棍反擊', '甲昏倒，送醫，沒有大礙', shield],
          ['不久以後', 'purple', ['丁'], '只聽路人說，就連線報導', hot('沒有查證') + '，還配上字幕', mic],
          ['看到新聞以後', 'teal', ['丙'], '到警察局說明經過', '有一段是' + hot('假的') + '，比真的更嚴重', rec]];
      return fig(492, '<path d="M26 30V470" fill="none" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" style="stroke:var(--sub)"/>' + L.map(function (r, i) {
        var y = 41 + i * 82, x = r[2].length === 2 ? 82 : 50;
        return '<rect x="3" y="' + (y - 38) + '" width="334" height="75" rx="13" style="fill:var(--' + r[1] + '-b)"/>' + r[2].map(function (n, k) { return pawn(26 + k * 32, y + 8, WHO[n], n); }).join('') +
          T(x, y - 18, r[0], { a: 'start', b: 800, z: 12, c: r[1] }) + T(x, y + 3, r[3], { a: 'start', b: 800, z: 13.5 }) + T(x, y + 24, r[4], { a: 'start', z: 12 }) + put(r[5], 304, y - 1, .9);
      }).join(''));
    },
    /* 112 年第二題：同一個終點，三個起點；長條超過 24 小時的部分塗紅 */
    boss112: function () {
      var H = 9.7, Y0 = 64, yy = function (h) { return Y0 + h * H; }, end = yy(32);
      function ev(h, t, s, hot, two) { var y = yy(h); return C(24, y, 6.5, hot ? '#e5392d' : '#fff', 'style="stroke:var(--ink)" stroke-width="2.400"') + T(38, y + (two ? -3 : 4.5), t, { a: 'start', b: 800, z: 12.5, c: hot ? 'coral' : 'ink' }) + T(two ? 38 : 38 + two0(t), y + (two ? 13 : 4.5), s, { a: 'start', z: 12, b: hot ? 800 : 0, c: hot ? 'coral' : 'ink' }); }
      function two0(t) { return t.replace(/[^\d]/g, '').length * 7.2 + t.replace(/[\d ]/g, '').length * 12.5 + 13; }
      function bar(x, h, name) {
        var y = yy(h), len = 32 - h, ok = len <= 24, cut = yy(h + 24);
        return '<rect x="' + (x - 14) + '" y="' + y + '" width="28" height="' + (end - y) + '" rx="8" stroke-width="2.200" style="fill:var(--teal-b);stroke:var(--' + (ok ? 'teal' : 'coral') + ')"/>' +
          (ok ? '' : '<path d="M' + (x - 13) + ' ' + cut + 'H' + (x + 13) + 'V' + (end - 8) + 'q0 7-7 7H' + (x - 6) + 'q-7 0-7-7Z" style="fill:var(--coral-f)"/><path d="M' + (x - 18) + ' ' + cut + 'H' + (x + 18) + '" stroke-width="2.400" stroke-dasharray="4 3" style="stroke:var(--coral)"/>' + T(x, cut - 6, '24', { b: 800, z: 11.5, c: 'coral' })) +
          T(x, y - 8, name, { b: 800, z: 12, c: ok ? 'teal' : 'coral' }) + T(x, end + 19, len, { b: 900, z: 17, c: ok ? 'teal' : 'coral' }) + T(x, end + 34, '小時', { z: 11.5 }) + T(x, end + 53, ok ? '沒超過' : '超過', { b: 800, z: 12.5, c: ok ? 'teal' : 'coral' });
      }
      return fig(442, '<rect x="3" y="' + (Y0 - 17) + '" width="200" height="' + (16 * H + 17) + '" rx="12" style="fill:var(--blue-b)"/><rect x="3" y="' + (yy(16) + 3) + '" width="200" height="' + (16 * H + 14) + '" rx="12" style="fill:var(--purple-b)"/>' +
        T(8, 20, '發生了什麼', { a: 'start', b: 900, z: 13.5 }) + T(195, yy(6.4), '5 月 27 日', { a: 'end', b: 800, z: 12, c: 'blue' }) + T(277, 20, '從哪裡開始算？', { b: 900, z: 13.5 }) + T(195, yy(21), '5 月 28 日', { a: 'end', b: 800, z: 12, c: 'purple' }) +
        '<path d="M24 ' + Y0 + 'V' + end + '" fill="none" stroke-width="3" style="stroke:var(--sub)"/>' +
        ev(0, '8 點', '搜索，不准離開') + ev(2, '10 點', '搜索完，同意跟去') + ev(11, '19 點', '同意去地檢署') + ev(17, '凌晨 1 點，想回家', '檢察官宣布逮捕', 1, 1) + ev(24, '8 點', '休息後繼續問') + ev(32, '16 點', '聲請羈押', 1) +
        bar(229, 0, '搜索') + bar(272, 2, '同意') + bar(315, 17, '逮捕'));
    },
    tshop: function () { return tile(ink(P('M20 30H100V79H20Z', '#fff') + P('M28 47H56V69H28Z', '#8fd0ff', sw(2.6)) + P('M66 45H90V79H66Z', '#8fc4ff')) + C(70, 63, 2.4, '#ffd43b', sw(1.6)) + ink(P('M14 20H106L110 38H10Z', '#ff6f5e') + P('M28 20 25 38H41L42 20ZM56 20 56 38H72L70 20ZM84 20 88 38H103L98 20Z', '#fff', sw(2))) + '<text x="42" y="64" text-anchor="middle" font-size="17" font-weight="900" fill="' + INK + '">24</text>' + P('M103 4a10 10 0 1 0 9 14a8 8 0 0 1-9-14Z', '#ffd43b', sw(2.4))); },
    tclock: function () { return tile(ink(C(44, 46, 31, '#fff')) + '<path d="M44 46V19A27 27 0 1 1 20.600 59.500Z" fill="#ff9f94"/>' + ink(P('M44 22V27M44 65V70M20 46H25M63 46H68', '', sw(3.4)) + P('M44 46V29M44 46 57 53', '', sw(4.4))) + C(44, 46, 3.6, INK, NO) + boom('24', 97, 57, 28, '#e5392d', 0, 6)); },
    /* 111 年第一題：上面是網路上的事，下面是工廠門口的事 */
    web111: function () {
      function lab(x, y, s, o) { o = o || {}; return T(x, y, s, { a: o.a, b: o.b, z: o.z || 12, c: o.c }); }
      function coin(x, y, r) { return ink(C(x, y, r, '#ffd43b', sw(2.2))) + '<text x="' + x + '" y="' + (y + r * .42) + '" text-anchor="middle" font-size="' + (r * 1.2).toFixed(1) + '" font-weight="900" fill="' + INK + '">幣</text>'; }
      function slot(y, c) { return R(-18, y, 36, 13, '#3a3347', 'rx="3" ' + sw(2)) + C(-10, y + 6.5, 2.4, c, NO) + P('M0 ' + (y + 6.5) + 'H11', '', 'stroke="#8fd0ff" ' + sw(2.4)); }
      function brick(x, y, r) { return put(ink(P('M-8 -5H8V5H-8Z', '#ff8b6b', sw(2.2))), x, y, 1, r); }
      var server = put(ink(R(-26, -34, 52, 68, '#8fc4ff', 'rx="7"') + slot(-27, '#7CFFB2') + slot(-7, '#ffd43b') + slot(13, '#ff6f5e')), 170, 88);
      return fig(404, '<rect x="3" y="3" width="334" height="194" rx="14" style="fill:var(--blue-b)"/><rect x="3" y="205" width="334" height="196" rx="14" style="fill:var(--amber-b)"/>' +
        lab(14, 25, '在網路上', { a: 'start', b: 900, z: 14, c: 'blue' }) + server + lab(170, 141, '賭博網站', { b: 800, z: 13 }) +
        pawn(38, 76, 'amber', '甲') + arrow(60, 74, 138, 82, 'amber') + lab(99, 62, '開網站賺錢') +
        pawn(38, 146, 'blue', '丙') + arrow(60, 140, 138, 106, 'blue') + lab(62, 160, '存 20 萬下注', { a: 'start' }) + lab(14, 187, '還有很多賭客，互相看不到', { a: 'start' }) +
        lab(294, 54, '在網站上班') + pawn(302, 88, 'coral', '乙') + arrow(202, 88, 280, 88, 'coral', 1) + coin(236, 88, 10) + lab(240, 69, '偷偷轉走', { b: 800, c: 'coral' }) + lab(240, 113, '一次一點點') + lab(294, 129, '甲不知道', { b: 800, c: 'coral' }) +
        lab(14, 227, '在工廠門口', { a: 'start', b: 900, z: 14, c: 'amber' }) +
        '<path d="M232 262H334V352H232Z" style="fill:var(--card)"/>' + ink(P('M232 263 260 243V263L288 243V263L316 243V263H334', '#ff9f94', sw(2.6))) + '<path d="M232 263V286M334 263V352" fill="none" stroke-width="3" stroke-linecap="round" style="stroke:var(--ink)"/><path d="M232 292V352" fill="none" stroke-width="2.600" stroke-dasharray="3 7" style="stroke:var(--ink)"/><path d="M10 352H334" fill="none" stroke-width="3" stroke-linecap="round" style="stroke:var(--ink)"/>' +
        lab(285, 279, '睡覺被吵醒') + lab(285, 295, '以為是警察', { b: 800, c: 'purple' }) + pawn(304, 330, 'purple', '丁') +
        pawn(36, 330, 'teal', 'B') + pawn(96, 330, 'teal', 'A') + pawn(172, 330, 'blue', '丙') + brick(203, 336, 24) + brick(211, 317, -30) + P('M196 322 190 326M199 306 194 312', '', 'stroke="#e5392d" stroke-width="2.600" stroke-linecap="round"') +
        '<path d="M284 319Q190 260 114 293" fill="none" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6" style="stroke:var(--coral)"/>' + arrow(118, 291, 103, 301, 'coral') + put(ink(P('M-15 -2.500H15V2.500H-15Z', '#b9c0cc', sw(2.2))), 193, 284, 1, 3) +
        lab(172, 268, '丟鐵條，想打丙', { b: 800, c: 'coral' }) + lab(14, 268, '打中 A，', { a: 'start', b: 800, c: 'coral' }) + lab(14, 285, '送醫後死亡', { a: 'start' }) +
        lab(14, 373, '丙、A、B：叫罵、丟磚塊，準備衝進去', { a: 'start' }) + lab(14, 391, '馬路旁邊，沒有人車經過', { a: 'start', b: 800 }));
    },
    /* 111 年第二題：兩個案子左右對照，被告和證人剛好相反，法官是同一位 */
    deed111: function () {
      function row(x, y, c, n, a, b) { return pawn(x + 25, y, c, n) + T(x + 49, y - 8, a, { a: 'start', b: 800, z: 13 }) + T(x + 49, y + 11, b, { a: 'start', z: 12 }); }
      function hot(s) { return '<tspan font-weight="800" style="fill:var(--coral)">' + s + '</tspan>'; }
      var deed = ink(P('M-20 -26H13L22 -17V26H-20Z', '#fff') + P('M13 -26V-17H22', '#dfe8fb', sw(2.4))) + P('M-12 -13H7M-12 -4H13M-12 5H2', '', 'stroke="#8d86a6" ' + sw(3)) + '<circle cx="9" cy="13" r="9.500" fill="none" stroke="#e5392d" stroke-width="2.600"/><text x="9" y="17.200" text-anchor="middle" font-size="11.500" font-weight="900" fill="#e5392d">假</text>',
        L = 3, M = 174;
      return fig(352, '<rect x="3" y="3" width="334" height="68" rx="14" style="fill:var(--teal-b)"/>' + pawn(30, 42, 'teal', 'A') + T(56, 31, '甲的爸爸，被騙 120 萬元', { a: 'start', b: 800, z: 13 }) + T(56, 52, hot('只告了甲') + '，後來撤回告訴', { a: 'start', z: 12.5 }) + put(deed, 304, 37, .96) +
        '<rect x="' + L + '" y="79" width="163" height="224" rx="14" style="fill:var(--blue-b)"/><rect x="' + M + '" y="79" width="163" height="224" rx="14" style="fill:var(--amber-b)"/>' +
        T(L + 81, 101, '甲案', { b: 900, z: 15, c: 'blue' }) + T(M + 81, 101, '乙案', { b: 900, z: 15, c: 'amber' }) +
        row(L, 137, 'coral', '甲', '被告：甲', '已經認罪') + row(L, 202, 'blue', '乙', '證人：乙', '「我沒有參與」') + row(L, 267, 'purple', 'X', '審判長：X', '不相信乙') +
        row(M, 137, 'blue', '乙', '被告：乙', '證據和甲案一樣') + row(M, 202, 'coral', '甲', '證人：甲', '突然改口') + row(M, 267, 'purple', 'X', '第二審：X', '受命法官') +
        '<path d="M28 296V316Q28 326 38 326H189Q199 326 199 316V296" fill="none" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round" style="stroke:var(--purple)"/><rect x="66" y="313" width="95" height="26" rx="13" stroke-width="2" style="fill:var(--card);stroke:var(--purple)"/>' + T(113, 330.5, '同一位法官', { b: 800, z: 13, c: 'purple' }));
    },
    tweb: function () { return tile(ink(P('M14 12H82V58H14Z', '#3a3347') + P('M20 18H76V52H20Z', '#8fd0ff', sw(2)) + P('M6 60H90L84 71H12Z', '#cfcadd')) + put(ink(P('M-13 -13H13V13H-13Z', '#fff')) + C(-6, -6, 2.6, '#e5392d', NO) + C(6, 6, 2.6, INK, NO) + C(6, -6, 2.6, INK, NO) + C(-6, 6, 2.6, INK, NO) + C(0, 0, 2.6, INK, NO), 48, 35, .92, 14) + ink(C(97, 40, 15, '#ffd43b')) + '<text x="97" y="46" text-anchor="middle" font-size="17" font-weight="900" fill="' + INK + '">幣</text>'); },
    tdeed: function () { return tile(put(ink(P('M-27 -34H17L29 -22V34H-27Z', '#fff') + P('M17 -34V-22H29', '#dfe8fb', sw(2.4))) + P('M-17 -18H9M-17 -7H18M-17 4H2', '', 'stroke="#8d86a6" ' + sw(3.4)), 44, 43, 1) + '<circle cx="62" cy="56" r="15" fill="#fff" stroke="#e5392d" stroke-width="4"/><text x="62" y="62.500" text-anchor="middle" font-size="18" font-weight="900" fill="#e5392d">假</text>' + ink(P('M88 66V44L101 32 114 44V66Z', '#ffc48a') + P('M84 46 101 30 118 46', '', sw(4)) + P('M97 66V55H105V66Z', '#8fc4ff', sw(2.4)))); },
    /* 113 年第一題：一件事一列，右邊看甲、乙、丙誰有份（中性的畫法：只用小圖示，不畫侵害的經過） */
    villa113: function () {
      var X = [226, 268, 310], WHO = [['甲', 'coral'], ['乙', 'blue'], ['丙', 'teal']];
      function yes(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="12" stroke="' + INK + '" stroke-width="2.200" style="fill:' + (c ? 'var(--' + c + '-f)' : '#6b6580') + '"/>' + P('M' + (x - 5.5) + ' ' + (y + .5) + 'l4 4.500 7-9', '', 'stroke="#fff" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"'); }
      function ask(x, y) { return C(x, y, 12, '#ffd43b', sw(2.2)) + '<text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-size="17" font-weight="900" fill="' + INK + '">?</text>'; }
      function no(x, y) { return '<path d="M' + (x - 6) + ' ' + y + 'H' + (x + 6) + '" fill="none" stroke-width="3" stroke-linecap="round" style="stroke:var(--sub)"/>'; }
      var wall = ink(P('M-24 -6H24V24H-24Z', '#ffb59e') + P('M-24 4H24M-24 14H24M-8 -6V4M8 -6V4M-16 4V14M0 4V14M16 4V14M-8 14V24M8 14V24', '', sw(2))) + P('M10 -29a9.500 9.500 0 1 0 9 13a7.500 7.500 0 0 1-9-13Z', '#ffd43b', sw(2.4)),
        knife = ink(P('M-27 -9H5V9H-15C-22 9 -27 0 -27 -9Z', '#dfe8fb') + P('M5 -8H24C28 -8 28 5 24 5H5Z', '#b9783c')) + C(12, -1.5, 1.8, INK, NO) + C(20, -1.5, 1.8, INK, NO),
        knot = 'M-25 14C-12 -20 4 -20 5 0C6 16 -13 16 -9 -1C-5 -18 14 -18 25 14',
        rope = P(knot, '', 'stroke="' + INK + '" stroke-width="11" stroke-linecap="round"') + P(knot, '', 'stroke="#e0a45c" stroke-width="6" stroke-linecap="round"'),
        door = ink(P('M-18 -28H18V28H-18Z', '#c98b5a') + P('M-11 -20H11V-4H-11ZM-11 5H11V20H-11Z', '#e6b588', sw(2.2)) + C(12.5, 1, 2.8, '#ffd43b', sw(1.8))),
        band = '<g transform="rotate(-32)">' + ink(R(-28, -11, 56, 22, '#ffd9a8', 'rx="11"') + R(-10, -11, 20, 22, '#fff', sw(2.2))) + C(-19, 0, 1.6, INK, NO) + C(19, 0, 1.6, INK, NO) + C(-4, 0, 1.4, INK, NO) + C(4, 0, 1.4, INK, NO) + '</g>',
        lock = ink(P('M-11 -3V-13C-11 -29 11 -29 11 -13V-3', '', sw(5.4)) + R(-19, -4, 38, 29, '#ffd43b', 'rx="6"')) + C(0, 8, 4, INK, NO) + P('M0 9V16', '', sw(4)),
        L = [['amber', wall, '翻牆進去，找東西', '丙在外面把風', 2, 2, 1], ['blue', knife, '拿刀逼人交錢', '乙沒出聲，收下東西', 2, 1, 0], ['blue', rope, '綁住 A、B', '不讓他們報警', 2, 2, 0],
          ['blue', door, '侵害 B', '乙阻止，被甲打傷', 2, 1, 0], ['blue', band, '砍傷 A 的手', '後來恢復六、七成', 2, 0, 0], ['blue', lock, '鎖上房門，離開', '三個人分頭走', 2, 2, 0], ['coral', '', '離開後，自己折返放火', '這時候 A、B 已經走了', 2, 0, 0]];
      return fig(482, T(12, 24, '發生了什麼', { a: 'start', b: 900, z: 14 }) + T(12, 42, '照時間排', { a: 'start', z: 12, c: 'sub' }) + WHO.map(function (w, i) { return pawn(X[i], 26, w[1], w[0]); }).join('') +
        L.map(function (r, i) {
          var y = 80 + i * 55 + (i === 6 ? 6 : 0);
          return '<rect x="3" y="' + (y - 25) + '" width="334" height="50" rx="12" style="fill:var(--' + r[0] + '-b)"/>' + (r[1] ? put(r[1], 27, y, .62) : K.flame(27, y + 1, .62)) +
            T(50, y - 4, r[2], { a: 'start', b: 800, z: 13 }) + T(50, y + 14, r[3], { a: 'start', z: 12 }) +
            X.map(function (x, k) { return [no, ask, yes][r[4 + k]](x, y, WHO[k][1]); }).join('');
        }).join('') +
        yes(24, 466) + T(41, 470.5, '有份', { a: 'start', z: 12.5 }) + ask(104, 466) + T(121, 470.5, '要討論', { a: 'start', z: 12.5 }) + no(196, 466) + T(210, 470.5, '不用負責', { a: 'start', z: 12.5 }));
    },
    /* 113 年第二題：三個畫面，對到三個問題。綠色是警察、檢察官，紫色是律師 */
    trap113: function () {
      function pill(y, s, c) { return '<rect x="268" y="' + y + '" width="60" height="23" rx="11.500" stroke-width="2" style="fill:var(--card);stroke:var(--' + c + ')"/>' + T(298, y + 16, s, { b: 800, z: 12.5, c: c }); }
      function box(y, h, c, t, n) { return '<rect x="3" y="' + y + '" width="334" height="' + h + '" rx="14" style="fill:var(--' + c + '-b)"/>' + T(14, y + 23, t, { a: 'start', b: 900, z: 14, c: c }) + pill(y + 7, n, c); }
      var phones = P('M-20 4C-20 -28 20 -28 20 4', '', 'stroke="' + INK + '" stroke-width="5" stroke-linecap="round"') + ink(R(-27, 0, 13, 22, '#4fc3a1', 'rx="5"') + R(14, 0, 13, 22, '#4fc3a1', 'rx="5"'));
      return fig(418, box(3, 142, 'amber', '警察叫甲打電話', '問題 2') +
        pawn(32, 80, 'teal', 'A') + arrow(53, 78, 88, 78, 'teal') + T(71, 65, '比手勢', { z: 12 }) + pawn(110, 80, 'coral', '甲') + arrow(132, 80, 283, 80, 'coral', 1) + pawn(306, 80, 'blue', '乙') +
        T(208, 68, '「很急，出 10 倍價錢」', { b: 800, z: 12, c: 'coral' }) + T(208, 100, '「只有自己要用的」', { b: 800, z: 12, c: 'blue' }) +
        T(14, 132, '乙最後答應了，帶著 5 小包來，被逮捕', { a: 'start', z: 12.5 }) +
        box(153, 142, 'blue', '甲：說了，又不說', '問題 1') + '<path d="M170 186V287" fill="none" stroke-width="2" stroke-dasharray="3 6" stroke-linecap="round" style="stroke:var(--sub)"/>' +
        T(14, 197, '偵查中', { a: 'start', b: 800, z: 12.5 }) + pawn(38, 236, 'teal', 'B') + arrow(59, 234, 97, 234, 'teal') + T(78, 222, '問', { z: 12 }) + pawn(120, 236, 'coral', '甲') + T(14, 273, '甲都說了', { a: 'start', z: 12.5 }) + T(14, 289, '乙沒有機會問', { a: 'start', b: 800, z: 12.5, c: 'coral' }) +
        T(182, 197, '法庭上', { a: 'start', b: 800, z: 12.5 }) + pawn(206, 236, 'purple', 'X') + arrow(227, 234, 265, 234, 'purple') + T(246, 222, '問', { z: 12 }) + pawn(288, 236, 'coral', '甲') + T(182, 273, 'X 是乙的辯護人', { a: 'start', z: 12.5 }) + T(182, 289, '甲：「不想回答」', { a: 'start', b: 800, z: 12.5, c: 'coral' }) +
        box(303, 112, 'purple', '合法監聽，聽到什麼？', '問題 3') + pawn(32, 374, 'coral', '甲') + pawn(308, 374, 'purple', 'Y') + arrow(54, 366, 286, 366, 'purple', 1) + T(170, 355, '「我的案子，該怎麼辦？」', { b: 800, z: 12.5 }) + put(phones, 116, 388, .56) + T(138, 397, '警察也聽到了', { a: 'start', b: 800, z: 12.5, c: 'coral' }));
    },
    tvilla: function () { return tile(put(ink(P('M-29 28V-4L0 -28 29 -4V28Z', '#ffe9b0') + P('M-37 0 0 -31 37 0', '', sw(5.4)) + P('M-7 28V9H7V28Z', '#b9783c', sw(2.6)) + P('M-22 3H-12V13H-22ZM12 3H22V13H12Z', '#8fd0ff', sw(2.4))), 45, 47, .98) + P('M95 11a10 10 0 1 0 10 14a8 8 0 0 1-10-14Z', '#ffd43b', sw(2.6)) + put(ink(P('M-11 -3V-13C-11 -29 11 -29 11 -13V-3', '', sw(5.4)) + R(-19, -4, 38, 29, '#ff8b6b', 'rx="6"')) + C(0, 8, 4, INK, NO) + P('M0 9V16', '', sw(4)), 97, 62, .7)); },
    ttrap: function () { return tile(put(ink(R(-17, -33, 34, 66, '#3a3347', 'rx="8"') + R(-12, -25, 24, 45, '#8fd0ff', 'rx="2"') + C(0, 26, 2.6, '#fff', NO)) + P('M-6 -13C-6 -4 0 4 8 6M3 -10q6 1 6 7M4 -17q12 1 12 13', '', 'stroke="#fff" stroke-width="3" stroke-linecap="round"'), 36, 46, .98, -8) + boom('×10', 88, 58, 27, '#e5392d', 0, 6)); },
    tdrone: function () { return tile(P('M44 38 34 53M58 40 62 53', '', 'stroke="#e5392d" stroke-width="2.600" stroke-dasharray="4 5"') + drone(50, 24, 1.02) + K.scooter(52, 59, .48) + K.burst(98, 50, 18, 10, 9, '#ffe45c', 8) + boom('!', 98, 58, 19, '#e5392d', 0, 5)); },
    tdog: function () { return tile(K.flame(94, 45, .95) + K.pup(42, 46, .88)); },

    /* ──────── 目錄小圖（2～11 章） ──────── */
    t2: function () { return tile(ink(P('M-6 24H52C62 24 68 30 68 40V50H50V42H-6Z', '#c9d6f2') + P('M30 24V12M18 12H42', '', sw(7)) + P('M46 50h26v7H46Z', '#8fa6d8')) + boom('§', 59, 80, 26, '#ff6f5e', 0, 6)); },
    t3: function () { return tile(ink(P('M60 4 76 30H44Z', '#ff6f5e') + P('M42 33H78L92 56H28Z', '#ffd43b') + P('M26 59H94L109 82H11Z', '#6fb7ff')) + '<g font-weight="900" text-anchor="middle" fill="' + INK + '"><text x="60" y="25" font-size="10">憲</text><text x="60" y="50" font-size="13">法律</text><text x="60" y="76" font-size="13">命令</text></g>'); },
    t4: function () { return tile(ink(P('M26 14H94V80H26Z', '#fff') + P('M26 14H94V34H26Z', '#ff6f5e') + P('M42 6V20M78 6V20', '', sw(5))) + '<text x="60" y="66" text-anchor="middle" font-size="23" font-weight="900" fill="' + INK + '">明天</text>'); },
    t5: function () { return tile(K.burst(92, 34, 25, 15, 9, '#ffe45c', 8) + car(50, 58, 1, '#4f9dff') + '<text x="92" y="43" text-anchor="middle" font-size="25" font-weight="900" fill="#e5392d">!</text>'); },
    t6: function () { return tile(K.burst(60, 34, 27, 16, 10, '#ffe45c', 0) + glove(29, 48, .88, '#ff5a4d', 78) + put(K.flip(glove(0, 0, .88, '#4f9dff', 78)), 91, 48)); },
    t7: function () { return tile(ink(C(60, 42, 34, '#fff', 'stroke-width="13"') + C(60, 42, 34, 'none', 'stroke="#ff4d40" stroke-width="8"')) + ink(P('M42 34H76C76 48 68 53 58 53S42 46 42 34Z', '#8fd0ff', sw(2.8)) + P('M58 34V20C69 20 76 26 76 34Z', '#ffd43b', sw(2.8)) + P('M42 34 33 25', '', sw(4)) + C(50, 60, 4.8, '#fff', sw(2.6)) + C(67, 60, 4.8, '#fff', sw(2.6)))); },
    t8: function () { return tile(bubble(6, 6, 50, 42, '得', '#ffe45c', 1) + bubble(62, 30, 50, 42, '應', '#9fe8cb', 0)); },
    t9: function () { return tile(put(ink(P('M-22 -38H22C26 -38 28 -36 28 -32V32C28 36 26 38 22 38H-22C-26 38 -28 36 -28 32V-32C-28 -36 -26 -38 -22 -38Z', INK) + P('M-22 -30H22V26H-22Z', '#a8d8ff', sw(2)) + C(0, 32, 1.6, '#fff', NO)) + boom('17', 0, 8, 28, '#fff', 0, 6), 60, 42, 1, 8)); },
    t10: function () { return tile(court(60, 46, 1.24)); },
    t11: function () { return tile(put(ink(P('M-30 -36H30V32L20 38 10 32 0 38 -10 32 -20 38 -30 32Z', '#fff') + P('M-30 -36H30V-18H-30Z', '#ff6f5e') + P('M-19 -8h38M-19 1h26', '', 'stroke="#8d86a6" ' + sw(3)) + P('M-7 13v4M7 13v4M-6 25q6-6 12 0', '', sw(2.8))) + '<text x="0" y="-22" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">罰單</text>', 60, 42, 1, -7)); }
  };

  window.FIGS = { draw: function (n) { return F[n] ? F[n]() : ''; }, court: court };
})();
