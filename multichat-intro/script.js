const platforms = {
  youtube: { name: 'YouTube', mark: '▶', badge: 'yt', color: '#ff5964', users: ['LunaLive', 'pedro.exe', 'Nina Costa', 'RafaM'], messages: ['Cheguei na live! 👋', 'Salve, chat! 🔥', 'Que qualidade absurda 😮', 'Boraaa, começou!', 'Tamo junto 💜', 'Esse setup tá lindo!'], emojis: ['✨', '👏', '❤️', '🚀', '😂'] },
  tiktok: { name: 'TikTok', mark: '♪', badge: 'tt', color: '#48d8da', users: ['biazinha', 'gui.clips', 'mah ★', 'Leo Santos'], messages: ['Vim pelo TikTok 💖', 'Faz a dancinha kkk 😂', 'Manda um salve!', 'A energia tá boa demais', 'Presenteei com uma rosa 🌹'], emojis: ['💖', '🔥', '🌹', '😍', '💫'] },
  twitch: { name: 'Twitch', mark: '▰', badge: 'tw', color: '#ad83ff', users: ['pixelNerd', 'brunogg', 'xXDarkSoulXx', 'M4theus'], messages: ['Primeiro! 🥇', 'Esse momento foi cinema 🎬', 'GG demais!', 'clipa isso! 📹', 'Salve família!'], emojis: ['💜', 'Pog', 'KEKW', '⚡', '🎮'] },
  kick: { name: 'Kick', mark: 'K', badge: 'kk', color: '#8cff69', users: ['ViniOn', 'juhzinha', 'br4sil', 'luizfps'], messages: ['Tamo ao vivo 🚀', 'Cheguei junto!', 'Que live insana 🔥', 'Manda o papo!', 'Salve do Kick 💚'], emojis: ['💚', '🚀', '🔥', '👑', 'W'] }
};
const allPlatforms = Object.keys(platforms);
const seed = [
  ['twitch', 'pixelNerd', 'Primeiro! 🥇', '💜'], ['youtube', 'LunaLive', 'Cheguei na live! 👋', '✨'],
  ['kick', 'ViniOn', 'Tamo ao vivo 🚀', '💚'], ['tiktok', 'biazinha', 'Vim pelo TikTok 💖', '💖'],
  ['youtube', 'pedro.exe', 'Salve, chat! 🔥', '👏'], ['twitch', 'brunogg', 'Esse momento foi cinema 🎬', 'Pog'],
  ['kick', 'juhzinha', 'Que live insana 🔥', '🚀'], ['tiktok', 'gui.clips', 'Faz a dancinha kkk 😂', '😂'],
  ['youtube', 'Nina Costa', 'Que qualidade absurda 😮', '❤️'], ['twitch', 'xXDarkSoulXx', 'clipa isso! 📹', 'KEKW'],
  ['kick', 'br4sil', 'Manda o papo!', '🔥'], ['tiktok', 'mah ★', 'A energia tá boa demais', '😍']
];
const messagesEl = document.querySelector('#messages');
const particlesEl = document.querySelector('#particles');
const chatWindow = document.querySelector('#chatWindow');
const timers = [];
let generation = 0;
const later = (fn, delay, run) => { const id = setTimeout(() => { if (run === generation) fn(); }, delay); timers.push(id); };
const random = (arr) => arr[Math.floor(Math.random() * arr.length)];
function badgeMarkup(key) {
  const p = platforms[key];
  const badgeFiles = { youtube: 'youtube', tiktok: 'tiktok', twitch: 'twitch', kick: 'kick' };
  return `<img class="badge" src="img/badges/${badgeFiles[key]}-badge.png" alt="${p.name}">`;
}
function messageText(text, emote) {
  return `${text}${emote ? ` <span class="emoji">${emote}</span>` : ''}`;
}
function makeMessage(key, user, text, emote = '') {
  const p = platforms[key];
  const row = document.createElement('div'); row.className = 'message';
  row.innerHTML = `${badgeMarkup(key)}<div class="message-content"><span class="username" style="color:${p.color}">${user}</span>${messageText(text, emote)}</div>`;
  messagesEl.appendChild(row);
  while (messagesEl.children.length > 16) messagesEl.firstElementChild.remove();
}
function makeFloat([key, user, text, emote], index, run) {
  const p = platforms[key], el = document.createElement('div');
  el.className = 'floating-message';
  el.innerHTML = `${badgeMarkup(key)}<span class="float-text"><span class="float-user" style="color:${p.color}">${user}</span>${messageText(text, emote)}</span>`;
  particlesEl.appendChild(el);
  const margin = 24;
  const centerX = innerWidth / 2;
  const centerY = innerHeight / 2;
  const rangeX = innerWidth * 0.28;
  const rangeY = innerHeight * 0.25;
  const minX = Math.max(margin, centerX - rangeX);
  const maxX = Math.min(innerWidth - el.offsetWidth - margin, centerX + rangeX - el.offsetWidth);
  const minY = Math.max(margin, centerY - rangeY);
  const maxY = Math.min(innerHeight - el.offsetHeight - margin, centerY + rangeY - el.offsetHeight);
  const existing = [...particlesEl.querySelectorAll('.floating-message:not(.gathered)')].filter(message => message !== el);
  let position = null;
  for (let attempt = 0; attempt < 80; attempt++) {
    const candidate = { x: minX + Math.random() * Math.max(0, maxX - minX), y: minY + Math.random() * Math.max(0, maxY - minY) };
    const overlaps = existing.some(message => {
      const left = parseFloat(message.style.left), top = parseFloat(message.style.top);
      return candidate.x < left + message.offsetWidth + 24 && candidate.x + el.offsetWidth + 24 > left && candidate.y < top + message.offsetHeight + 18 && candidate.y + el.offsetHeight + 18 > top;
    });
    if (!overlaps) { position = candidate; break; }
  }
  if (!position) { el.remove(); return; }
  el.style.left = `${position.x}px`; el.style.top = `${position.y}px`; el.style.borderLeftColor = `${p.color}88`;
}
function start() {
  generation++;
  const run = generation;
  timers.splice(0).forEach(clearTimeout);
  particlesEl.replaceChildren(); messagesEl.replaceChildren();
  chatWindow.classList.remove('visible');
  const duration = 22000;
  for (let i = 0; i < 14; i++) later(() => makeFloat(seed[i % seed.length], i, run), 700 + i * 185, run);
  const gatherAt = 700 + 13 * 185 + 950 + 13 * 110;
  later(() => {
    const remaining = [...particlesEl.querySelectorAll('.floating-message')];
    const gap = 5;
    const totalHeight = remaining.reduce((height, message) => height + message.offsetHeight, 0) + gap * Math.max(0, remaining.length - 1);
    const columnWidth = Math.max(...remaining.map(message => message.offsetWidth));
    const left = (innerWidth - columnWidth) / 2;
    let top = (innerHeight - totalHeight) / 2;
    remaining.forEach((message, index) => {
      message.classList.add('gathered');
      message.style.left = `${left}px`;
      message.style.top = `${top}px`;
      top += message.offsetHeight + gap;
    });
  }, gatherAt - 700, run);
  later(() => {
    particlesEl.replaceChildren();
    chatWindow.classList.add('visible');
  }, gatherAt + 1100, run);
  seed.forEach((item, i) => later(() => makeMessage(...item), 4050 + i * 180, run));
  for (let i = 0; i < 28; i++) {
    later(() => {
      const key = random(allPlatforms), p = platforms[key];
      makeMessage(key, random(p.users), random(p.messages), random(p.emojis));
    }, 6500 + i * 540, run);
  }
}
document.querySelector('#replay').addEventListener('click', start);
window.addEventListener('keydown', (event) => { if (event.code === 'Space' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) { event.preventDefault(); start(); } });
start();
