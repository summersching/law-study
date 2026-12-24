/* pwa.js — 啟用離線功能；有新版時在畫面下方提醒，按了才更新（不打斷正在讀的內容）
   直接用檔案開（file://）或瀏覽器不支援時會自動略過。 */
(function () {
  'use strict';
  if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
  function toast() {
    if (document.getElementById('swNew')) return;
    var d = document.createElement('div');
    d.id = 'swNew'; d.className = 'toast'; d.setAttribute('role', 'status');
    d.innerHTML = '<span>有新的內容</span><button type="button" class="y">更新</button><button type="button" class="n">晚點</button>';
    d.querySelector('.y').onclick = function () { location.reload(); };
    d.querySelector('.n').onclick = function () { d.remove(); };
    document.body.appendChild(d);
  }
  addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      navigator.serviceWorker.ready.then(function (r) { if (r.active) r.active.postMessage({ type: 'heal' }); });
      reg.addEventListener('updatefound', function () {
        var w = reg.installing, had = !!navigator.serviceWorker.controller;
        if (w && had) w.addEventListener('statechange', function () { if (w.state === 'activated') toast(); });
      });
    }).catch(function () {});
  });
})();
