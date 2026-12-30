/* room.js — 第二試申論題：申論教室，還有一題的四關（拆題、填句型、自己寫、詳解）
   （只有 考古題.html 用；放在 kg.js、drill.js 後面）
   ------------------------------------------------------------------
   網址  #room 教室　#essay-115-30120-1 一題（打開還沒過的那一關）　後面加 /clue /fill /write /ans 直接到某一關
   紀錄  law_kgd 拆題、填句型的作答（格式寫在 drill.js）　law_kge 自己打分　law_kgw { 代號: 自己寫的文字 }
         law_kgt { id, u 已經用掉幾毫秒, s 開始計時的時間 } 計時器，一次只有一個，不跟著紀錄搬家
   自己寫的文字只放進文字框，不會當成網頁內容。
   ROOM.html()            教室（用到小狗案的兩種寫法，先 KG.need 再畫；沒載到就少那一段）
   ROOM.bones(法規代號)   骨架圖　　ROOM.STAGE  四關 [代號, 名稱]
   ROOM.passed(代號)      { clue, fill, write, ans } 過了沒有　　ROOM.next(代號)  還沒過的第一關
   ROOM.DATA              教室的文字（check.js 檢查用）
   ROOM.stage(代號, 關)   一關的 HTML　　ROOM.start(代號, 關)  畫好以後接上文字框、計時器　　ROOM.stop()  離開：存檔、停掉計時 */
(function () {
  'use strict';
  var B = window.BLK, K = window.CAST, S = window.STORE, KG = window.KG, D = KG.D, DR = window.DRILL, E = B.esc, $ = function (id) { return document.getElementById(id); };
  var STAGE = [['clue', '拆題'], ['fill', '填句型'], ['write', '自己寫'], ['ans', '詳解']], LIMIT = 5200;

  /* ════════ 教室的內容 ════════ */
  var STEP = [
    { n: '讀題，圈線索', s: '「後來相當確定」這種字，一定有用', c: 'blue', h: ['先看最後一段問什麼、問幾件事，再回頭讀故事。', '每讀一句就問自己：拿掉這一句，答案會不會變？會變，就圈起來。', '日期、年齡、金額，還有「以為」「謊稱」「後來」，幾乎都是線索。'],
      eg: '小狗案寫「乙於是相當確定小狗是甲以財產犯罪方法取得」。拿掉這一句，乙就沒事了，所以要圈。', no: '看到「稀有純種」，就開始討論小狗值多少錢。小狗貴不貴，竊盜罪都一樣成立。' },
    { n: '畫關係圖', s: '誰，對誰，做了什麼', c: 'blue', h: ['一個人畫一個圈，中間畫箭頭，箭頭上寫「做了什麼」。', '題目有日期，就在旁邊畫一條時間軸。', '一兩分鐘就好，自己看得懂就行。沒有人會給你的畫打分數。'],
      eg: '小狗案有四個箭頭：甲抱走 A 的小狗、乙替甲養狗、丙拿磚塊打 A、丁燒 B 的倉庫。四個箭頭，就是四大段。', no: '沒有畫圖就動筆，寫到丁，才發現倉庫是 B 的，只好回頭插字。' },
    { n: '列爭點，排順序', s: '一個人一格，重要的多寫一點', c: 'purple', h: ['一個人一格；同一個人做了兩件事，就分兩格。', '每一格寫兩件事：可能是哪一條？卡在哪一個詞？', '有兩種說法的，打星號，寫長；沒有爭議的，一兩句帶過；題目沒問的，不寫。'],
      eg: '「丙以為 A 死了」打星號，寫長。「丙替乙看狗」不知情，一句帶過。「丙為什麼被通緝」不用寫。', no: '甲寫了滿滿兩頁，丙、丁只剩五分鐘。偏偏大部分的爭點，都在丙、丁身上。' },
    { n: '找條文', s: '寫到第幾項、第幾款', c: 'purple', h: ['考場會發法條，不用背全文，要練的是翻得快。', '寫到第幾項、第幾款，不要只寫第幾條。', '條文裡的每一個條件都對一次，尤其是「意圖」和數字。'],
      eg: '丁燒的是 B 的倉庫，要寫「刑法第 174 條第 1 項」。第 2 項是燒自己的房子，刑度差很多。', no: '只寫「依刑法第 174 條」。閱卷的人不知道你說的是哪一種。' },
    { n: '照架構寫', s: '爭點 → 規定 → 套用 → 結論', c: 'teal', h: ['標題先寫結論：誰、做了什麼、成立什麼罪、第幾條第幾項。', '每一段照四步走：爭點、規定、套用、結論。', '有爭議，兩邊都寫，再選一邊，說為什麼。'],
      eg: '往下看「同一段，兩種寫法」。高分版就是照這四步寫的。', no: '把題目的故事重講一遍，最後加一句「所以成立竊盜罪」。故事和條文，沒有接在一起。' },
    { n: '檢查', s: '標題和結論一樣嗎？每個人都寫到了嗎？', c: 'coral', h: ['留 3 到 5 分鐘。', '標題和結論一樣嗎？寫到一半改變想法，記得回頭改標題。', '每一個人、每一個問題都回答了嗎？甲、乙、丙有沒有寫錯人？'],
      eg: '無人機案的第 2 題問了兩件事：合不合法、程序怎麼走。檢查的時候數一數，兩件都要有答案。', no: '標題寫「成立竊盜罪」，寫到最後變成侵占罪，標題忘了改。' }
  ];
  var BONE = {
    crim: { n: '刑法', h: '一個罪，走一次', z: '每個罪都走完，最後再算：好幾個罪，怎麼一起罰。', r: [
      ['標題', 'purple', '先寫答案', '甲抱走小狗，成立竊盜罪（第 320 條第 1 項）'], ['構成要件', 'blue', '做了嗎？是故意的嗎？', '爭點大多在這裡，寫最長'],
      ['違法性', 'amber', '有沒有正當理由？', '例如正當防衛。沒有，就一句帶過'], ['罪責', 'coral', '能不能怪他？', '例如年紀、精神狀態。沒問題，就一句帶過'],
      ['結論', 'teal', '成立什麼罪？', '既遂還是未遂，也要寫'] ] },
    crimp: { n: '刑事訴訟法', h: '一個問題，走一次', z: '題目常常一次問好幾個問題。照題號寫，一題一個大標題。', r: [
      ['標題', 'purple', '直接回答', '法院命再執行羈押，不合法'], ['規定', 'blue', '哪一條管這件事？', '第 117 條之 1：違反了限制住居，怎麼辦'],
      ['套用', 'amber', '條件一個一個對', 'A 有沒有被關過？法官有沒有重新問話？'], ['後果', 'coral', '違反了，會怎樣？', '證據能不能用？程序要不要重來？'],
      ['結論', 'teal', '問幾件，答幾件', '合不合法、該怎麼做，兩件都要有答案'] ] }
  };
  var TALK = [
    ['標題', 'purple', '誰＋做了什麼，成立（不成立）什麼罪（第幾條第幾項）', '丁放火燒倉庫，成立放火罪（刑法第 174 條第 1 項）'],
    ['爭點', 'purple', '〔題目的事實〕，是否〔條文的字〕？', '小狗未繫頸圈、在外走動，是否仍在 A 的持有之中？'],
    ['規定', 'blue', '所謂〔條文的字〕，是指……（出處）。', '寄藏贓物，是指受寄他人的贓物，為之隱藏（最高法院 51 年台上字第 87 號參照）。'],
    ['套用', 'amber', '本件〔題目的事實〕，因此〔符合或不符合〕〔條文的字〕。', '甲趁四下無人抱上車載走，已破壞 A 的持有，並建立自己的持有。'],
    ['兩說', 'coral', '一說認為……；另一說認為……。本文採前者，因為……。', '否定說認為，收下的時候就要有故意；肯定說認為，寄藏一直在持續。本文採肯定說，因為乙每多藏一天，A 就更難找回小狗。'],
    ['競合', 'teal', '〔誰〕以一行為觸犯數罪，為想像競合，依刑法第 55 條，從一重處斷。', '丁以一個放火行為觸犯數罪，為想像競合，依刑法第 55 條，從一重的放火罪處斷。'],
    ['結論', 'teal', '綜上，〔誰〕成立〔罪名〕（〔第幾條第幾項〕）。', '綜上，乙成立寄藏贓物罪（刑法第 349 條第 1 項）。']
  ];
  /* 七種句型的練習：雨傘案（自己編的） */
  var RAIN = { w: 'crim', q: '下雨天，乙進餐廳吃飯，把雨傘放在門口的傘架。甲吃飽出來，明知不是自己的，還是撐走了。', fill: [
    { k: '標題', h: '先寫答案', s: '甲撐走乙的雨傘，成立[1]（刑法第 320 條[2]）', b: [[['竊盜罪', '侵占罪', '失禮罪'], '標題要寫出罪名。「失禮」是真的，但是刑法沒有這個罪。'], [['第 1 項', '第 2 項', '第 3 項'], '雨傘是動產，看第 1 項。第 2 項是竊佔別人的不動產，第 3 項是未遂。']] },
    { k: '爭點', h: '點出卡在哪裡', s: '雨傘放在門口的傘架，乙人在店內，是否仍在乙的[1]之中？', b: [[['持有', '所有權', '視線'], '雨傘一直是乙的，所有權沒有問題。有問題的是：乙走開了，還算不算在乙的掌控裡。']] },
    { k: '規定', h: '寫出標準', s: '持有是否存在，應依[1]判斷。', b: [[['一般社會觀念', '甲的說法', '店家的心情'], '規定句寫的是**標準**，不是哪一個人的想法。']] },
    { k: '套用', h: '把事實放進去', s: '乙只是入店用餐，[1]，雨傘仍在乙的持有之中。甲[2]，已破壞乙的持有，並建立自己的持有。', b: [[['隨時會回來拿', '不喜歡淋雨', '很愛那把傘'], '這個事實，才撐得起「還在掌控裡」。'], [['撐著離開', '看了一眼', '問了店員'], '要寫出「拿走」的動作。']] },
    { k: '兩說', h: '換回小狗案：選一邊，要說理由', s: '乙後來才知道小狗是贓物，是否成立寄藏贓物罪，有肯定說和否定說。本文採肯定說，因為[1]。', b: [[['乙每多藏一天，A 就更難找回小狗', '老師上課的時候這樣說', '乙看起來就很可疑'], '「因為」後面，要寫這條法律在保護什麼。']] },
    { k: '競合', h: '換一個案子：甲丟一顆石頭，打破乙的窗戶，又打傷屋裡的丙', s: '甲以[1]行為觸犯毀損罪和過失傷害罪，為[2]，依刑法第 55 條，從一[3]處斷。', b: [[['一個', '兩個', '好幾個'], '石頭只丟了一次。'], [['想像競合', '數罪併罰', '不另處罰'], '一個行為、好幾個罪，是想像競合。'], [['重', '輕', '半'], '從一重，就是照最重的那一個罪來判。']] },
    { k: '結論', h: '回到雨傘案：收尾', s: '綜上，甲成立[1]。', b: [[['竊盜罪（刑法第 320 條第 1 項）', '雨天最常見的那種罪', '犯罪，應該道歉'], '結論要寫罪名和條項，還要和標題一樣。']] }
  ] };
  /* 考選部公布的評分要點裡，閱卷委員提到的失分原因（用自己的話寫；[原因, 哪一年哪一科, 用第幾步補救]） */
  var LOST = [
    ['條文沒有寫到第幾項、第幾款', '111、112 年刑法', 4],
    ['故事重講一遍，就直接下結論', '111 年刑法、112 年憲法與行政法', 5],
    ['答案對了，但是沒有寫理由', '111 年民法、112 年民事訴訟法', 5],
    ['看到關鍵字就背公式，沒有先看清楚事實', '111 年刑法', 1],
    ['看錯題目，或自己替題目加事實', '112 年民事訴訟法、114 年刑事訴訟法', 1],
    ['架構很漂亮，卻沒有寫到爭點', '114 年刑法', 3],
    ['好幾個爭點混在一起寫，看不出在處理哪一個', '114 年刑事訴訟法', 3],
    ['時間先後、誰是誰，沒有先理清楚', '114 年刑事訴訟法', 2],
    ['寫了一大段，和題目沒有關係', '112 年民事訴訟法、114 年刑法', 3],
    ['沒有先排順序，刪來刪去、插來插去', '111、112 年刑法', 3],
    ['前面寫太多，最後一題來不及', '111、114 年刑事訴訟法', 3],
    ['用了已經修正的舊法', '111 年勞動社會法、112 年刑事訴訟法', 4],
    ['甲、乙、丙寫錯人，前後對不起來', '112 年民法', 6]
  ];
  var FACT = [
    ['用電腦打字', '民國 115 年起，第二試改用電腦作答。題目和法條還是紙本，可以在上面圈線索、畫關係圖。'],
    ['寫多少才夠', '一題最多 5,200 字。考選部抽樣看錄取的人，多半不到 3,000 字，平均不到 2,500 字。寫得多，不等於分數高。'],
    ['輸入法', '注音、倉頡、速成、大易、行列、拼音、嘸蝦米、自然，一共 8 種。不能用自己加的詞庫。'],
    ['會不會不見', '系統每 10 秒自動存一次。'],
    ['先試打', '第一節考試前 20 分鐘、其他節前 10 分鐘，可以先登入練習。'],
    ['時間', '刑法與刑事訴訟法考 3 小時，兩大題，一共 200 分。'],
    ['想用紙筆', '要事先申請，當天才說就來不及了。']
  ];
  var N = 'https://wwwc.moex.gov.tw/main/news/wfrmNews.aspx?kind=3&amp;menu_id=42&amp;news_id=';
  function out(u, t) { return '<a href="' + u + '" target="_blank" rel="noopener">' + t + '</a>'; }

  /* ════════ 畫面 ════════ */
  function sub(id, h, p) { return '<div class="sub" id="r-' + id + '"><h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; }
  function ol(l) { return '<ol class="kst">' + l.map(function (s) { return '<li>' + B.rich(s) + '</li>'; }).join('') + '</ol>'; }
  function bones(w) {
    var b = BONE[w];
    return B.within(w, function () {
      return '<h3>' + b.n + '：' + b.h + '</h3><ol class="rm-b">' + b.r.map(function (r) { return '<li data-c="' + r[1] + '" data-say="' + E(r[0] + '。' + r[2] + r[3]) + '"><b>' + r[0] + '</b><span>' + E(r[2]) + '</span><small>' + B.rich(r[3]) + '</small></li>'; }).join('') + '</ol><p class="told">' + E(b.z) + '</p>';
    });
  }
  /* 講義每一章練的那一招 */
  function tricks() {
    var l = [];
    Object.keys(window.JY).forEach(function (k) { window.JY[k].ch.forEach(function (c) { var b = c.sec && c.sec.exam.filter(function (z) { return z.t === 'drill'; })[0]; if (b) l.push({ id: k + '-' + c.no, no: c.no, b: b }); }); });
    return l;
  }
  function html() {
    var x = KG.get('115-30120-1'), J = [['six', '六步'], ['bone', '骨架'], ['two', '兩種寫法'], ['talk', '句型'], ['lost', '失分原因'], ['fact', '考場']];
    return '<div class="wrap pg"><div class="hello">' + K.xie({ f: 'smug', p: 'book' }) + '<p class="bal">申論題不是比誰背得多，是比誰說得清楚。跟我走六步，一步一步來。</p></div>' +
      '<nav class="chips ej" aria-label="跳到教室的其他部分">' + J.map(function (r) { return '<button type="button" class="tbtn" data-jump="r-' + r[0] + '">' + r[1] + '</button>'; }).join('') + '</nav>' + (window.TTS && window.TTS.ok ? '<div class="btnrow kgo">' + window.TTS.btn() + '</div>' : '') +
      sub('six', '六步寫完一題', '點一步，看做法和例子。例子都用同一題：115 年刑法的小狗案。') +
      '<div class="card"><ol class="rm-6">' + STEP.map(function (s, i) {
        return '<li id="r-s' + (i + 1) + '" data-c="' + s.c + '" data-say="' + E('第 ' + (i + 1) + ' 步，' + s.n + '。' + s.s) + '"><details><summary><i>' + (i + 1) + '</i><span><b>' + s.n + '</b><small>' + s.s + '</small></span></summary>' + ol(s.h) + B.eg([s.eg]) + B.eg([s.no], 1) + '</details></li>';
      }).join('') + '</ol></div>' +
      sub('bone', '骨架：先立起來，再填內容', '不同科目，骨架不一樣。') +
      '<div class="card"><div class="segc" role="group" aria-label="選科目">' + Object.keys(BONE).map(function (k, i) { return '<button type="button" data-bone="' + k + '" class="' + (i ? '' : 'on') + '" aria-pressed="' + !i + '">' + BONE[k].n + '</button>'; }).join('') + '</div><div id="bone">' + bones('crim') + '</div></div>' +
      sub('two', '同一段，兩種寫法', '同一個人、同一件事。差在哪裡？') + (x ? KG.pen(x.pen, x.w) : '<div class="card"><p>這一段要連上網路才看得到，等一下再回來看。</p></div>') +
      sub('talk', '七種句型，寫起來就順', '中括號裡換成你那一題的內容。') +
      '<div class="card rm-t">' + TALK.map(function (r) { return '<div data-c="' + r[1] + '"><b>' + r[0] + '</b><p class="rm-m" data-say>' + E(r[2]) + '</p>' + B.eg([r[3]]) + '</div>'; }).join('') + '</div>' +
      '<div class="card rm-q" data-c="amber"><h3>換你：雨傘案</h3><p data-say>' + E(RAIN.q) + '</p><p class="told">七個句子，把空格填起來。填錯沒關係，會告訴你為什麼。</p></div>' +
      DR.html('room', RAIN, ['fill'], { end: won('七種句型', '雨傘記得還給人家。接下來，拿真的考古題來寫。', '雨傘記得還給人家，選錯的理由再看一次。接下來，拿真的考古題來寫。', '115-30120-1', '去寫小狗案') }) +
      sub('lost', '閱卷委員常說的失分原因', '每一個原因，都有一步可以補救。') +
      '<div class="card"><ul class="rm-l">' + LOST.map(function (r) { return '<li><span><b data-say>' + r[0] + '</b><small>' + r[1] + '</small></span><button type="button" class="tbtn" data-step1="' + r[2] + '">第 ' + r[2] + ' 步</button></li>'; }).join('') + '</ul>' +
      '<p class="told">整理自考選部公布的評分要點，用自己的話寫：' + out(N + '4841', '111 年') + '、' + out(N + '6190', '112 年') + '、' + out(N + '7714', '114 年') + '。113 年沒有查到，115 年的還沒有公布。</p></div>' +
      sub('fact', '考場長什麼樣子', '第二試怎麼考，先知道就不慌。') +
      '<div class="card"><dl class="rm-f">' + FACT.map(function (r) { return '<div><dt data-say>' + r[0] + '</dt><dd data-say>' + E(r[1]) + '</dd></div>'; }).join('') + '</dl><div class="btnrow kgo"><a class="tbtn" href="https://wwwc.moex.gov.tw/Main/content/wfrmContent.aspx?menu_id=6451" target="_blank" rel="noopener">官方：第二試專區、模擬作答</a></div>' +
      '<p class="told">來源：考選部的' + out(N + '7708', '新聞稿') + '和' + out(N + '7734', '常見問答') + '。查證日期：民國 115 年 12 月 27 日。報名前，再看一次最新的公告。</p></div>' +
      sub('more', '接著練', '講義每一章，都練一招；考古題，一題練四關。') +
      '<div class="card"><ol class="kgl">' + tricks().map(function (r) { var y = DR.done(r.id, r.b, ['tap', 'ask', 'sort', 'fill']); return '<li><a href="講義.html#' + r.id + '/drill" data-lv="exam"' + (y ? ' class="y"' : '') + '><span>' + E(B.plain(r.b.h)) + '</span><i>' + (y ? '練過了' : '第 ' + r.no + ' 章') + '</i></a></li>'; }).join('') + '</ol></div>' +
      '<div class="nx"><a class="go wide" href="#essay">去選一題考古題</a></div></div>';
  }

  /* ---- 四關 ---- */
  function got(id) { var a = S.getIn('law_kge', id, null); return Array.isArray(a) ? a : []; }
  function text(id) { var t = S.getIn('law_kgw', id, ''); return typeof t === 'string' ? t : ''; }
  function count(s) { return s.replace(/\s/g, '').length; }
  function passed(id) {
    var e = D.es[id], s = DR.state(id, e), n = function (o) { return Object.keys(o).length; };
    return { clue: !!s.k && n(s.a) >= e.z[0] && n(s.l) >= e.z[1], fill: n(s.f) >= e.z[2], write: !!s.w, ans: got(id).length > 0 };
  }
  function next(id) { var p = passed(id), k = STAGE.filter(function (s) { return !p[s[0]]; })[0]; return k ? k[0] : 'ans'; }
  /* 一關做完：全對、有錯，各說各的話 */
  function won(t, good, bad, to, b) { return function (ok, all) { var y = ok === all; return '<div class="done card">' + K.xie(y ? { f: 'happy', p: 'stamp' } : { f: 'smile', p: 'book' }) + '<div class="tx"><b>' + t + (y ? '，全部答對！' : '做完了，答對 <span class="nw">' + ok + '／' + all + '。</span>') + '</b>' + (y ? good : bad) + '<div class="act"><a class="gobtn" href="#essay-' + to + '">' + b + '</a></div></div></div>'; }; }
  function asked(x, open) { return '<details class="card more wr-q"' + (open ? ' open' : '') + '><summary>看題目</summary><div class="ekq">' + x.q.map(function (s) { return '<p>' + KG.raw(s) + '</p>'; }).join('') + '</div></details>'; }

  function stage(id, k) {
    var x = KG.get(id), o = { w: x.w, v: x.v, grave: x.grave, ask: x.ask, sort: x.sort, fill: x.fill, tap: { q: x.q, clue: x.clue } }, h = '';
    if (k === 'clue') h = '<div class="hello">' + K.xie({ f: 'smug', p: 'lens' }) + '<p class="bal">先不要急著寫。出題的人把線索藏在故事裡，我們先把它們找出來。</p></div>' +
      DR.html(id, o, ['tap', 'ask', 'sort'], { head: { tap: ['第 1 步　圈線索', E(D.es[id].t) + '（' + x.p + ' 分）'], ask: ['第 2 步　線索在問什麼', '圈得出來，還要知道它想考什麼。'], sort: ['第 3 步　分輕重', '重要的寫長，不重要的少寫，沒問的不寫。'] },
        end: won('拆題', '爭點都在你手上了。接下來，把句子寫順。', '漏掉的、選錯的，理由再看一次。接下來，把句子寫順。', id + '/fill', '下一關：填句型') });
    else if (k === 'fill') h = '<div class="hello">' + K.xie({ f: 'smile', p: 'book' }) + '<p class="bal">申論題的句子有固定的樣子。把空格填起來，多填幾次，手就記住了。</p></div>' + asked(x) +
      DR.html(id, o, ['fill'], { end: won('填句型', '骨架和句子都有了。找一段安靜的時間，自己寫一次。', '選錯的句子，理由再看一次。找一段安靜的時間，自己寫一次。', id + '/write', '下一關：自己寫') });
    else if (k === 'write') h = write(id, x);
    else h = mine(id) + KG.essay(id, got(id), passed(id).clue ? '對答案囉！漏掉的爭點，拿紅筆補在旁邊，下次就會記得。' : '還沒自己試過？先去「拆題」把線索圈出來，再回來對答案，印象會深很多。');
    return '<div class="wrap pg">' + h + '<div class="nx">' + (k === 'ans' ? '' : '<p class="again"><a class="tbtn" href="#room">忘了怎麼寫？去申論教室</a></p>') + '<a class="' + (k === 'ans' ? 'go wide' : 'tbtn') + '" href="#essay">回申論題</a></div></div>';
  }

  /* ---- 自己寫：格子裡的提示、「放進骨架」的內容 ---- */
  var HINT = { crim: '一、甲……，成立……罪（刑法第…條第…項）', crimp: '一、……，合法／不合法（刑事訴訟法第…條第…項）' };
  var BLANK = {
    crim: '一、甲＿＿＿＿，成立＿＿＿罪（刑法第＿條第＿項）\n（一）爭點：\n（二）規定：\n（三）套用：\n（四）結論：\n\n二、乙＿＿＿＿，成立＿＿＿罪（刑法第＿條第＿項）\n（一）爭點：\n（二）規定：\n（三）套用：\n（四）結論：\n\n三、結論\n甲：\n乙：\n',
    crimp: '一、＿＿＿＿，合法／不合法（刑事訴訟法第＿條第＿項）\n（一）爭點：\n（二）規定：\n（三）套用：\n（四）結論：\n\n二、＿＿＿＿，合法／不合法（刑事訴訟法第＿條第＿項）\n（一）爭點：\n（二）規定：\n（三）套用：\n（四）結論：\n\n三、結論\n1.\n2.\n'
  };
  function clock(id) { var t = S.get('law_kgt', null); return t && typeof t === 'object' && t.id === id ? t : null; }
  function used(t) { return t ? (+t.u || 0) + (t.s ? Math.max(0, Date.now() - t.s) : 0) : 0; }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function mmss(s) { return Math.floor(s / 60) + ':' + two(Math.floor(s % 60)); }
  function write(id, x) {
    return '<div class="hello">' + K.xie({ f: 'stern', p: 'exam' }) + '<p class="bal">現在的考場是打字作答，所以這裡也用打的。不用一次寫完，寫的字會存在這台裝置裡。</p></div>' + asked(x, 1) +
      '<div class="card wr-c"><h3>計時：' + x.m + ' 分鐘</h3><p class="wr-t"><b id="wrT" role="timer">' + x.m + ':00</b><span id="wrN"></span></p><div class="btnrow kgo"><button type="button" class="gobtn" data-w="run">開始計時</button><button type="button" class="tbtn" data-w="zero">從頭計時</button></div></div>' +
      '<div class="card wr-c"><h3><label for="wrX">寫在這裡</label></h3><textarea id="wrX" rows="14" maxlength="20000" placeholder="' + HINT[x.k[0]] + '"></textarea><p class="told" id="wrC" aria-live="off"></p>' +
      '<div class="btnrow kgo"><button type="button" class="tbtn" data-w="bone">放進骨架</button><button type="button" class="tbtn" data-w="copy">複製</button><button type="button" class="tbtn" data-w="wipe">清掉</button></div><p class="told">想請人看，按「複製」就能貼給別人。</p></div>' +
      '<button type="button" class="go wide" data-w="done">寫好了，對答案</button><p class="told">寫在紙上也可以，寫完一樣按這裡。</p>';
  }
  /* 詳解最上面：自己寫的 */
  function mine(id) {
    var t = text(id), c = clock(id), n = count(t); if (!n) return '';
    return '<div class="card wr-c"><h3>你寫的</h3><p>一共 ' + n.toLocaleString() + ' 字' + (used(c) > 6e4 ? '，用了 ' + Math.round(used(c) / 6e4) + ' 分鐘' : '') + '。先對爭點，再一格一格打分。</p><details class="more"><summary>打開我寫的</summary><textarea id="wrM" rows="12" readonly aria-label="你寫的"></textarea></details></div>';
  }

  var NOW = null, tick = 0, late = 0;
  function save() { var t = $('wrX'); clearTimeout(late); late = 0; if (NOW && t) S.setIn('law_kgw', NOW, t.value.trim() ? t.value.slice(0, 20000) : undefined); }
  function tell() {
    var n = count($('wrX').value), e = $('wrC');
    e.innerHTML = '<b>' + n.toLocaleString() + '</b> 字' + (n > LIMIT ? '，超過考場上限 ' + (n - LIMIT).toLocaleString() + ' 字' : '（考場上限 5,200 字）'); e.classList.toggle('over', n > LIMIT);
  }
  function grow() { var t = $('wrX'), y = scrollY; t.style.height = 'auto'; t.style.height = Math.max(t.scrollHeight + 4, 260) + 'px'; if (scrollY !== y) scrollTo(0, y); }
  function face() {
    var x = KG.get(NOW), t = clock(NOW), u = used(t) / 1000, left = x.m * 60 - u, at = 0, i, b = document.querySelector('[data-w=run]');
    if (!$('wrT')) return;
    $('wrT').textContent = left >= 0 ? mmss(left) : '超過 ' + mmss(-left); $('wrT').classList.toggle('over', left < 0);
    for (i = 0; i < x.time.length - 1 && u >= (at + x.time[i][1]) * 60; i++) at += x.time[i][1];
    $('wrN').innerHTML = !t ? '照考場的時間寫一次，才知道自己會卡在哪裡。' : left < 0 ? '時間到了。把這一句寫完，最後補上結論。' : '現在應該在：<b>' + E(x.time[i][0]) + '</b>（到 ' + mmss(Math.max(0, (x.m - at - x.time[i][1]) * 60)) + ' 為止）';
    b.textContent = !t ? '開始計時' : t.s ? '暫停' : '繼續'; document.querySelector('[data-w=zero]').hidden = !t;
  }
  function run(on) { clearInterval(tick); tick = on ? setInterval(face, 1000) : 0; face(); }
  function start(id, k) {
    var t; NOW = id;
    if (k === 'ans') { t = $('wrM'); if (t) t.value = text(id); return; }
    if (k !== 'write') return;
    t = $('wrX'); t.value = text(id); tell(); grow();
    t.addEventListener('input', function () { tell(); grow(); clearTimeout(late); late = setTimeout(save, 400); });
    run(!!(clock(id) || {}).s);
  }
  function stop() { if (NOW) save(); clearInterval(tick); tick = 0; NOW = null; }
  addEventListener('pagehide', function () { if (NOW) save(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden && NOW) save(); });

  /* 按鈕上的字換一下，3.5 秒後變回來（每個按鈕各記各的） */
  function said(b, t, back) { b.textContent = t; clearTimeout(b._t); b._t = setTimeout(function () { b.textContent = back; delete b.dataset.sure; }, 3500); }
  function press(b) {
    var k = b.dataset.w, t = $('wrX'), c = clock(NOW), x = KG.get(NOW), id = NOW;
    if (k === 'run') {
      if (!c) c = { id: NOW, u: 0, s: Date.now() }; else if (c.s) { c.u = used(c); c.s = 0; } else c.s = Date.now();
      S.set('law_kgt', c); return run(!!c.s);
    }
    if (k === 'zero') { S.set('law_kgt', null); return run(false); }
    if (k === 'bone') { t.value = (t.value.trim() ? t.value.replace(/\s+$/, '') + '\n\n' : '') + BLANK[x.k[0]]; tell(); grow(); save(); t.focus({ preventScroll: true }); return said(b, '放好了', '放進骨架'); }
    if (k === 'copy') {
      if (!t.value.trim()) return said(b, '還沒有字', '複製');
      var hand = function () { t.focus(); t.select(); said(b, '選起來了，請長按複製', '複製'); };
      return navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t.value).then(function () { said(b, '複製好了', '複製'); }, hand) : hand();
    }
    if (k === 'wipe') {
      if (!t.value.trim()) return said(b, '本來就是空的', '清掉');
      if (!b.dataset.sure) { said(b, '真的清掉？再按一次', '清掉'); b.dataset.sure = 1; return; }
      t.value = ''; tell(); grow(); save(); delete b.dataset.sure; return said(b, '清掉了', '清掉');
    }
    if (k === 'done') { save(); if (c && c.s) { c.u = used(c); c.s = 0; S.set('law_kgt', c); } DR.wrote(id, D.es[id]); location.hash = 'essay-' + id + '/ans'; }
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-w],[data-bone],[data-step1]'), d = t && t.dataset; if (!t) return;
    if (d.w) { if (NOW) press(t); return; }
    if (d.bone) { t.parentNode.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b === t); b.setAttribute('aria-pressed', b === t); }); $('bone').innerHTML = bones(d.bone); return; }
    var s = $('r-s' + d.step1); s.querySelector('details').open = true; s.scrollIntoView({ block: 'center' }); s.querySelector('summary').focus({ preventScroll: true });
  });

  window.ROOM = { DATA: { STEP: STEP, BONE: BONE, TALK: TALK, RAIN: RAIN, LOST: LOST, FACT: FACT }, html: html, bones: bones, STAGE: STAGE, passed: passed, next: next, stage: stage, start: start, stop: stop };
})();
