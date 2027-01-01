const $ = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
// Native required validation also guards the download without JavaScript.
const age = $('#age');
const launcher = $('.download button');
function updateLauncher() {
  launcher.disabled = !age.checked;
}
age.addEventListener('change', updateLauncher);
window.addEventListener('pageshow', () => {
  age.checked = false;
  updateLauncher();
});
updateLauncher();

const scenes = [
  ['spring-blossom-by-the-lake', 'Spring blossoms on the lakeshore'],
  ['summer-sunset-on-the-lake', 'Summer sunset over the lake'],
  ['autumn-forest', 'Red and gold trees in the autumn forest'],
  ['winter-night-house', 'A lamplit house on a snowy winter night'],
  ['god-rays-in-the-forest', 'Sunbeams through the forest canopy'],
  ['windmill-at-sunset', 'A mill and water wheel at sunset'],
  ['forge-at-nightfall', 'The village forge at nightfall'],
  ['longhouse-in-morning-mist', 'A timber longhouse in the morning mist'],
  ['lightning-over-the-lake', 'Lightning over the lake in a rainstorm'],
];
const viewer = $('#viewer');
const reel = $('.thumbs');
const backdrop = $('.scene img');
let landscape = 0;
let photo = 0;

function button(label, action, style = 'plain') {
  const el = document.createElement('button');
  el.className = style;
  el.type = 'button';
  el.textContent = label;
  el.addEventListener('click', action);
  return el;
}
function slide(index) {
  landscape = (index + reel.children.length) % reel.children.length;
  backdrop.src = 'shots/' + scenes[landscape][0] + '.webp';
  Array.from(reel.children).forEach((b, i) => b.setAttribute('aria-pressed', String(i === landscape)));
}
function enlarge(index) {
  photo = (index + scenes.length) % scenes.length;
  const [key, caption] = scenes[photo];
  $('#viewer img').src = 'shots/' + key + '.webp';
  $('#viewer img').alt = caption;
  $('figcaption').textContent = caption;
  if (!viewer.open) viewer.showModal();
}
scenes.forEach(([key, caption], i) => {
  const img = new Image();
  img.src = 'shots/' + key + '-small.webp';
  img.alt = caption;
  if (i < 5) {
    const thumb = button('', () => i === landscape ? enlarge(i) : slide(i));
    thumb.title = caption;
    thumb.append(img.cloneNode());
    reel.append(thumb);
  }
  const item = button('', () => enlarge(i));
  item.append(img, $('.expand svg').cloneNode(true));
  $('.grid').append(item);
});
slide(0);
$('.feature').onclick = () => enlarge(scenes.findIndex(([key]) => key === $('.feature').dataset.shot));
$('.expand').onclick = () => enlarge(landscape);
for (const [control, delta] of [['.prev', -1], ['.next', 1]]) {
  $('.reel ' + control).onclick = () => slide(landscape + delta);
  $('#viewer ' + control).onclick = () => enlarge(photo + delta);
}
viewer.onkeydown = e => {
  if (e.key === 'ArrowRight') enlarge(photo + 1);
  if (e.key === 'ArrowLeft') enlarge(photo - 1);
};
viewer.querySelector('.close').onclick = () => viewer.close();
viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
function menu(open) {
  $('#menu').classList.toggle('open', open);
  $('.menu-button').setAttribute('aria-expanded', String(open));
}
const toggle = $('.menu-button');
toggle.onclick = event => {
  const open = !$('#menu').classList.contains('open');
  menu(open);
  if (open && event.detail === 0) $('#menu a').focus();
};
document.addEventListener('focusin', e => {
  if (!e.target.closest('#menu, .menu-button')) menu(false);
});
document.addEventListener('click', e => { if (!e.target.closest('.menu-button')) menu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#menu').classList.contains('open')) { menu(false); toggle.focus(); } });
function highlight() {
  const links = [...all('nav a')];
  const current = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
    ? links.at(-1) : links.filter(a => $(a.hash).getBoundingClientRect().top < innerHeight * .33).at(-1);
  links.forEach(a => a === current ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', highlight, {passive:true});
highlight();
