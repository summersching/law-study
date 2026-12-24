/* figs.js — 每一章的漫畫格、封面、圖解（全部自己用 SVG 畫；角色和道具在 cast.js）
   ------------------------------------------------------------------
   FIGS.draw(名稱)    回傳一張 <svg>
     法學入門第 1 章：cover1 封面、c1a～c1f 六格漫畫、relation 人物關係圖、venn 圖解、hold 三種犯罪、essay1 申論題的圖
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
      function face(w, x, y) { return K.avatar(w).replace('class="av"', 'x="' + (x - 27) + '" y="' + (y - 27) + '" width="54" height="54"'); }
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
