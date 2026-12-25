/* figs.js — 每一章的漫畫格、封面、圖解（全部自己用 SVG 畫；角色和道具在 cast.js）
   ------------------------------------------------------------------
   FIGS.draw(名稱)    回傳一張 <svg>
     法學入門第 1 章：cover1 封面、c1a～c1f 六格漫畫、relation 人物關係圖、venn 圖解、hold 三種犯罪、essay1 申論題的圖
     法學入門第 2 章：cover2 封面、c2a～c2f 六格漫畫、relation2 人物關係圖、sources 法源、doors 三道門、similar 找最像的、essay2 申論題的圖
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
