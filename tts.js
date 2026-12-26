/* tts.js — 朗讀：一段一段唸，正在唸的那段加外框（講義、考古題共用；放在 blocks.js 後面）
   ------------------------------------------------------------------
   用手機內建的語音，沒有錄音檔。畫面上有 data-say 的地方才唸；data-say 有寫字就唸那些字，沒寫就唸畫面上的字。
   TTS.btn()      朗讀按鈕（這台裝置不能朗讀就是空的），按了呼叫 TTS.play(按鈕)
   TTS.play(按鈕) 唸按鈕所在的那一節（.lesg）或那一段（.sec），沒有分段就唸整頁；再按一次停止
   TTS.show       捲到正在唸的地方，頁面可以換成自己的捲動方法 */
(function () {
  'use strict';
  var B = window.BLK, syn = window.speechSynthesis, ok = !!(syn && window.SpeechSynthesisUtterance), list = [], cur = null, btn = null, run = 0, keep = null, T;
  function voice() {
    var v = syn.getVoices(), f = function (re) { return v.filter(function (x) { return re.test(x.lang.replace('_', '-')); })[0]; };
    return f(/^zh-(TW|Hant)/i) || f(/^zh/i) || null;
  }
  function text(e) { return (e.dataset.say || e.textContent).replace(/\u00a0/g, ' ').replace(/→/g, '，').replace(/[①②③④⑤⑥⑦]/g, function (c) { return '第' + '一二三四五六七'['①②③④⑤⑥⑦'.indexOf(c)] + '，'; }).replace(/[「」『』]/g, '').trim(); }
  function face(on, t) { if (!btn) return; btn.classList.toggle('on', on); btn.setAttribute('aria-pressed', on); btn.innerHTML = B.icon(on ? 'stop' : 'say') + '<span>' + (t || (on ? '停止' : '朗讀')) + '</span>'; }
  function stop(t) { run++; if (ok) syn.cancel(); if (cur) cur.classList.remove('saying'); cur = null; list = []; face(false, t); btn = null; }
  function next(id) {
    if (id !== run) return;
    if (cur) cur.classList.remove('saying');
    cur = list.shift();
    if (!cur) return stop();
    var box = cur.closest('details.law'); if (box && !cur.closest('summary')) box.open = true;
    var r = cur.getBoundingClientRect();
    if (r.top < 60 || r.bottom > innerHeight - 20) T.show(cur, 'center');
    cur.classList.add('saying');
    var u = keep = new SpeechSynthesisUtterance(text(cur)), v = voice();
    u.lang = 'zh-TW'; if (v) u.voice = v;
    u.onend = function () { next(id); };
    u.onerror = function (e) { if (id === run) stop(e.error === 'canceled' || e.error === 'interrupted' ? '' : '沒有中文語音'); };
    syn.speak(u);
  }
  function play(b) {
    var same = b === btn; stop(); if (same) return;
    btn = b;
    list = [].filter.call((b.closest('.lesg,.sec') || document.querySelector('main')).querySelectorAll('[data-say]'), function (e) {
      if (e.closest('.hidezh') && e.closest('.zh')) return false;
      /* 收起來的條文也唸（唸到時自動打開）；其他收起來的東西，例如擬答，不唸 */
      var d = e.closest('details:not([open])');
      return d ? d.matches('.law') && !d.parentElement.closest('details:not([open])') : e.getClientRects().length > 0;
    });
    face(true); next(run);
  }
  if (ok) syn.getVoices();
  T = window.TTS = { ok: ok, play: play, stop: stop, btn: function () { return ok ? '<button type="button" class="say" data-saybtn>' + B.icon('say') + '<span>朗讀</span></button>' : ''; }, show: function (e, block) { e.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: block || 'start' }); } };
  addEventListener('pagehide', function () { stop(); });
})();
