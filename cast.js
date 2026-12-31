/* cast.js — 漫畫的角色和道具（全部自己用 SVG 畫，之後每一章都可以重複用）
   ------------------------------------------------------------------
   主角「獬獬」：獬豸（ㄒㄧㄝˋ ㄓˋ），古代傳說裡會用角頂理虧那一方的獨角神獸。名字唸起來像「謝謝」。
     CAST.xie({ f:表情, p:動作 })          整隻（一張獨立的 <svg>）
       f：smile 微笑 stern 認真 happy 開心 wow 驚訝 smug 得意 cold 發抖 sleep 睡著
       p：sit 坐著 stop 舉手喊停 corn 抱爆米花 book 翻書 lens 拿放大鏡 exam 綁頭帶 stamp 拿印章 cold 圍圍巾 peek 只露出頭和手
     CAST.xieG({…})                        同上，但只有內容（放進別的圖裡用）
     CAST.butt()                           低頭用角頂（答錯時出現）
     CAST.charge()                         低頭用角往右頂（內容，放進漫畫格）
     CAST.nap()                            趴著睡覺
   人物（原創）：an 小安、zhe 阿哲、qing 小晴；配角：staff 站務人員、owner 失主、shop 店家老闆、mom 媽媽、boss 飲料店店長、guard 公園管理員
     CAST.kid('an', { f:表情, arm:動作 })   上半身（內容），頭的中心在 (0,0)，身體到 y=97
       f：smile wow grin greedy worry calm shock angry　arm：none point three up think　m:1 左右相反　hat:顏色 戴安全帽
     CAST.avatar('an')                     圓形頭像（<svg>）；'xie' 是獬獬
   道具：wallet 錢包、wallet2 打開的錢包、bill 鈔票、idcard 證件、bench 長椅、cam 相機、lawbook 六法、scooter 機車（車頭朝右）、
         dino 恐龍抱枕（臉朝右）、carton 打開的紙箱、notice 貼著膠帶的公告、phone 手機（裡面可以放圖）、
         guitar 電吉他（琴頸朝上）、clock 時鐘、sheet 一張文件、fw 煙火、hat 派對帽（和人物放在同一組）、
         cart 豆花三輪車（車頭朝左）、bowl 豆花碗、env 信封、lamp 紅綠燈、sling 手臂吊帶（和人物放在同一組）、
         tea 珍珠奶茶、tome 法律書、mitt 拳套、boxer 戴拳套的法律書、
         nocar 禁止車輛的牌子、pram 嬰兒車（寶寶豆豆）、kick 電動滑板車、ambu 救護車、horse 馬、bike 腳踏車（或微型電動二輪車）、sweep 掃地機器人、
         boom 漫畫大字、burst 爆炸框、rays 放射線、speed 速度線、tone 網點
   外框一律深墨色 INK；整隻獬獬有白色貼紙邊（law.css 的 .stk），深色主題也看得清楚。 */
(function () {
  'use strict';
  var INK = '#1f1b2e', SKIN = '#ffdcb8', SKIN2 = '#f6bf92', BLUSH = '#ff8f7a';
  var FUR = '#3cc7bb', MANE = '#0f7f8e', CREAM = '#fff4d9', GOLD = '#ffc933', RED = '#e5392d';
  var uid = 0;

  function ink(inner, w) { return '<g stroke="' + INK + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round" stroke-linecap="round">' + inner + '</g>'; }
  function P(d, fill, extra) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (extra ? ' ' + extra : '') + '/>'; }
  function C(x, y, r, fill, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (extra ? ' ' + extra : '') + '/>'; }
  function E(x, y, rx, ry, fill, extra) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' + (extra ? ' ' + extra : '') + '/>'; }
  function put(inner, x, y, s, r) { return '<g transform="translate(' + x + ' ' + y + ')' + (r ? ' rotate(' + r + ')' : '') + (s != null && s !== 1 ? ' scale(' + s + ')' : '') + '">' + inner + '</g>'; }
  function flip(inner) { return '<g transform="scale(-1 1)">' + inner + '</g>'; }
  var NO = 'stroke="none"';
  function sw(n) { return 'stroke-width="' + n + '"'; }
  /* 手臂、尾巴：先畫粗的墨線，再畫細一點的顏色 */
  function limb(d, w, color) {
    return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w + 6) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /* 漫畫大字：先描墨邊再填色 */
  function boom(t, x, y, size, fill, rot, w) {
    return '<text transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ')" text-anchor="middle" font-size="' + size + '" font-weight="900" fill="' + (fill || '#fff') + '" stroke="' + INK +
      '" stroke-width="' + (w || (size * .2).toFixed(1)) + '" stroke-linejoin="round" paint-order="stroke">' + t + '</text>';
  }

  /* ════════ 獬獬 ════════ */
  function xEye(x, dx, dy, k) {
    k = k || 1; dx = dx || 0; dy = dy || 0;
    return E(x, -5, 9 * k, 10 * k, '#fff', sw(2.4)) + C(x + dx, -4 + dy, 5 * k, INK, NO) + C(x + dx + 1.8, -6 + dy, 1.8 * k, '#fff', NO);
  }
  /* 每種表情：眼睛、眉毛、嘴巴 */
  var XF = {
    smile: function () { return [xEye(-15, 1) + xEye(15, -1), 'M-24 -21Q-17 -25 -9 -21M24 -21Q17 -25 9 -21', P('M0 13v4M-10 17c2 5 8 5 10 0 2 5 8 5 10 0', '', sw(2.6))]; },
    happy: function () { return [P('M-23 -3Q-15 -13 -7 -3M7 -3Q15 -13 23 -3', '', sw(3.6)), 'M-25 -20Q-17 -25 -9 -21M25 -20Q17 -25 9 -21', P('M-9 15c2 11 16 11 18 0Z', '#b8322a', sw(2.6))]; },
    stern: function () { return [xEye(-15, 2) + xEye(15, -2), 'M-27 -23L-8 -16M27 -23L8 -16', P('M0 13v3M-9 21Q0 15 9 21', '', sw(2.6))]; },
    wow: function () { return [xEye(-15, 0, 0, 1.12) + xEye(15, 0, 0, 1.12), 'M-25 -23Q-17 -29 -9 -25M25 -23Q17 -29 9 -25', E(0, 20, 5.5, 6.5, '#b8322a', sw(2.6))]; },
    smug: function () { return [xEye(-15, 3) + xEye(15, 3) + P('M-25 -6C-25 -17 -5 -17 -5 -6ZM5 -6C5 -17 25 -17 25 -6Z', FUR, sw(2.4)), 'M-25 -20L-9 -19M25 -26Q17 -29 9 -23', P('M0 13v3M-8 17Q4 23 11 14', '', sw(2.6))]; },
    cold: function () { return [P('M-22 -11L-10 -5L-22 1M22 -11L10 -5L22 1', '', sw(3.4)), '', P('M-11 19l4-4 4 4 3-4 4 4 4-4 3 4', '', sw(2.6))]; },
    sleep: function () { return [P('M-23 -6Q-15 3 -7 -6M7 -6Q15 3 23 -6', '', sw(3.6)), '', P('M0 13v3M-6 18Q0 22 6 18', '', sw(2.6))]; }
  };
  function xHead(f, band) {
    var i, a, m = '', q = (XF[f] || XF.smile)(), cheek = f === 'cold' ? '#7fb8ff' : BLUSH;
    for (i = 0; i < 12; i++) { a = (i * 30 + 15) * Math.PI / 180; m += C((Math.cos(a) * 37).toFixed(1), (Math.sin(a) * 33 + 1).toFixed(1), 13, MANE); }
    return ink(m + E(0, 1, 38, 34, MANE, NO) +
      P('M-30 -14C-46 -27 -62 -19 -65 -5 -54 4 -40 4 -31 -1Z', FUR) + P('M-38 -10C-46 -16 -54 -13 -57 -6 -50 -2 -44 -2 -38 -4Z', '#ffb3a2', NO) +
      P('M30 -14C46 -27 62 -19 65 -5 54 4 40 4 31 -1Z', FUR) + P('M38 -10C46 -16 54 -13 57 -6 50 -2 44 -2 38 -4Z', '#ffb3a2', NO) +
      P('M-34 -3C-34 -28 -17 -36 0 -36S34 -28 34 -3C34 21 20 33 0 33S-34 21 -34 -3Z', FUR) +
      E(0, 17, 21, 14, CREAM) + P('M-10 5C-10 0 10 0 10 5 10 10 4 13 0 13S-10 10 -10 5Z', INK, NO) + E(-3, 5, 3, 1.5, '#fff', NO + ' opacity=".55"') + q[2] +
      E(-27, 9, 5.5, 3.6, cheek, NO) + E(27, 9, 5.5, 3.6, cheek, NO) + q[0] + (q[1] ? P(q[1], '', sw(4.4)) : '') + (band || '') +
      P('M-10 -31C-10 -46 -5 -60 5 -71 9 -58 12 -46 10 -31 5 -26 -5 -26 -10 -31Z', GOLD) + P('M-8 -41Q2 -36 10 -42M-5 -52Q2 -48 8 -53', '', sw(2.2)) + P('M-5 -34C-5 -44 -2 -52 2 -58', '', 'stroke="#fff" ' + sw(2.6) + ' opacity=".7"') +
      P('M-19 -34C-24 -42 -15 -46 -11 -39M19 -34C24 -42 15 -46 11 -39', MANE, sw(2.6)));
  }
  function paw(x, y, r, open) {
    return C(x, y, r, FUR) + (open
      ? E(x, y + 3, r * .46, r * .38, '#ffb3a2', NO) + C(x - r * .5, y - r * .28, r * .2, '#ffb3a2', NO) + C(x, y - r * .52, r * .2, '#ffb3a2', NO) + C(x + r * .5, y - r * .28, r * .2, '#ffb3a2', NO)
      : P('M' + (x - 4) + ' ' + (y + r - 5.5) + 'v3.5M' + x + ' ' + (y + r - 5) + 'v4M' + (x + 4) + ' ' + (y + r - 5.5) + 'v3.5', '', sw(2)));
  }
  function xBody(plain) {
    return limb('M26 74C46 78 54 66 50 50', 8, FUR) + ink(
      P('M50 56C38 50 40 36 52 26 53 34 60 34 62 28 68 40 64 54 50 56Z', '#ff9f2e') +
      P('M-25 28C-34 48 -37 68 -31 84-16 91 16 91 31 84 37 68 34 48 25 28Z', FUR) +
      P('M0 28C10 34 20 44 25 54 20 70 10 79 0 84-10 79 -20 70 -25 54-20 44 -10 34 0 28Z', RED) + P('M0 34C8 39 15 46 19 54 15 66 8 73 0 77-8 73 -15 66 -19 54-15 46 -8 39 0 34Z', '', 'stroke="#ffd76a" ' + sw(1.8)) +
      E(-20, 86, 15, 9.5, FUR) + E(20, 86, 15, 9.5, FUR) + P('M-27 81v5M-20 80v6M-13 81v5M27 81v5M20 80v6M13 81v5', '', sw(2))) +
      (plain ? '' : '<text x="0" y="63" text-anchor="middle" font-size="22" font-weight="900" fill="#ffe59a">法</text>');
  }
  /* 每種動作：前面的手和道具 */
  var REST = ink(paw(-31, 58, 10));
  var XP = {
    sit: function () { return REST + ink(paw(31, 58, 10)); },
    stop: function () { return REST + limb('M27 42C42 44 50 32 52 16', 12, FUR) + ink(paw(53, 6, 14, 1)); },
    corn: function () {
      return ink([[-17, 44, 8], [-6, 38, 9], [7, 38, 9], [18, 44, 8], [0, 46, 9]].map(function (q) { return C(q[0], q[1], q[2], '#fff3c4', sw(2.4)); }).join('') + P('M-26 48H26L20 86H-20Z', '#fff') + P('M-26 48H-15L-12.5 86H-20ZM-5 48H5L4 86H-4ZM15 48H26L20 86H12.500Z', RED, NO) + P('M-26 48H26L20 86H-20Z', '', '') + paw(-28, 64, 10) + paw(28, 64, 10));
    },
    book: function () {
      return ink(P('M-44 48C-30 42 -12 44 0 52 12 44 30 42 44 48V84C30 78 12 80 0 88-12 80 -30 78 -44 84Z', RED) + P('M-39 46C-27 41 -11 43 0 50V82C-11 75 -27 73 -39 78Z', '#fffdf4') + P('M39 46C27 41 11 43 0 50V82C11 75 27 73 39 78Z', '#fffdf4') +
        P('M-32 53c8-2 17-1 25 3M-32 61c8-2 17-1 25 3M-32 69c8-2 17-1 25 3M32 53c-8-2-17-1-25 3M32 61c-8-2-17-1-25 3M32 69c-8-2-17-1-25 3', '', sw(1.8) + ' stroke="#8d86a6"') + paw(-43, 68, 9.5) + paw(43, 68, 9.5));
    },
    lens: function () {
      return REST + ink(P('M27 13L42 36', '', sw(9)) + P('M27 13L42 36', '', 'stroke="#ff9f2e" ' + sw(3.6)) + C(16, -4, 19, '#dff4ff') + E(16, -4, 13, 14, '#fff', sw(2.4)) + C(14, -3, 7.5, INK, NO) + C(17, -6, 2.8, '#fff', NO) +
        P('M4 -13C7 -18 11 -20 15 -20', '', 'stroke="#fff" ' + sw(2.6)) + C(16, -4, 19, 'none', sw(5))) + limb('M28 46C38 50 44 48 44 42', 11, FUR) + ink(paw(43, 38, 9.5));
    },
    exam: function () {
      return REST + limb('M27 44C40 46 46 38 47 26', 12, FUR) + put(ink(P('M-4 -30 0 -40 4 -30V16H-4Z', GOLD, sw(2.6)) + P('M-4 -30 0 -40 4 -30Z', '#fff', sw(2.4)) + P('M-4 11h8v6h-8Z', '#ff8f7a', sw(2.4))), 50, 18, 1, 14) + ink(paw(48, 18, 11));
    },
    stamp: function () {
      return REST + limb('M27 42C44 44 58 34 58 12', 12, FUR) + put(ink(C(0, -23, 7, '#b26a35') + P('M-5 -18h10l3 14h-16Z', '#b26a35') + P('M-16 -4h32v12h-32Z', '#8a4b20') + P('M-16 8h32v6h-32Z', RED)), 56, 3, 1.3, 14) + ink(paw(53, -8, 10));
    },
    box: function () {   /* 扛紙箱搬家：箱子裡是筆記本、印章和一張考卷 */
      return ink(P('M-31 44H31L38 56H-38Z', '#7d5230') + put(P('M-9 -20H9V14H-9Z', '#3f86f4') + P('M-4 -20V14', '', sw(2.4)), -17, 42, 1, -9) + put(P('M-10 -18H10V14H-10Z', '#fff') + P('M-5 -10h10M-5 -3h10', '', sw(2)), 4, 40, 1, 5) + C(23, 33, 6.500, '#b26a35') + P('M20 38h6l2 12h-10Z', '#b26a35') +
        P('M-40 52H40V88H-40Z', '#d99e5f') + P('M-7 52H7V63H-7Z', '#f6d9a8', sw(2.2)) + paw(-41, 70, 10) + paw(41, 70, 10)) + '<text x="0" y="81" text-anchor="middle" font-size="17" font-weight="900" fill="' + INK + '">紀錄</text>';
    },
    cold: function () {
      return ink(P('M-31 25C-18 36 18 36 31 25L34 38C20 50 -20 50 -34 38Z', '#ff6f5e') + P('M12 42L30 40 33 74 17 76Z', '#ff6f5e') + P('M14 54l17-2M15.5 64l17-2', '', 'stroke="#fff" ' + sw(3)) + paw(-15, 62, 10) + paw(4, 66, 10));
    }
  };
  var BAND = P('M-34 -11C-20 -21 20 -21 34 -11L36 -23C20 -34 -20 -34 -36 -23Z', RED, sw(2.6)) + P('M-36 -18L-57 -31 -54 -20 -64 -14 -38 -12Z', RED, sw(2.6)) + P('M-31 -15C-26 -20 -20 -23 -14 -24', '', 'stroke="#fff" ' + sw(2.4) + ' opacity=".65"');
  function xieG(o) {
    o = o || {};
    var f = o.f || 'smile', p = o.p || 'sit';
    if (p === 'peek') return xHead(f) + ink(paw(-42, 36, 11) + paw(42, 36, 11));
    return xBody(p === 'cold') + xHead(f, p === 'exam' ? BAND : '') + (XP[p] || XP.sit)();
  }
  function svg(vb, inner, cls) { return '<svg class="' + cls + '" viewBox="' + vb + '" aria-hidden="true" focusable="false">' + inner + '</svg>'; }
  function xie(o, cls) { return svg(o && o.p === 'peek' ? '-70 -76 140 126' : '-72 -76 150 176', xieG(o), 'stk ' + (cls || '')); }
  /* 低頭用角頂：角朝左 */
  function butt(cls) { return svg('-72 -62 122 124', put(xHead('stern'), 0, 0, .9, -76), 'stk ' + (cls || '')); }
  /* 低頭往右衝：身體在左邊，角朝右 */
  function charge() {
    return limb('M-104 20C-124 16 -126 -6 -114 -16', 8, FUR) + ink(P('M-112 -10C-124 -16 -124 -32 -114 -40 -112 -34 -106 -34 -104 -39 -98 -30 -100 -16 -112 -10Z', '#ff9f2e')) +
      limb('M-88 36L-98 60', 14, FUR) + limb('M-34 40L-30 62', 14, FUR) + ink(P('M-112 28C-116 -8 -78 -30 -36 -24 -8 -18 0 10 -10 34 -30 50 -96 52 -112 28Z', FUR)) + limb('M-76 40L-78 62', 14, FUR) + limb('M-16 34L-4 56', 14, FUR) + put(xHead('stern'), 10, 2, .92, 74);
  }
  /* 趴著睡覺 */
  function nap(cls) {
    return svg('-72 -78 196 130', limb('M96 36C116 38 116 14 104 6', 8, FUR) + ink(P('M104 12C92 6 92 -6 102 -14 104 -8 110 -8 112 -13 118 -2 116 10 104 12Z', '#ff9f2e') + P('M-6 46C-10 -8 40 -26 74 -6 100 10 104 30 100 46Z', FUR)) +
      xHead('sleep') + ink(P('M-44 46C-46 34 -26 30 -20 40L-18 46Z', FUR) + P('M22 46C22 34 44 32 46 42L46 46Z', FUR)) +
      '<g font-weight="900" fill="' + INK + '"><text x="50" y="-34" font-size="24">Z</text><text x="70" y="-52" font-size="17">z</text></g>', 'stk ' + (cls || ''));
  }

  /* ════════ 人物 ════════ */
  var CURL = [[-24, -10, 11], [-20, -25, 12], [-6, -35, 12], [10, -35, 12], [22, -24, 12], [25, -9, 11]];
  var HAIR = {
    an: P('M-29 4C-37 -22 -24 -41 2 -41 26 -41 38 -24 29 4 25 0 21 -7 19 -15 8 -9 -5 -9 -14 -16-17 -8 -22 0 -29 4Z', '#2f2c3d') + P('M0 -40C1 -50 10 -53 16 -47 10 -48 7 -45 8 -39', '#2f2c3d'),
    zhe: P('M-29 4C-34 -7 -32 -18 -28 -23L-37 -28-23 -32-24 -45-10 -37-2 -51 7 -38 21 -46 20 -33 36 -32 28 -22C33 -14 32 -5 29 4 25 -1 22 -8 20 -15 8 -11 -8 -11 -19 -16-21 -8 -25 0 -29 4Z', '#9a5522'),
    qing: P('M-29 8C-38 -20 -24 -43 1 -43 26 -43 38 -20 29 8 28 -4 22 -13 11 -21 3 -11 -13 -6 -22 -5 -26 -2 -28 3 -29 8Z', '#5a3fa0') + P('M-21 -24C-17 -31 -10 -35 -3 -36', '', 'stroke="#a78bfa" ' + sw(3.4)) + P('M17 -30l11 6-4 7-11-6Z', GOLD, sw(2.2)),
    staff: P('M-28 0C-30 -14 -22 -22 0 -22S30 -14 28 0L22 -8H-22Z', '#3a3347') + P('M-31 -14C-31 -38 -16 -45 0 -45S31 -38 31 -14C20 -20 -20 -20 -31 -14Z', '#23418f') + P('M-31 -14C-20 -21 20 -21 31 -14 24 -6 -24 -6 -31 -14Z', INK) + C(0, -31, 5.5, GOLD, sw(2.2)),
    shop: P('M-28 6C-32 -16 -20 -30 0 -30S32 -16 28 6L22 -8H-22Z', '#4b3a34') + P('M-32 -12C-32 -38 -16 -46 0 -46S32 -38 32 -12C20 -19 -20 -19 -32 -12Z', '#ff6f5e') + P('M30 -18L46 -28 45 -16 50 -8 33 -10Z', '#ff6f5e', sw(2.6)) + [[-18, -26], [-4, -34], [12, -31], [22, -22]].map(function (q) { return C(q[0], q[1], 2.6, '#fff', NO); }).join(''),
    mom: C(3, -49, 11.5, '#7a3f28') + P('M-9 -46C-3 -40 9 -40 15 -46', '', 'stroke="#ffd43b" ' + sw(4.2)) + P('M-31 10C-41 -16 -28 -43 1 -43S42 -16 31 10C35 -1 27 -12 17 -22 6 -11 -12 -7 -22 -7 -27 -4 -30 2 -31 10Z', '#7a3f28') + P('M-20 -26C-15 -32 -8 -35 -1 -36', '', 'stroke="#c98a5e" ' + sw(3.4)) + C(-29, 17, 3.6, GOLD, sw(2)) + C(29, 17, 3.6, GOLD, sw(2)),
    boss: P('M-28 4C-33 -16 -24 -30 0 -30S33 -16 28 4L23 -9H-23Z', '#4a3b33') + P('M-31 -13C-31 -36 -18 -45 0 -45S31 -36 31 -13C20 -19 -20 -19 -31 -13Z', '#8a5432') + P('M-31 -13C-20 -20 20 -20 31 -13L40 -4C24 -13 -24 -13 -40 -4Z', '#5c3520') +
      P('M4 -50L1 -38', '', sw(2.6)) + P('M-8 -40H9L6 -23H-5Z', '#f7e3c8', sw(2.2)) + C(-1.500, -27, 1.8, INK, NO) + C(3, -27, 1.8, INK, NO),
    guard: P('M-28 2C-32 -14 -22 -24 0 -24S32 -14 28 2L22 -8H-22Z', '#5a4a44') + P('M-23 -18C-25 -40 -15 -51 -2 -45 13 -51 25 -40 23 -18Z', '#7fae4e') + P('M-23 -19C-12 -14 12 -14 23 -19V-27C12 -22 -12 -22 -23 -27Z', '#ffd43b', sw(2.2)) + P('M-44 -13C-30 -25 30 -25 44 -13 30 -7 -30 -7 -44 -13Z', '#5f8a3c') + C(0, -34, 4.6, GOLD, sw(2)),
    owner: CURL.map(function (q) { return C(q[0], q[1], q[2], '#8c8496'); }).join('') + P('M-24 -8C-24 -34 24 -34 24 -8 16 -16 -16 -16 -24 -8Z', '#8c8496', NO)
  };
  var COAT = { an: '#3f86f4', zhe: '#ff8b2b', qing: '#9166f2', staff: '#2f55b8', owner: '#36a269', shop: '#2f9e8f', mom: '#e8507a', boss: '#a4663c', guard: '#6f9a45' };
  var TINT = { an: '#cfe3ff', zhe: '#ffe0bd', qing: '#e2d6ff', staff: '#d5e2ff', owner: '#cff3dc', shop: '#ffd9d0', mom: '#ffd6e2', boss: '#f3dcc2', guard: '#e0efc8', xie: '#ffe27a' };
  var NAME = { an: '小安', zhe: '阿哲', qing: '小晴', staff: '站務人員', owner: '失主', shop: '店家', mom: '媽媽', boss: '店長', guard: '管理員', xie: '獬獬' };

  function dots(k) { return E(-10, 4, 3.6 * k, 5 * k, INK, NO) + E(10, 4, 3.6 * k, 5 * k, INK, NO) + C(-8.8, 2, 1.3 * k, '#fff', NO) + C(11.2, 2, 1.3 * k, '#fff', NO); }
  /* 每種表情：眼睛、眉毛、嘴巴、其他 */
  var KF = {
    smile: function () { return [dots(1), 'M-16 -7Q-10 -11 -5 -8M16 -7Q10 -11 5 -8', P('M-6 15Q0 21 6 15', '', sw(2.6))]; },
    wow: function () { return [dots(1.18), 'M-16 -11Q-10 -16 -5 -12M16 -11Q10 -16 5 -12', E(0, 18, 4.5, 5.5, '#b8322a', sw(2.4))]; },
    grin: function () { return [dots(1), 'M-17 -10L-5 -6M17 -10L5 -6', P('M-10 12C-8 25 8 25 10 12Z', '#fff', sw(2.6)) + P('M-9 16h18', '', sw(1.8))]; },
    greedy: function (m) {
      return [[-11, 11].map(function (q) { return C(q, 3, 9, GOLD, sw(2.4)) + '<text transform="translate(' + q + ' 0)' + (m ? ' scale(-1 1)' : '') + '" y="8.5" text-anchor="middle" font-size="15" font-weight="900" fill="' + INK + '" stroke="none">$</text>'; }).join(''),
        'M-19 -12L-6 -9M19 -12L6 -9', P('M-11 14C-9 28 9 28 11 14Z', '#b8322a', sw(2.6)) + P('M-10 15.5h20v2.5h-19Z', '#fff', NO)];
    },
    worry: function () { return [dots(1), 'M-17 -6L-6 -11M17 -6L6 -11', P('M-7 18q3.5-4 7 0t7 0', '', sw(2.6)), P('M23 -16c5 7 5 12 0 12s-5-5 0-12Z', '#8fd3ff', sw(2.2))]; },
    calm: function () { return [dots(1), 'M-17 -10Q-10 -14 -4 -10M17 -10Q10 -14 4 -10', P('M-7 15Q1 21 8 13', '', sw(2.6))]; },
    angry: function () { return [dots(1), 'M-19 -13L-5 -5M19 -13L5 -5', P('M-12 23C-11 9 11 9 12 23Z', '#b8322a', sw(2.6)) + P('M-9 14.500h18', '', 'stroke="#fff" ' + sw(3)), P('M19 -26l5 5M24 -26l-5 5M27 -20l5-5M27 -25l5 5', '', 'stroke="#e5392d" ' + sw(2.6))]; },
    shock: function () { return [E(-10, 4, 6.5, 7.5, '#fff', sw(2.4)) + E(10, 4, 6.5, 7.5, '#fff', sw(2.4)) + C(-10, 4, 1.8, INK, NO) + C(10, 4, 1.8, INK, NO), 'M-17 -9L-6 -13M17 -9L6 -13', P('M-8 20C-8 12 8 12 8 20Z', '#b8322a', sw(2.6))]; }
  };
  function kHead(w, f, m) {
    var q = (KF[f] || KF.smile)(m);
    return ink((w === 'qing' ? P('M-30 -14C-37 4 -33 24 -47 33 -38 41 -24 40 -15 31L15 31C24 40 38 41 47 33 33 24 37 4 30 -14Z', '#5a3fa0') : '') +
      E(-26, 4, 5.5, 7, SKIN2) + E(26, 4, 5.5, 7, SKIN2) + P('M-25 -4C-25 -30 25 -30 25 -4 25 17 14 29 0 29S-25 17 -25 -4Z', SKIN) +
      E(-18, 12, 4.5, 2.8, BLUSH, NO + ' opacity=".75"') + E(18, 12, 4.5, 2.8, BLUSH, NO + ' opacity=".75"') + q[0] + P(q[1], '', sw(w === 'zhe' ? 4 : 3)) + q[2] + (q[3] || '') +
      (w === 'qing' ? C(-10, 4, 9.5, '#fff', 'fill-opacity=".25" ' + sw(2.6)) + C(10, 4, 9.5, '#fff', 'fill-opacity=".25" ' + sw(2.6)) + P('M-1 3h2', '', sw(2.6)) : '') +
      (w === 'boss' ? P('M0 11C-4 6 -11 7 -14 12 -9 15 -3 14 0 12 3 14 9 15 14 12 11 7 4 6 0 11Z', '#4a3b33', NO) : '') + HAIR[w]);
  }
  var DECO = {
    an: P('M-12 40C-6 50 6 50 12 40', '', sw(2.6)) + P('M-6 47v13M6 47v13', '', 'stroke="#fff" ' + sw(2.6)),
    zhe: P('M-12 39C-6 47 6 47 12 39', '', sw(2.6)) + P('M0 56l4 8 9 1-6.5 6 1.7 9-8.200-4.500-8.200 4.500 1.700-9-6.500-6 9-1Z', '#ffe27a', sw(2.2)),
    qing: P('M-12 37 0 58 12 37 7 34H-7Z', '#fff', sw(2.4)) + P('M-14 38-20 52-9 56 0 76 9 56 20 52 14 38', '', sw(2.6)),
    staff: P('M-12 37 0 52 12 37', '#fff', sw(2.4)) + P('M-3 50h6l2 18-5 6-5-6Z', RED, sw(2.2)) + P('M14 58h10v7H14Z', GOLD, sw(2)),
    guard: P('M-12 37 0 50 12 37', '#fff', sw(2.4)) + P('M-11 40C-14 58 -6 66 1 67M11 40C13 56 9 64 4 66', '', 'stroke="#e5392d" ' + sw(2.6)) + P('M-4 65H9V71C13 76 8 83 1 81 -5 79 -5 73 -4 65Z', GOLD, sw(2.2)) + P('M-27 60h11v11h-11Z', '#a5c97a', sw(2.2)),
    owner: P('M-13 38C-6 50 6 50 13 38', '#fff', sw(2.6)),
    mom: P('M-13 38C-6 49 6 49 13 38', '#fff', sw(2.6)) + P('M0 47V96', '', sw(2.6)) + C(5.5, 60, 2.2, '#fff', sw(1.8)) + C(5.5, 74, 2.2, '#fff', sw(1.8)) + P('M-25 74h13v11h-13Z', '#ffb3c8', sw(2.2)),
    shop: P('M-15 40L-19 60C-23 74 -23 86 -22 97H22C23 86 23 74 19 60L15 40', '#fff7e6', sw(2.6)) + P('M-12 72H12V88H-12Z', '#ffe0a8', sw(2.4)),
    boss: P('M-17 50C-22 68 -23 84 -22 97H22C23 84 22 68 17 50Z', '#ffe0a8', sw(2.6)) + P('M-17 50L-13 38M17 50L13 38', '', sw(2.6)) + P('M0 41L-11 34V48ZM0 41L11 34V48Z', RED, sw(2.4)) + P('M-14 60h17v8h-17Z', '#fff', sw(2)) + P('M-10 64h9', '', sw(1.8))
  };
  function hand(x, y, r) { return C(x, y, r, SKIN); }
  function finger(d) { return P(d, '', sw(9.5)) + P(d, '', 'stroke="' + SKIN + '" ' + sw(4.5)); }
  var ARM = {
    point: function (c) { return limb('M24 56C38 62 48 56 58 44', 13, c) + ink(hand(62, 40, 8.5) + finger('M66 35L82 26')); },
    three: function (c) { return limb('M24 58C38 60 44 46 44 34', 13, c) + ink(finger('M38 22L34 4M45 21V1M52 23L57 6') + hand(45, 26, 10)); },
    up: function (c) { return limb('M24 58C38 60 44 48 45 36', 13, c) + ink(finger('M45 26V4') + hand(45, 29, 9)); },
    think: function (c) { return limb('M24 66C36 62 26 44 14 36', 13, c) + ink(hand(11, 32, 8.5)); }
  };
  function helmet(c) {
    return ink(P('M-37 7C-42 -34 -24 -55 1 -55S43 -34 37 7L28 5C28 -9 24 -17 17 -21 6 -15 -7 -15 -17 -21 -25 -15 -28 -8 -28 5Z', c) + P('M-32 -25C-14 -34 16 -34 33 -25', '', 'stroke="#fff" ' + sw(4.4)) + P('M-29 10C-26 26 -14 34 0 34S26 26 29 10', '', sw(2.8)));
  }
  function kid(w, o) {
    o = o || {};
    var c = COAT[w];
    var h = ink(P('M-9 22h18v18H-9Z', SKIN2) + P('M-34 97C-37 58 -24 38 -9 36 -6 42 6 42 9 36 24 38 37 58 34 97Z', c) + DECO[w]) + kHead(w, o.f, o.m) + (o.hat ? helmet(o.hat) : '') + (ARM[o.arm] ? ARM[o.arm](c) : '');
    return o.m ? flip(h) : h;
  }
  function avatar(w, f, cls) {
    var id = 'av' + (++uid);
    return '<svg class="' + (cls || 'av') + '" viewBox="0 0 60 60" aria-hidden="true" focusable="false"><defs><clipPath id="' + id + '"><circle cx="30" cy="30" r="28.5"/></clipPath></defs><circle cx="30" cy="30" r="28.5" fill="' + (TINT[w] || '#eee') + '"/>' +
      '<g clip-path="url(#' + id + ')">' + (w === 'xie' ? put(xHead(f || 'smile'), 30, 37, .56) : put(kid(w, { f: f }), 30, 31, .7)) + '</g><circle cx="30" cy="30" r="28.5" fill="none" stroke="' + INK + '" stroke-width="2.5"/></svg>';
  }

  /* ════════ 道具 ════════ */
  function wallet(x, y, s) {
    return put(ink(P('M8 -10 38 -14 40 4 10 6Z', '#7ed08a') + P('M14 -5 43 -7 43 6 14 6Z', '#a5e3a6') + P('M4 0H46C50 0 52 2 52 6V32C52 36 50 38 46 38H4C0 38 -2 36 -2 32V6C-2 2 0 0 4 0Z', '#d2582c') + P('M-2 11H52', '', sw(2.2)) +
      P('M52 14H38A6.5 6.5 0 0 0 38 27H52Z', '#ff9a5c') + C(40, 20.5, 2.3, GOLD, sw(1.8)), 2.8), x, y, s);
  }
  function bill(x, y, r, s) {
    return put(ink(P('M-34 -17H34V17H-34Z', '#8fdc9a', sw(2.6)) + C(0, 0, 9, '#d9f7dc', sw(2)) + '<text x="0" y="5" text-anchor="middle" font-size="13" font-weight="900" fill="' + INK + '" stroke="none">$</text>' + P('M-28 -11h8M20 11h8', '', sw(2))), x, y, s, r);
  }
  function idcard(x, y, r, s) {
    return put(ink(P('M-36 -23H36V23H-36Z', '#fff6e0') + P('M-36 -23H36V-11H-36Z', '#ff9f8c', sw(2.4)) + P('M-28 -4h20v20h-20Z', '#cfe3ff', sw(2.2)) + C(-18, 3, 4.2, SKIN, sw(1.8)) + P('M-26 16C-26 7 -10 7 -10 16', '#36a269', sw(1.8)) +
      P('M0 0h28M0 8h22M0 16h26', '', 'stroke="#8d86a6" ' + sw(2.4)), 2.8), x, y, s, r);
  }
  /* 打開的錢包：鈔票和身分證探出頭 */
  function wallet2(x, y, s) {
    return put(bill(-46, -30, -16, 1.05) + bill(-32, -36, -6, 1.05) + bill(-18, -32, 5, 1.05) + idcard(46, -30, 8, 1.05) +
      ink(P('M-84 -18H84C90 -18 92 -14 92 -8V46C92 54 88 58 80 58H-80C-88 58 -92 54 -92 46V-8C-92 -14 -90 -18 -84 -18Z', '#d2582c') + P('M-82 -8H82V48H-82Z', '', 'stroke="#ff9a5c" ' + sw(2.4) + ' stroke-dasharray="7 6"') + P('M0 -18V58', '', sw(3.4))), x, y, s);
  }
  function bench(x, y, w) {
    return put(ink(P('M12 8V46M' + (w - 12) + ' 8V46', '', sw(7)) + P('M0 0H' + w + 'V10H0Z', '#d59a5b') + P('M-6 28H' + (w + 6) + 'V40H-6Z', '#b9783c') + P('M14 43V64M' + (w - 14) + ' 43V64', '', sw(7))), x, y);
  }
  function cam(x, y, s) { return put(ink(P('M12 -7h16v8H12Z', '#5a5470') + P('M0 0H40V28H0Z', '#5a5470') + C(20, 14, 9.5, '#d9ecff') + C(20, 14, 4.5, '#3f86f4', sw(2)), 2.6), x, y, s); }
  function lawbook(x, y, s, r) {
    return put(ink(P('M-20 -28H16C20 -28 22 -26 22 -22V28H-16C-20 28 -22 26 -22 22V-26Z', RED) + P('M-22 22C-22 18 -20 16 -16 16H22V28H-16C-20 28 -22 26 -22 22Z', '#fffdf4')) +
      '<text x="1" y="-7" text-anchor="middle" font-size="16" font-weight="900" fill="#ffe59a">六</text><text x="1" y="10" text-anchor="middle" font-size="16" font-weight="900" fill="#ffe59a">法</text>', x, y, s, r);
  }
  /* 機車：車頭朝右，寬約 140、高約 110；(0,0) 在踏板上方 */
  function scooter(x, y, s, c, r) {
    c = c || '#ff5a4d';
    return put(ink(P('M30 -26L48 30', '', sw(10)) + P('M30 -26L48 30', '', 'stroke="#cfcadd" ' + sw(4)) +
      C(-44, 32, 16, '#4a4560') + C(-44, 32, 6.5, '#fff', sw(2.4)) + C(49, 32, 16, '#4a4560') + C(49, 32, 6.5, '#fff', sw(2.4)) +
      P('M-68 -2C-68 -14 -58 -20 -46 -20H-2C6 -20 7 -12 4 -4L-3 16C-4 20 -2 22 2 22H28L26 34H-20C-22 20 -32 13 -44 13 -54 13 -61 18 -65 26Z', c) + P('M-57 -4H-8', '', 'stroke="#fff" ' + sw(3.4) + ' opacity=".85"') +
      P('M-62 -22C-62 -31 -56 -33 -49 -33 -38 -33 -32 -28 -22 -28H-4C5 -28 7 -20 1 -18H-58Z', '#3a3347') +
      P('M18 32C20 10 20 -12 24 -30 26 -40 41 -40 43 -30L47 -2C49 10 42 16 34 20L30 34Z', c) + P('M31 24C36 9 62 9 67 27L58 28C54 20 43 20 40 29Z', c) +
      P('M33 -36C31 -46 27 -50 14 -50', '', sw(7)) + P('M22 -49L27 -63', '', sw(3)) + E(28, -67, 8, 6, '#dff4ff', sw(2.6)) + E(45, -25, 5.5, 8.5, '#ffe45c', sw(2.6)) + P('M-71 -10h7v9h-7Z', '#ffd43b', sw(2.4)) +
      P('M-80 6L-64 3 -61 15 -77 18Z', '#fff', sw(2.4)) + P('M-76 11L-66 9', '', sw(2))), x, y, s, r);
  }
  /* 恐龍抱枕：臉朝右，寬約 120、高約 110 */
  function dino(x, y, s, r) {
    return put(ink(P('M-10 -50L-24 -64 -28 -44ZM-27 -40L-45 -46 -33 -24ZM-32 -20L-52 -24 -44 -6ZM-52 -4L-70 -6 -62 9Z', '#ff9f2e') +
      P('M-26 44C-42 44 -50 36 -50 25 -60 28 -74 22 -82 8 -70 12 -60 8 -54 0 -48 -9 -38 -15 -28 -17 -33 -38 -20 -55 3 -55 27 -55 42 -43 40 -28 38 -16 25 -10 13 -10 23 2 27 24 19 44Z', '#7bd45f') +
      P('M8 -4C18 8 20 28 12 43H-9C-15 27 -9 6 8 -4Z', '#fff4d9', sw(2.4)) + E(-22, 45, 15, 8.5, '#7bd45f') + E(12, 45, 14, 8.5, '#7bd45f') + P('M-28 41v5M-21 40v6M7 41v5M14 40v6', '', sw(2)) +
      P('M8 6C16 3 25 5 27 11 24 17 14 17 8 13', '#7bd45f') + C(14, -34, 6, INK, NO) + C(16.4, -36.6, 2.3, '#fff', NO) + E(1, -22, 5.5, 3.6, BLUSH, NO) + P('M37 -23C31 -17 21 -17 15 -20', '', sw(2.6)) + C(34, -36, 1.9, INK, NO) + P('M6 -43Q13 -47 20 -43', '', sw(3)) +
      P('M-38 14C-40 22 -38 30 -34 35', '', sw(2) + ' stroke-dasharray="3 5"')), x, y, s, r);
  }
  /* 打開的大紙箱：t 是箱子上的字 */
  function carton(x, y, s, t) {
    return put(ink(P('M-62 -12L-46 -34H46L62 -12Z', '#7d5230') + P('M-46 -34L-66 -52 -88 -30 -62 -12Z', '#e2ad72') + P('M46 -34L66 -52 88 -30 62 -12Z', '#e2ad72') +
      C(-34, -14, 9, '#fff', sw(2.4)) + C(-18, -18, 10, '#fff', sw(2.4)) + C(0, -14, 9, '#fff', sw(2.4)) + C(17, -18, 10, '#fff', sw(2.4)) + C(35, -14, 9, '#fff', sw(2.4)) +
      P('M-62 -12H62V62H-62Z', '#d99e5f') + P('M-9 -12H9V8H-9Z', '#f6d9a8', sw(2.4)) + (t ? P('M36 50V34M30 39L36 32 42 39M50 50V34M44 39L50 32 56 39', '', sw(2.6)) : '')) +
      (t ? '<text x="-6" y="44" text-anchor="middle" font-size="25" font-weight="900" fill="' + INK + '">' + t + '</text>' : ''), x, y, s);
  }
  /* 公告：l 是一行一行的字 [字, 大小]，寬 w、高 h，左上角的膠帶 */
  function notice(x, y, s, r, l, w, h, head) {
    var at = -h / 2 + 34, tx = '';
    l.forEach(function (q) { at += q[1] * 1.22; tx += '<text x="0" y="' + (at - q[1] * .2).toFixed(1) + '" text-anchor="middle" font-size="' + q[1] + '" font-weight="900" fill="' + (q[2] || INK) + '">' + q[0] + '</text>'; });
    return put(ink(P('M' + -w / 2 + ' ' + -h / 2 + 'H' + w / 2 + 'V' + (h / 2 - 12) + 'L' + (w / 2 - 14) + ' ' + h / 2 + 'H' + -w / 2 + 'Z', '#fffdf4') + P('M' + -w / 2 + ' ' + -h / 2 + 'H' + w / 2 + 'V' + (-h / 2 + 28) + 'H' + -w / 2 + 'Z', RED) + P('M' + (w / 2 - 14) + ' ' + h / 2 + 'V' + (h / 2 - 12) + 'H' + w / 2, '#e8dfc8', sw(2.4)) +
      P('M' + (-w / 2 - 10) + ' ' + (-h / 2 + 10) + 'l18-18 8 8-18 18ZM' + (w / 2 + 10) + ' ' + (-h / 2 + 10) + 'l-18-18-8 8 18 18Z', '#ffe27a', sw(2.4))) +
      '<text x="0" y="' + (-h / 2 + 21) + '" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">' + (head || '公告') + '</text>' + tx, x, y, s, r);
  }
  /* 手機：inner 畫在螢幕裡（中心 0,0），寬 w、高 h */
  function phone(x, y, s, r, inner, w, h, bg) {
    var id = 'ph' + (++uid), a = -w / 2, b = -h / 2;
    return put('<defs><clipPath id="' + id + '"><rect x="' + (a + 7) + '" y="' + (b + 10) + '" width="' + (w - 14) + '" height="' + (h - 24) + '" rx="6"/></clipPath></defs>' +
      ink('<rect x="' + a + '" y="' + b + '" width="' + w + '" height="' + h + '" rx="16" fill="#2f2a44"/>') + '<rect x="' + (a + 7) + '" y="' + (b + 10) + '" width="' + (w - 14) + '" height="' + (h - 24) + '" rx="6" fill="' + (bg || '#cdeffc') + '"/>' +
      '<g clip-path="url(#' + id + ')">' + inner + '</g><path d="M-13 ' + (h / 2 - 7) + 'h26" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>', x, y, s, r);
  }
  /* 電吉他：琴身中心 (0,0)，琴頸朝上，高約 170 */
  function guitar(x, y, s, r, c) {
    return put(ink(P('M-5 -100H5V-14H-5Z', '#c98a4b') + P('M-6 -99L-10 -124C-3 -131 9 -129 11 -121L6 -99Z', '#c98a4b') + C(-12.5, -105, 2.8, '#fff', sw(2)) + C(-13.500, -112.500, 2.8, '#fff', sw(2)) + C(-14.500, -120, 2.8, '#fff', sw(2)) +
      P('M-20 -14C-31 -24 -37 -34 -28 -39 -19 -43 -13 -31 -7 -25H7C12 -33 23 -39 28 -33 32 -26 25 -18 21 -12 18 -4 23 4 28 12 34 27 22 44 0 44S-34 27 -28 12C-23 4 -17 -4 -20 -14Z', c || '#ff4d40') + P('M-9 -19C-18 -5 -16 18 -2 27 12 29 17 15 12 3 9 -7 9 -14 7 -20Z', '#fff', sw(2.2)) +
      P('M-8 -8H8V-2H-8ZM-8 7H8V13H-8Z', INK, sw(1.6)) + P('M-8 24H8V30H-8Z', '#cfcadd', sw(2)) + C(17, 27, 2.8, GOLD, sw(1.8))) + P('M-2.500 -98V24M0 -98V24M2.500 -98V24', '', 'stroke="#fff" ' + sw(.9)) + P('M-5 -86h10M-5 -74h10M-5 -62h10M-5 -50h10M-5 -38h10', '', 'stroke="' + INK + '" ' + sw(1.4)) +
      P('M-24 10C-22 5 -19 1 -18 -3', '', 'stroke="#fff" stroke-linecap="round" ' + sw(3)), x, y, s, r);
  }
  /* 圓的時鐘：h 時 m 分，半徑 50 */
  function clock(x, y, s, h, m, face) {
    var t = '', i, a = ((h % 12) + m / 60) * 30, b = m * 6;
    for (i = 0; i < 12; i++) t += '<path d="M0 -42V' + (i % 3 ? -38 : -34) + '" transform="rotate(' + i * 30 + ')" stroke-width="' + (i % 3 ? 2.2 : 4) + '"/>';
    return put(ink(C(0, 0, 50, face || '#fff', sw(5)) + t + '<path d="M0 6V-23" transform="rotate(' + a + ')" stroke-width="6.500"/><path d="M0 9V-35" transform="rotate(' + b + ')" stroke-width="4" stroke="#e5392d"/>' + C(0, 0, 4.500, '#e5392d', sw(2.2))), x, y, s);
  }
  /* 一張文件：t 標題、l 一行一行的字 [字, 大小, 顏色]，sign:1 有簽名 */
  function sheet(x, y, s, r, t, l, w, h, sign) {
    var at = -h / 2 + 30, tx = '';
    l.forEach(function (q) { at += q[1] * 1.3; tx += '<text x="0" y="' + (at - q[1] * .2).toFixed(1) + '" text-anchor="middle" font-size="' + q[1] + '" font-weight="900" fill="' + (q[2] || INK) + '">' + q[0] + '</text>'; });
    return put(ink(P('M' + -w / 2 + ' ' + -h / 2 + 'H' + w / 2 + 'V' + h / 2 + 'H' + -w / 2 + 'Z', '#fffdf4') + P('M' + (-w / 2 + 12) + ' ' + (-h / 2 + 30) + 'H' + (w / 2 - 12), '', sw(2)) + (sign ? P('M' + (w / 2 - 58) + ' ' + (h / 2 - 11) + 'c5-13 9-11 8-3s7 5 10-3 6-6 6 1 8 3 14-4', '', 'stroke="#1a55d6" ' + sw(3)) : '')) +
      '<text x="0" y="' + (-h / 2 + 22) + '" text-anchor="middle" font-size="17" font-weight="900" fill="' + INK + '">' + t + '</text>' + tx, x, y, s, r);
  }
  /* 煙火 */
  function fw(x, y, r, c, n) {
    var d = '', o = '', i, a;
    for (i = 0; i < n; i++) { a = i * 2 * Math.PI / n; d += 'M' + (Math.cos(a) * r * .3).toFixed(1) + ' ' + (Math.sin(a) * r * .3).toFixed(1) + 'L' + (Math.cos(a) * r * .78).toFixed(1) + ' ' + (Math.sin(a) * r * .78).toFixed(1); o += C((Math.cos(a) * r).toFixed(1), (Math.sin(a) * r).toFixed(1), (r * .075).toFixed(1), c); }
    return put('<path d="' + d + '" stroke="' + c + '" stroke-width="' + (r * .1).toFixed(1) + '" stroke-linecap="round"/>' + o, x, y);
  }
  /* 派對帽：畫在人物頭上（座標和 kid 一樣） */
  function hat(c) { return ink(P('M-15 -41L4 -84 19 -43C8 -37 -6 -36 -15 -41Z', c) + P('M-9 -53L13 -59M-3 -67L9 -70', '', 'stroke="#fff" ' + sw(4)) + C(4, -85, 6, '#fff', sw(2.4))); }
  /* 豆花三輪車：車頭朝左，寬約 170、高約 140；人坐在右邊的椅墊上（椅墊在 (50,-14)） */
  function cart(x, y, s, r) {
    return put(ink(P('M2 20H62M62 28L48 -12M28 20L48 -12', '', sw(9)) + P('M2 20H62M62 28L48 -12M28 20L48 -12', '', 'stroke="#ff9f2e" ' + sw(3.6)) +
      C(62, 32, 16, '#4a4560') + C(62, 32, 6.5, '#fff', sw(2.4)) + P('M34 -19H64C69 -19 69 -10 62 -10H39C32 -10 29 -19 34 -19Z', '#3a3347') + P('M2 -14L12 -32H25', '', sw(6)) +
      P('M-70 -16V-66M-2 -16V-66', '', sw(5)) + P('M-56 -42H-16L-20 -14H-52Z', '#d99e5f') + P('M-54.500 -32H-17.500M-53 -22H-19', '', sw(2)) + E(-36, -42, 20, 5.5, '#fffaf0', sw(2.6)) +
      P('M-78 -14H6V22H-78Z', '#fffdf4') + P('M-78 -14H6V-6H-78Z', '#ff6f5e', sw(2.4)) + C(-54, 34, 16, '#4a4560') + C(-54, 34, 6.5, '#fff', sw(2.4)) + C(-14, 34, 16, '#4a4560') + C(-14, 34, 6.5, '#fff', sw(2.4)) +
      P('M-80 -86H8L16 -66C16 -58 2 -58 0 -66 -2 -58 -15 -58 -17 -66 -19 -58 -33 -58 -36 -66 -39 -58 -53 -58 -55 -66 -57 -58 -70 -58 -72 -66 -74 -58 -88 -58 -88 -66Z', '#ff6f5e') + P('M-62 -86L-66 -65M-45 -86L-46 -65M-27 -86L-26 -65M-10 -86L-6 -65', '', 'stroke="#fff" ' + sw(3.4))) +
      '<text x="-36" y="15.500" text-anchor="middle" font-size="19" font-weight="900" fill="#c62f1c">豆花</text>', x, y, s, r);
  }
  /* 一碗豆花：碗口朝上 */
  function bowl(x, y, s, r) {
    return put(ink(P('M-23 -5H23C23 12 14 20 0 20S-23 12 -23 -5Z', '#3f86f4') + P('M-16 5C-13 11 -8 14 -2 15', '', 'stroke="#fff" ' + sw(3)) + E(0, -5, 23, 7.5, '#fffaf0') + E(-3, -5, 14, 3.6, '#e9b872', NO)) + C(-8, -6, 2.4, '#8a4b20') + C(0, -4, 2.4, '#8a4b20') + C(7, -6.5, 2.4, '#8a4b20'), x, y, s, r);
  }
  /* 信封：who 誰寄的（色帶上的白字）、t 裡面是什麼、c 顏色；寬 104、高 68 */
  function env(x, y, s, r, c, who, t) {
    return put(ink(P('M-52 -34H52V34H-52Z', '#fffdf4') + P('M-52 -34H52V-12H-52Z', c, sw(2.6)) + P('M34 13h11v14H34Z', '#ffe27a', sw(2)) + P('M-44 21h20M-44 27h13', '', 'stroke="#8d86a6" ' + sw(2.2))) +
      '<text x="0" y="-17.500" text-anchor="middle" font-size="14.500" font-weight="900" fill="#fff">' + who + '</text><text x="0" y="11" text-anchor="middle" font-size="20" font-weight="900" fill="' + INK + '">' + t + '</text>', x, y, s, r);
  }
  /* 紅綠燈（台灣的車輛號誌是橫的，紅燈在左）：on = r 紅、y 黃、g 綠 */
  function lamp(x, y, s, on) {
    function q(k, cx, a, b) { return (on === k ? C(cx, 0, 17, a, NO + ' opacity=".35"') : '') + C(cx, 0, 11.5, on === k ? a : b, sw(2.4)); }
    return put(ink(P('M-46 -19H46C51 -19 54 -16 54 -11V11C54 16 51 19 46 19H-46C-51 19 -54 16 -54 11V-11C-54 -16 -51 -19 -46 -19Z', '#3a3347') + q('r', -31, '#ff4d40', '#6e3a3a') + q('y', 0, '#ffd43b', '#6e6238') + q('g', 31, '#4be083', '#35604a')), x, y, s);
  }
  /* 手臂吊帶：畫在人物身上（座標和 kid 一樣），臉上再貼一塊 OK 繃 */
  function sling() {
    return ink(C(-20, 65, 8, SKIN)) + limb('M29 60L11 40', 4.5, '#fffdf4') + limb('M-13 60L-9 41', 4.5, '#fffdf4') + ink(P('M33 58C37 76 31 91 18 91 2 91 -13 82 -19 72L-13 58C2 62 20 62 33 58Z', '#fffdf4') + P('M24 66C24 76 20 82 12 84', '', sw(2)) + P('M-25 15l10-5 3 6-10 5Z', '#ffd9a0', sw(2)));
  }
  function star(n, r1, r2, rot) {
    var d = '', i, a, r;
    for (i = 0; i < n * 2; i++) { a = (i * 180 / n + (rot || 0)) * Math.PI / 180; r = i % 2 ? r2 : r1; d += (i ? 'L' : 'M') + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1); }
    return d + 'Z';
  }
  function burst(x, y, r1, r2, n, fill, rot) { return put(ink(P(star(n, r1, r2, rot), fill)), x, y); }
  function rays(cx, cy, R, n, fill, op) {
    var d = '', i, a, b;
    function pt(z) { return (cx + Math.cos(z) * R).toFixed(0) + ' ' + (cy + Math.sin(z) * R).toFixed(0); }
    for (i = 0; i < n; i++) { a = i * 2 * Math.PI / n; b = a + Math.PI / n; d += 'M' + cx + ' ' + cy + 'L' + pt(a) + 'L' + pt(b) + 'Z'; }
    return '<path d="' + d + '" fill="' + fill + '" opacity="' + (op || 1) + '"/>';
  }
  /* 速度線：從四邊往中間；hole 是中間留空的半徑 */
  function speed(cx, cy, R, n, c, hx, hy) {
    var d = '', i, a, k;
    function pt(z, x, y) { return (cx + Math.cos(z) * x).toFixed(1) + ' ' + (cy + Math.sin(z) * y).toFixed(1); }
    for (i = 0; i < n; i++) { a = i * 2 * Math.PI / n; k = .84 + (i * 7 % 5) * .1; d += 'M' + pt(a - .025, R, R) + 'L' + pt(a, hx * k, hy * k) + 'L' + pt(a + .025, R, R) + 'Z'; }
    return '<path d="' + d + '" fill="' + (c || INK) + '"/>';
  }
  /* 網點：漫畫的陰影 */
  function tone(x, y, w, h, c, op) {
    var id = 'tn' + (++uid);
    return '<defs><pattern id="' + id + '" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3.5" cy="3.5" r="1.5" fill="' + (c || INK) + '"/></pattern></defs><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#' + id + ')" opacity="' + (op || .18) + '"/>';
  }

  /* 手搖飲：珍珠奶茶，高約 105；(0,0) 在杯子中間 */
  function tea(x, y, s, r) {
    return put(ink(P('M8 -68L1 -30', '', sw(10)) + P('M8 -68L1 -30', '', 'stroke="#ff6f5e" ' + sw(4.6)) + P('M-21 -33H21L15 36H-15Z', '#fff7ea') + P('M-19 -19H19L14.500 34.500H-14.500Z', '#dba06a', NO) + P('M-21 -33H21L15 36H-15Z', '') + P('M-25 -41H25V-31H-25Z', '#ff8b2b')) +
      [[-9, 29], [0, 30], [9, 28.500], [-12, 20.500], [-3.500, 22], [5.500, 21], [13, 20]].map(function (q) { return C(q[0], q[1], 3.8, '#3b2418'); }).join('') + ink(P('M-13 -14H13V3H-13Z', '#fff', sw(2.2))) + '<text x="0" y="-1.500" text-anchor="middle" font-size="11" font-weight="900" fill="' + INK + '">珍奶</text>', x, y, s, r);
  }
  /* 法律書：t 書名、c 書皮顏色、fat:1 很厚；寬 54（很厚的 70）、高 92 */
  function tome(x, y, s, r, o) {
    return put(ink(P(o.fat ? 'M26 -45L43 -37V54L26 47Z' : 'M26 -45L32 -42V49L26 47Z', '#fffdf4') + (o.fat ? P('M31 -40V46M35.500 -38V48M39.500 -37V50', '', 'stroke="#b9b2cf" ' + sw(1.6)) : '') + P('M-27 -46H23C26 -46 27 -45 27 -42V47H-23C-26 47 -27 45 -27 42Z', o.c) + P('M-20 -45V46', '', sw(2.2))) +
      (o.face ? '' : bookname(o.t, 3, -4, 22, 1)), x, y, s, r);
  }
  function bookname(t, x, y, z, v) {   /* v:1 直排 */
    var a = String(t).split('');
    if (v) return a.map(function (q, i) { return '<text x="' + x + '" y="' + (y + (i - (a.length - 1) / 2) * z * 1.12 + z * .36).toFixed(1) + '" text-anchor="middle" font-size="' + z + '" font-weight="900" fill="#fffdf4" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round" paint-order="stroke">' + q + '</text>'; }).join('');
    return '<text x="' + x + '" y="' + (y + z * .36) + '" text-anchor="middle" font-size="' + z + '" font-weight="900" fill="' + INK + '">' + t + '</text>';
  }
  function mitt(x, y, s, c, r) {
    return put(ink(P('M-14 8H10V20H-14Z', '#fff', sw(2.6)) + P('M-19 1C-23 -13 -11 -22 3 -21 18 -20 23 -8 18 4 16 10 11 12 4 12H-14C-17 10 -18 6 -19 1Z', c) + P('M-10 -4C-5 -11 5 -9 5 -1 5 5 -4 6 -10 3', c, sw(2.4)) + P('M-9 -14C-5 -17 0 -18 5 -17', '', 'stroke="#fff" ' + sw(2.6))), x, y, s, r);
  }
  /* 戴拳套的法律書：g 拳套顏色、f 表情（mad 生氣、smug 得意、out 被打昏）、m:1 臉朝左；高約 130 */
  var BF = {
    mad: P('M-9 -30a7 8 0 1 0 .1 0ZM12 -30a7 8 0 1 0 .1 0Z', '#fff', sw(2.2)) + C(-6, -21, 3, INK, NO) + C(15, -21, 3, INK, NO) + P('M-18 -37L-4 -31M21 -37L8 -31', '', sw(3.6)) + P('M-4 -5Q3 -11 10 -5', '', sw(2.8)),
    smug: P('M-9 -30a7 8 0 1 0 .1 0ZM12 -30a7 8 0 1 0 .1 0Z', '#fff', sw(2.2)) + C(-5, -21, 3, INK, NO) + C(16, -21, 3, INK, NO) + P('M-16 -25H-2M5 -25H19', '', sw(3)) + P('M-5 -9Q5 -1 13 -11', '', sw(2.8)),
    out: P('M-14 -27l10 10M-4 -27l-10 10M7 -27l10 10M17 -27l-10 10', '', sw(3)) + P('M-5 -8q4-4 8 0t8 0', '', sw(2.6)) + P('M2 -7c0 8 8 8 8 1', '#ff8f7a', sw(2.2))
  };
  function boxer(x, y, s, o) {
    var g = limb('M-13 44V60', 8, o.c) + limb('M11 44V60', 8, o.c) + ink(P('M-22 58H-8L0 64C3 67 1 71 -3 71H-22Z', '#fff') + P('M3 58H17L25 64C28 67 26 71 22 71H3Z', '#fff')) + limb('M-24 4C-38 10 -44 2 -43 -8', 9, o.c) + tome(0, 0, 1, 0, { c: o.c, fat: o.fat, face: 1 }) +
      ink(BF[o.f] || BF.mad) + ink(P('M-15 6H21V32H-15Z', '#fffdf4', sw(2.4))) + limb('M26 6C44 12 54 2 54 -6', 9, o.c) + mitt(-42, -20, .8, o.g, -8) + mitt(56, -18, .8, o.g, 10);
    return put((o.m ? flip(g) : g) + bookname(o.t, o.m ? -3 : 3, 18, o.t.length > 2 ? 11.5 : 16.5), x, y, s, o.r);
  }

  /* 小狗：坐著，寬約 66、高約 84；(0,0) 在胸口 */
  function pup(x, y, s, r) {
    return put(ink(P('M-22 22C-34 18 -38 8 -32 -2', '', sw(9)) + P('M-22 22C-34 18 -38 8 -32 -2', '', 'stroke="#f0bd7c" ' + sw(4)) +
      P('M-24 32C-29 12 -16 -4 2 -4 17 -4 24 12 21 32Z', '#f7d6a0') + E(-13, 32, 9.5, 5.2, '#fff') + E(12, 32, 9.5, 5.2, '#fff') +
      P('M-20 -34C-21 -52 26 -53 27 -34 28 -18 17 -7 4 -7 -10 -7 -20 -18 -20 -34Z', '#fbe5bf') +
      P('M-13 -45C-27 -47 -35 -31 -29 -17 -21 -16 -15 -25 -13 -34Z', '#c47d3e') + P('M20 -45C34 -47 42 -31 36 -17 28 -16 22 -25 20 -34Z', '#c47d3e') +
      C(-4, -30, 2.9, INK, NO) + C(12, -30, 2.9, INK, NO) + E(4, -22, 4.2, 3.1, INK, NO) + P('M4 -19V-16C1 -12 -4 -13 -5 -16M4 -16C7 -12 12 -13 13 -16', '', sw(2))), x, y, s, r);
  }
  function brick(x, y, s, r) { return put(ink(P('M-22 -8L-12 -18H24L14 -8Z', '#ffb8a3', sw(2.6)) + P('M14 -8L24 -18V2L14 12Z', '#c4472d', sw(2.6)) + P('M-22 -8H14V12H-22Z', '#ee6f51')), x, y, s, r); }
  function flame(x, y, s) {
    return put(ink(P('M0 -32C4 -18 19 -12 19 7 19 21 9 28 0 28S-19 21 -19 7C-19 -4 -12 -9 -11 -18 -7 -14 -5 -11 -4 -6 1 -13 2 -22 0 -32Z', '#ff6f3c') +
      P('M1 -5C4 3 10 6 10 14 10 21 5 25 0 25S-10 21 -10 14C-10 8 -6 6 -5 1 -3 3 -2 5 -1 7 1 3 2 -1 1 -5Z', '#ffd43b', sw(2))), x, y, s);
  }
  /* ──────── 第 7 章的道具：公園門口 ──────── */
  /* 禁止車輛的牌子：(0,0) 在牌面中間，牌面寬 116、高 96；o.post 柱子長度，o.t 下面的小字 */
  function nocar(x, y, s, o) {
    o = o || {};
    return put(ink((o.post === 0 ? '' : P('M-5 40H5V' + (40 + (o.post || 60)) + 'H-5Z', '#b9b3c9')) + P('M-50 -52H50C56 -52 58 -50 58 -44V38C58 44 56 46 50 46H-50C-56 46 -58 44 -58 38V-44C-58 -50 -56 -52 -50 -52Z', '#fff')) +
      ink(C(0, -17, 27, '#fff', 'stroke="' + RED + '" ' + sw(7))) +
      put(ink(P('M-20 6C-20 -1 -17 -3 -13 -3L-8 -12C-7 -14 -5 -15 -3 -15H6C8 -15 10 -14 11 -12L15 -3C19 -3 21 0 20 6V9H-20Z', '#5b5570', sw(2)) + C(-11, 9, 4.6, '#5b5570', sw(2)) + C(11, 9, 4.6, '#5b5570', sw(2)) + P('M-9 -4L-6 -11H0V-4ZM3 -4V-11H7L11 -4Z', '#fff', NO)), 0, -15, 1) +
      '<path d="M-18 -35L18 1" fill="none" stroke="' + RED + '" stroke-width="7" stroke-linecap="round"/>' +
      '<text x="0" y="28" text-anchor="middle" font-size="14.500" font-weight="900" fill="' + INK + '">禁止車輛進入</text>' + (o.t === '' ? '' : '<text x="0" y="41" text-anchor="middle" font-size="9.500" font-weight="800" fill="' + RED + '">' + (o.t || '違者罰 1,200 元') + '</text>'), x, y, s, o.r);
  }
  /* 嬰兒車：把手在左邊，寶寶豆豆咬著奶嘴；寬約 140、高約 130，(0,0) 在車身上緣中間 */
  function pram(x, y, s, r) {
    return put(limb('M-42 4C-50 -6 -62 -14 -80 -14', 5, '#8d86a6') + ink(C(-18, -19, 18, SKIN) + P('M-19 -36C-25 -46 -9 -49 -11 -40', '', sw(2.6)) + C(-24, -21, 2.3, INK, NO) + C(-10, -21, 2.3, INK, NO) + E(-29, -14, 3.6, 2.4, BLUSH, NO) + E(-6, -14, 3.6, 2.4, BLUSH, NO) + C(-17, -10, 5.4, '#8fd0ff', sw(2.2)) + C(-17, -10, 1.8, '#fff', NO)) +
      ink(P('M4 2V-54C36 -54 60 -30 60 2Z', '#ffd43b') + P('M4 2L30 -48M4 2L52 -24', '', sw(2.4)) + P('M-48 0H60C60 26 40 40 8 40S-46 26 -48 0Z', '#ff8fb0') + P('M-43 12H57', '', 'stroke="#fff" ' + sw(4)) + P('M-14 38L-28 56M24 38L38 56M-10 44H22', '', sw(5))) +
      ink(C(-30, 60, 13, '#4a4560') + C(-30, 60, 5, '#fff', sw(2.2)) + C(40, 60, 13, '#4a4560') + C(40, 60, 5, '#fff', sw(2.2))), x, y, s, r);
  }
  /* 電動滑板車：車頭朝右；(0,0) 在踏板上面，寬約 120、把手高 96 */
  function kick(x, y, s, c, r) {
    c = c || '#2fbf71';
    return put(ink(P('M46 24L30 -76', '', sw(9)) + P('M46 24L30 -76', '', 'stroke="' + c + '" ' + sw(3.6)) + P('M14 -80L44 -74', '', sw(8)) + P('M14 -80L21 -78.500', '', 'stroke="#ff8b2b" ' + sw(3.4)) + C(41, -58, 5, '#ffe45c', sw(2.2)) +
      P('M-50 4H28L40 14 34 20H-46C-56 20 -58 6 -50 4Z', c) + P('M-12 6l-7 7h7l-4 7 12-9h-7l4-5Z', '#ffe45c', sw(1.6)) + C(-48, 26, 11, '#4a4560') + C(-48, 26, 4, '#fff', sw(2)) + C(48, 26, 11, '#4a4560') + C(48, 26, 4, '#fff', sw(2)) + P('M-60 12C-58 6 -50 6 -44 10', '', sw(4))), x, y, s, r);
  }
  /* 救護車：車頭朝左；寬約 150、高約 100 */
  function ambu(x, y, s, r) {
    return put(ink(P('M-22 -46C-22 -54 -6 -54 -6 -46Z', '#e5392d') + P('M34 -46C34 -54 50 -54 50 -46Z', '#3f86f4') + P('M-34 -46H70C74 -46 76 -44 76 -40V30H-34Z', '#fff') + P('M-34 -28H-50C-54 -28 -56 -26 -58 -22L-68 0C-74 2 -76 6 -76 12V30H-34Z', '#fff') + P('M-40 -20H-49L-58 0H-40Z', '#cfeeff', sw(2.4)) +
      P('M-75 12H76V22H-75Z', '#ff6f5e', sw(2.4)) + P('M-76 16h8', '', 'stroke="#ffe45c" ' + sw(5)) + C(-44, 32, 13, '#4a4560') + C(-44, 32, 5, '#fff', sw(2.2)) + C(44, 32, 13, '#4a4560') + C(44, 32, 5, '#fff', sw(2.2))) +
      '<text x="21" y="-9" text-anchor="middle" font-size="27" font-weight="900" fill="#e5392d">救護車</text>', x, y, s, r);
  }
  /* 馬：頭朝右；寬約 160、高約 150，(0,0) 在身體中間 */
  function horse(x, y, s, r) {
    var c = '#c98a5e', d = '#6b4226';
    return put(ink(P('M-46 -12C-66 -14 -76 6 -70 30 -62 22 -54 16 -44 10Z', d)) + limb('M-34 18L-40 54', 10, '#a86f45') + limb('M34 18L40 54', 10, '#a86f45') + limb('M-24 22L-22 56', 10, c) + limb('M22 22L22 56', 10, c) +
      ink(P('M-50 -6C-52 -24 -34 -28 -12 -24 6 -21 20 -26 32 -30 50 -20 50 14 32 26 12 32 -18 32 -34 26 -46 20 -50 6 -50 -6Z', c) + P('M20 -20C24 -44 34 -62 50 -70L55 -84 63 -70C76 -64 90 -48 94 -38 95 -28 84 -25 76 -29 69 -33 64 -37 60 -36 57 -22 52 -8 44 2 34 0 24 -8 20 -20Z', c) +
        P('M14 -22C12 -48 28 -70 50 -74 60 -72 56 -62 48 -60 40 -50 36 -36 32 -16 26 -12 18 -14 14 -22Z', d) + P('M82 -47C91 -46 96 -36 93 -30 88 -25 80 -27 76 -29 74 -36 76 -43 82 -47Z', '#f0cfa8', sw(2.4)) + C(66, -55, 3.2, INK, NO) + C(67.200, -56.200, 1.1, '#fff', NO) + C(88, -36, 1.6, INK, NO) + P('M62 -39C68 -46 74 -46 78 -42', '', sw(2.2))) +
      ink(P('M-46 58h13M-29 60h13M15 60h13M34 58h13', '', sw(6))), x, y, s, r);
  }
  /* 腳踏車：車頭朝右；e 有值就是微型電動二輪車（有電池和踏板） */
  function bike(x, y, s, c, e) {
    function wh(q) { return C(q, 22, 19, 'none', sw(5)) + C(q, 22, 3, INK, NO) + P('M' + q + ' 5V39M' + (q - 17) + ' 22H' + (q + 17) + 'M' + (q - 12) + ' 10L' + (q + 12) + ' 34M' + (q + 12) + ' 10L' + (q - 12) + ' 34', '', sw(1.2) + ' opacity=".55"'); }
    return put(ink(wh(-38) + wh(38) + (e ? P('M-38 22H-6L6 6H26L18 -30', '', sw(12)) + P('M-38 22H-6L6 6H26L18 -30', '', 'stroke="' + c + '" ' + sw(6)) + P('M-32 -10H-4V12H-32Z', '#4a4560') + P('M-17 -7l-7 9h7l-4 8 12-11h-7l4-6Z', '#ffe45c', sw(1.4)) + P('M-38 -20H-4C0 -20 0 -12 -4 -12H-38C-44 -12 -44 -20 -38 -20Z', '#3a3347') + P('M18 -30L30 22M8 -36H28', '', sw(6)) + C(27, -22, 4.4, '#ffe45c', sw(2)) :
      P('M-38 22L-18 -8H20L0 22ZM-18 -8L0 22M38 22L18 -20', '', sw(8)) + P('M-38 22L-18 -8H20L0 22ZM-18 -8L0 22M38 22L18 -20', '', 'stroke="' + c + '" ' + sw(3.6)) + P('M-18 -8L-22 -18M-32 -20H-13', '', sw(6)) + P('M18 -20C18 -28 26 -30 32 -26', '', sw(5)) + C(0, 22, 6, '#fff', sw(2.4)) + P('M0 22L8 33M4 34h9', '', sw(3)))), x, y, s);
  }
  /* ──────── 第 8 章的道具：掃地機器人 ──────── */
  /* o.brow 被畫了眉毛、o.scar 有刮痕、o.off 沒開機；寬約 92、高約 50 */
  function sweep(x, y, s, o) {
    o = o || {};
    return put(ink(P('M-41 15l-13 3M-42 20l-10 8M41 15l13 3M42 20l10 8', '', sw(3)) + P('M-46 -4V13C-46 34 46 34 46 13V-4Z', '#bcd9f2') + E(0, -4, 46, 17, '#fff') + E(0, -9, 16, 5, '#dfe9f5', sw(2.2)) + C(0, -9, 2.4, '#2fbf71', sw(1.4)) +
      P('M-29 12C-13 20 13 20 29 12V20C13 28 -13 28 -29 20Z', '#2f2a44', sw(2.4)) + (o.off ? P('M-15 21h8M7 21h8', '', 'stroke="#7df0ff" ' + sw(2.6)) : E(-11, 20.5, 2.8, 3.4, '#7df0ff', NO) + E(11, 20.5, 2.8, 3.4, '#7df0ff', NO)) +
      (o.brow ? P('M-23 1L-7 8M23 1L7 8', '', sw(5.4)) : '') + (o.scar ? P('M24 -14l9 5M21 -9l9 5', '', 'stroke="#e5392d" ' + sw(2.4)) : '')), x, y, s, o.r);
  }
  window.CAST = { INK: INK, C: C, E: E, P: P, NO: NO, sw: sw, ink: ink, put: put, flip: flip, limb: limb, boom: boom, svg: svg,
    xie: xie, xieG: xieG, xHead: xHead, butt: butt, charge: charge, nap: nap, kid: kid, avatar: avatar, name: function (w) { return NAME[w] || w; }, tint: TINT,
    wallet: wallet, wallet2: wallet2, bill: bill, idcard: idcard, bench: bench, cam: cam, lawbook: lawbook, scooter: scooter, dino: dino, carton: carton, notice: notice, phone: phone, guitar: guitar, clock: clock, sheet: sheet, fw: fw, hat: hat, cart: cart, bowl: bowl, env: env, lamp: lamp, sling: sling, star: star, burst: burst, rays: rays, speed: speed, tone: tone, tea: tea, tome: tome, mitt: mitt, boxer: boxer, pup: pup, brick: brick, flame: flame, nocar: nocar, pram: pram, kick: kick, ambu: ambu, horse: horse, bike: bike, sweep: sweep };
})();
