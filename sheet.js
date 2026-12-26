/* sheet.js — 從下面滑上來的小視窗（每一頁共用；放在 blocks.js 後面）
   ------------------------------------------------------------------
   頁面上只要有 data-law="civil-805" 條文、data-term="要件" 用語、data-big="venn" 放大圖，點了就會打開。
   SHEET.open(標題, 內容 HTML)　SHEET.shut()　SHEET.el 小視窗本身
   不支援 <dialog> 的舊瀏覽器：改用固定在下方的方塊（.old）。 */
(function () {
  'use strict';
  var B = window.BLK, d = document.createElement('dialog');
  d.className = 'sheet'; d.id = 'sheet'; d.setAttribute('aria-labelledby', 'shT');
  d.innerHTML = '<div class="sh-h"><b id="shT"></b><button type="button" class="sh-x">關閉</button></div><div class="sh-b" id="shB"></div>';
  document.body.appendChild(d);
  var T = d.querySelector('#shT'), H = d.querySelector('#shB');

  function open(title, html) {
    T.textContent = title; H.innerHTML = html;
    if (!d.hasAttribute('open')) { if (d.showModal) d.showModal(); else { d.classList.add('old'); d.setAttribute('open', ''); } }
    d.scrollTop = 0;
  }
  function shut() { if (!d.hasAttribute('open')) return; if (d.close) d.close(); else d.removeAttribute('open'); }
  d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('.sh-x,a[href]:not([target])')) shut(); });

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-law],[data-term],[data-big]');
    if (!t) return;
    var x = t.dataset;
    if (x.law) open('條文', B.law(x.law));
    else if (x.term) open(x.term, '<p>' + B.rich(window.TERMS[x.term] || '') + '</p>');
    else open('放大圖（可以左右滑）', '<div class="big">' + window.FIGS.draw(x.big) + '</div>');
  });
  /* 用 a 做的按鈕：鍵盤也能按 */
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('a[role=button]')) { e.preventDefault(); e.target.click(); }
  });
  window.SHEET = { open: open, shut: shut, el: d };
})();
