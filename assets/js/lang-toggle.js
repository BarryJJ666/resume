/**
 * Language Toggle — English / 中文
 *
 * Works by setting a data-lang="en|zh" attribute on <html>.
 * CSS selectors (html[data-lang="zh"] .lang-zh { display: revert; }) do
 * the actual show/hide, so there is no inline-style vs. CSS-rule conflict.
 */
(function () {
  var KEY = 'preferred-lang';

  function setLang(lang) {
    // Let CSS handle all show/hide via attribute selector
    document.documentElement.setAttribute('data-lang', lang);

    // Update every toggle button's label
    var btns = document.querySelectorAll('.lang-toggle-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].textContent = lang === 'zh' ? 'English' : '中文';
      btns[i].setAttribute('title', lang === 'zh' ? 'Switch to English' : '切换为中文');
    }

    // Persist preference
    try { localStorage.setItem(KEY, lang); } catch (e) { /* private browsing */ }
  }

  // Exposed globally so onclick="toggleLang()" works
  window.toggleLang = function () {
    var current = 'en';
    try { current = localStorage.getItem(KEY) || 'en'; } catch (e) {}
    setLang(current === 'zh' ? 'en' : 'zh');
  };

  // Run immediately — script is at the bottom of <body>,
  // so the DOM (sidebar, lang-en/zh divs) is already available.
  var saved = 'en';
  try { saved = localStorage.getItem(KEY) || 'en'; } catch (e) {}
  setLang(saved);
})();
