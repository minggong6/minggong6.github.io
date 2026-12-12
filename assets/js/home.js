const root = document.documentElement;
const theme = document.getElementById('theme');
const menu = document.getElementById('menu');
const nav = document.getElementById('links');
const mobile = window.matchMedia('(max-width: 800px)');

theme.hidden = false;
theme.setAttribute('aria-pressed', String(root.dataset.theme === 'night'));
theme.addEventListener('click', () => {
  const night = root.dataset.theme !== 'night';
  root.dataset.theme = night ? 'night' : 'day';
  theme.setAttribute('aria-pressed', String(night));
  try {
    localStorage.setItem('yuhang-theme', root.dataset.theme);
  } catch {}
});

function showMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.hidden = mobile.matches && !open;
}
menu.hidden = false;
showMenu(false);
menu.addEventListener('click', event => {
  showMenu(nav.hidden);
  if (!nav.hidden && event.detail === 0) nav.querySelector('a').focus();
});
mobile.addEventListener('change', () => showMenu(false));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches && !nav.hidden) {
    showMenu(false);
    menu.focus();
  }
});

const robot = document.querySelector('.robot');
const cat = document.querySelector('.cat');
const bubble = document.querySelector('.speech');
const replies = JSON.parse(robot.dataset.replies);
let reply = 0;
let timer;
function speak(text, isCat) {
  clearTimeout(timer);
  bubble.classList.toggle('meow', isCat);
  bubble.textContent = text;
  timer = setTimeout(() => { bubble.textContent = ''; }, 2600);
}
robot.hidden = cat.hidden = false;
robot.addEventListener('click', () => speak(replies[reply++ % replies.length], false));
cat.addEventListener('click', () => speak(root.lang === 'en' ? 'Meow!' : '喵～', true));
