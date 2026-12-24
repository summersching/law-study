/* prefs.js — 顯示設定（右上角 Aa：字級、主題）、狀態列顏色、分段按鈕自動捲到選中的那格
   ------------------------------------------------------------------
   放在 <head> 直接載入，畫面出來前就套用，不會閃一下。
   儲存：law_font（15px|16px|18px|20px）、law_theme（auto|pop|warm|white|dark）。自動 = 白天繽紛、手機深色模式用深色。
   名稱用 law_ 開頭：本站和考照 App 在同一個網域，瀏覽器儲存空間共用，這樣才不會互相蓋掉。 */
(function () {
  'use strict';
  var R = document.documentElement;
  var FONT = [['15px', '小'], ['16px', '標準'], ['18px', '大'], ['20px', '特大']];
  var THEME = [['auto', '自動'], ['pop', '繽紛'], ['warm', '暖米'], ['white', '清爽白'], ['dark', '深色']];
  function get(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var cur = { font: get('law_font', '16px'), theme: get('law_theme', 'auto') };
  function apply() {
    R.style.fontSize = cur.font; R.style.setProperty('--fz', Math.max(1, parseFloat(cur.font) / 16));
    if (cur.theme === 'auto') R.removeAttribute('data-theme'); else R.setAttribute('data-theme', cur.theme);
    R.style.colorScheme = cur.theme === 'auto' ? 'light dark' : cur.theme === 'dark' ? 'dark' : 'light';
  }
  apply();
  /* 手機最上面狀態列的顏色 = 頁面底色；換主題、換科目時呼叫 */
  window.LAWTINT = function () {
    var c = getComputedStyle(document.body).backgroundColor;
    document.querySelectorAll('meta[name=theme-color]').forEach(function (m) { m.content = c; });
  };
  try { matchMedia('(prefers-color-scheme:dark)').addEventListener('change', function () { window.LAWTINT(); }); } catch (e) {}

  function panel() {
    var host = document.querySelector('header .wrap');
    if (!host) return;
    var b = document.createElement('button'), p = document.createElement('div');
    b.id = 'aaBtn'; b.type = 'button'; b.textContent = 'Aa';
    b.setAttribute('aria-label', '顯示設定：字級和主題'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'aaPanel');
    p.id = 'aaPanel'; p.hidden = true;
    function row(g, list) { return '<div class="segc" data-g="' + g + '">' + list.map(function (x) { return '<button type="button" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>'; }
    p.innerHTML = '<p class="pl">字級</p>' + row('font', FONT) + '<p class="pl">主題</p>' + row('theme', THEME);
    host.appendChild(b); host.appendChild(p);
    function sync() {
      p.querySelectorAll('[data-v]').forEach(function (x) {
        var on = cur[x.parentNode.dataset.g] === x.dataset.v;
        x.classList.toggle('on', on); x.setAttribute('aria-pressed', on);
      });
    }
    function open(o) { p.hidden = !o; b.setAttribute('aria-expanded', o); }
    sync();
    b.addEventListener('click', function (e) { e.stopPropagation(); open(p.hidden); });
    p.addEventListener('click', function (e) {
      e.stopPropagation();
      var x = e.target.closest('[data-v]'); if (!x) return;
      var g = x.parentNode.dataset.g;
      cur[g] = x.dataset.v; set('law_' + g, cur[g]); apply(); sync(); window.LAWTINT();
    });
    document.addEventListener('click', function () { open(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !p.hidden) { open(false); b.focus(); } });
  }

  /* 分段按鈕一排放不下時，把選中的那格捲進看得到的地方 */
  window.SEGSHOW = function (el) {
    var on = el && el.querySelector('.on');
    if (!on || el.scrollWidth <= el.clientWidth + 1) return;
    var a = el.getBoundingClientRect(), r = on.getBoundingClientRect();
    if (r.left < a.left + 8) el.scrollLeft -= a.left + 8 - r.left;
    else if (r.right > a.right - 8) el.scrollLeft += r.right - a.right + 8;
  };
  function ready() { panel(); window.LAWTINT(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
