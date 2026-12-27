'use strict';
const translations = [...document.querySelectorAll('[data-en]')].map(element => ({element, fr: element.innerHTML, en: element.dataset.en}));
function applyLanguage(language) {
  const lang = language === 'en' ? 'en' : 'fr';
  document.documentElement.lang = lang;
  translations.forEach(({element,fr,en}) => { element.innerHTML = lang === 'en' ? en : fr; });
  document.querySelectorAll('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
  try { localStorage.setItem('navcrew_lang', lang); } catch (_) { /* Language selection works without storage. */ }
}
document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => applyLanguage(button.dataset.lang)));
let language = 'fr';
try { language = localStorage.getItem('navcrew_lang') || (navigator.language.startsWith('fr') ? 'fr' : 'en'); } catch (_) {}
applyLanguage(language);
document.querySelectorAll('a').forEach(anchor => anchor.addEventListener('click', () => {
  if (typeof gtag !== 'function') return;
  const href = anchor.getAttribute('href') || '';
  if (href.startsWith('https://download.navcrew.app/msfs-copilot/NavCrew-Setup.exe')) gtag('event','download_navcrew',{event_category:'engagement',version:'1.1.16'});
  else if (href === 'download.html' || href.startsWith('download.html#')) gtag('event','view_download_guide',{event_category:'engagement'});
  else if (href === 'screenshots.html') gtag('event','view_screenshots_click',{event_category:'engagement'});
}));
