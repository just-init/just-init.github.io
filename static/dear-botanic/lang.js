// 주소에 적힌 언어, 휴대폰의 언어 순서로 고른다. 없는 언어면 영어.
const docs = [...document.querySelectorAll('.doc')];
const picks = [...document.querySelectorAll('.pick a')];
const langs = docs.map((d) => d.lang);
const wanted = () => {
  const asked = [new URLSearchParams(location.search).get('lang'), location.hash.slice(1, 3)];
  const phone = (navigator.languages || [navigator.language]).map((l) => l.slice(0, 2).toLowerCase());
  return [...asked, ...phone].find((l) => langs.includes(l)) || 'en';
};
const show = (lang) => {
  for (const d of docs) d.hidden = d.lang !== lang;
  for (const p of picks) p.dataset.lang === lang ? p.setAttribute('aria-current', 'page') : p.removeAttribute('aria-current');
  document.documentElement.lang = lang;
  document.title = docs.find((d) => d.lang === lang).dataset.title;
};
for (const p of picks) p.addEventListener('click', (e) => {
  e.preventDefault();
  history.replaceState(null, '', '?lang=' + p.dataset.lang);
  show(p.dataset.lang);
  scrollTo(0, 0);
});
show(wanted());
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
