/* store.js — 紀錄和章節（每一頁共用）
   ------------------------------------------------------------------
   紀錄一律用 law_ 開頭：本站和考照 App 在同一個網域，瀏覽器儲存空間共用，這樣才不會互相蓋掉。
     law_level base 入門 | exam 國考　law_mode full 完整 | quick 快速
     law_les {章:[讀過的講義小節]}　law_case {章:先猜的選項}　law_quiz {章:{v 題目版本, a:{題號:選的}}}　law_stamp {章:結案日期}　law_last {ch,s,l} 上次讀到（l = 講義第幾節）
     law_rev 錯題本　law_seen 每一題哪天看過（這兩個的格式寫在 review.js）　law_set 自選練習的設定（練習.html）
     law_kg {考古題的題號:選的}　law_kgset 上次在做哪一組（考古題.html）　law_kge {申論題:[自己打分時打勾的項目]}
     law_kgd {申論題、章、room:拆題和填句型的作答}（drill.js）　law_kgw {申論題:自己寫的字}　law_kgt 計時器，不跟著搬家（room.js）
     law_ver {v 看過哪一版的更新紀錄, n 正在提醒哪一版, d 從哪一天開始提醒}，不跟著搬家（首頁、關於.html）
   STORE.get(名稱, 預設) / set(名稱, 值)
   STORE.getIn(名稱, 章, 預設) / setIn(名稱, 章, 值)    一章一格的紀錄；值給 undefined 就是刪掉
   STORE.find('intro-1')    { id, s 科目, c 章 }；還沒寫好的章回傳 null
   STORE.SEC                五段：代號、導覽短名、標題、顏色、獬獬的表情和動作、獬獬說的話（快速版另外一句） */
(function () {
  'use strict';
  var mem = {};
  function get(k, d) { try { var v = localStorage.getItem(k); if (v != null) return JSON.parse(v); } catch (e) {} return k in mem ? mem[k] : d; }
  function set(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function box(k) { var o = get(k, {}); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; }
  function getIn(k, id, d) { var o = box(k); return id in o ? o[id] : d; }
  function setIn(k, id, v) { var o = box(k); if (v === undefined) delete o[id]; else o[id] = v; set(k, o); }
  function find(id) {
    var m = /^([a-z]+)-(\d+)$/.exec(id || ''), s = m && (window.JY || {})[m[1]];
    var c = s && s.ch.filter(function (x) { return x.no === +m[2] && x.sec; })[0];
    return c ? { id: id, s: s, c: c } : null;
  }
  var SEC = [
    { k: 'case', nav: '案例', t: '看案例', c: 'amber', xie: { f: 'happy', p: 'corn' }, say: '爆米花準備好了，開演！', quick: '先看劇情，一分鐘就好。' },
    { k: 'idea', nav: '講義', t: '本章講義', c: 'teal', xie: { f: 'happy', p: 'book' }, say: '翻書時間。放心，有白話。', quick: '先看精簡版，看不懂再按「講細一點」。' },
    { k: 'way', nav: '方法', t: '學方法', c: 'blue', xie: { f: 'smug', p: 'lens' }, say: '學會招式，看條文不用猜。', quick: '招式名稱先記起來。' },
    { k: 'exam', nav: '國考', t: '國考加強', c: 'purple', xie: { f: 'stern', p: 'exam' }, say: '頭帶綁好，上場了。', quick: '考前看這兩張就好。' },
    { k: 'prac', nav: '練習', t: '練習和記憶', c: 'coral', xie: { f: 'happy', p: 'stamp' }, say: '全部答對，我幫你蓋章。', quick: '重點打包好了，帶著走。' }
  ];
  window.STORE = { get: get, set: set, getIn: getIn, setIn: setIn, find: find, SEC: SEC };
})();
