const platforms = {
  youtube: { name: 'YouTube', mark: '▶', badge: 'yt', color: '#ff5964', users: ['LunaLive', 'pedro.exe', 'Nina Costa', 'RafaM'], messages: ['Cheguei na live! 👋', 'Salve, chat! 🔥', 'Que qualidade absurda 😮', 'Boraaa, começou!', 'Tamo junto 💜', 'Esse setup tá lindo!'], emojis: ['✨', '👏', '❤️', '🚀', '😂'] },
  tiktok: { name: 'TikTok', mark: '♪', badge: 'tt', color: '#48d8da', users: ['biazinha', 'gui.clips', 'mah ★', 'Leo Santos'], messages: ['Vim pelo TikTok 💖', 'Faz a dancinha kkk 😂', 'Manda um salve!', 'A energia tá boa demais', 'Presenteei com uma rosa 🌹'], emojis: ['💖', '🔥', '🌹', '😍', '💫'] },
  twitch: { name: 'Twitch', mark: '▰', badge: 'tw', color: '#ad83ff', users: ['pixelNerd', 'brunogg', 'xXDarkSoulXx', 'M4theus'], messages: ['Primeiro! 🥇', 'Esse momento foi cinema 🎬', 'GG demais!', 'clipa isso! 📹', 'Salve família!'], emojis: ['💜', 'Pog', 'KEKW', '⚡', '🎮'] },
  kick: { name: 'Kick', mark: 'K', badge: 'kk', color: '#8cff69', users: ['ViniOn', 'juhzinha', 'br4sil', 'luizfps'], messages: ['Tamo ao vivo 🚀', 'Cheguei junto!', 'Que live insana 🔥', 'Manda o papo!', 'Salve do Kick 💚'], emojis: ['💚', '🚀', '🔥', '👑', 'W'] }
};
const allPlatforms = Object.keys(platforms);
const legacySeed = [
  ['twitch', 'pixelNerd', 'Primeiro! 🥇', '💜'], ['youtube', 'LunaLive', 'Cheguei na live! 👋', '✨'],
  ['kick', 'ViniOn', 'Tamo ao vivo 🚀', '💚'], ['tiktok', 'biazinha', 'Vim pelo TikTok 💖', '💖'],
  ['youtube', 'pedro.exe', 'Salve, chat! 🔥', '👏'], ['twitch', 'brunogg', 'Esse momento foi cinema 🎬', 'Pog'],
  ['kick', 'juhzinha', 'Que live insana 🔥', '🚀'], ['tiktok', 'gui.clips', 'Faz a dancinha kkk 😂', '😂'],
  ['youtube', 'Nina Costa', 'Que qualidade absurda 😮', '❤️'], ['twitch', 'xXDarkSoulXx', 'clipa isso! 📹', 'KEKW'],
  ['kick', 'br4sil', 'Manda o papo!', '🔥'], ['tiktok', 'mah ★', 'A energia tá boa demais', '😍'],
  ['youtube', 'RafaM', 'Esse setup tá lindo!', '🚀'], ['twitch', 'M4theus', 'GG demais!', 'LUL'],
  ['kick', 'luizfps', 'Partiu próxima partida', '👑'], ['tiktok', 'Leo Santos', 'Cheguei agora, o que perdi?', '💫'],
  ['youtube', 'LunaLive', 'A melhor live da semana', '👏'], ['twitch', 'pixelNerd', 'Não tankei essa', 'Kappa'],
  ['kick', 'ViniOn', 'Chat reunido, agora vai!', '💚'], ['tiktok', 'biazinha', 'Manda coração pro chat', '💖'],
  ['youtube', 'pedro.exe', 'Já deixei o like', '❤️'], ['twitch', 'brunogg', 'Isso merece um clipe', 'PepeLaugh'],
  ['kick', 'juhzinha', 'Que resenha boa', '🔥'], ['tiktok', 'gui.clips', 'Essa trend combina com a live', '😍'],
  ['youtube', 'Nina Costa', 'Quem tá assistindo de qual cidade?', '✨'], ['twitch', 'xXDarkSoulxX', 'Olha essa jogada!', 'PauseChamp'],
  ['kick', 'br4sil', 'Tropa reunida!', '🚀'], ['tiktok', 'mah ★', 'Te acompanho faz tempo', '🌹'],
  ['youtube', 'RafaM', 'A música combina demais', '😂'], ['twitch', 'M4theus', 'Que jogada foi essa?', 'PogU'],
  ['kick', 'luizfps', 'Hoje a live promete!', '💚'], ['tiktok', 'Leo Santos', 'Vim pelo vídeo de ontem', '💫']
];
const seed = window.MultichatSharedMessages;
const messagesEl = document.querySelector('#messages');
const particlesEl = document.querySelector('#particles');
const chatWindow = document.querySelector('#chatWindow');
const timers = [];
let generation = 0;
const later = (fn, delay, run) => { const id = setTimeout(() => { if (run === generation) fn(); }, delay); timers.push(id); };
const random = (arr) => arr[Math.floor(Math.random() * arr.length)];
const twitchEmotes = new Map();
const twitchEmoteFallbacks = {
  KEKW: 'https://cdn.frankerfacez.com/emoticon/381875/2',
  Pog: 'https://cdn.frankerfacez.com/emoticon/290589/2',
  LUL: 'https://cdn.frankerfacez.com/emoticon/752283/2',
  PogChamp: 'https://cdn.frankerfacez.com/emoticon/555018/2',
  HeyGuys: 'https://static-cdn.jtvnw.net/emoticons/v2/30259/default/dark/2.0',
  PogU: 'https://cdn.frankerfacez.com/emoticon/256055/2',
  PepeLaugh: 'https://cdn.frankerfacez.com/emoticon/493540/2',
  PauseChamp: 'https://cdn.frankerfacez.com/emoticon/349048/2',
  Sadge: 'https://cdn.frankerfacez.com/emoticon/493537/2'
};
Object.entries(twitchEmoteFallbacks).forEach(([name, url]) => twitchEmotes.set(name, url));
async function loadTwitchEmotes() {
  try {
    const response = await fetch('https://emotes.crippled.dev/v1/global/all');
    if (!response.ok) throw new Error(`API respondeu ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Formato inesperado na resposta de emotes');
    for (const emote of data) {
      const url = emote.urls?.find(item => item.size === '2x')?.url ?? emote.urls?.find(item => item.size === '1x')?.url;
      if (emote.code && url) twitchEmotes.set(emote.code, url);
    }
    document.querySelectorAll('.message, .floating-message').forEach((element) => {
      const user = element.querySelector('.username, .float-user');
      const key = Object.keys(platforms).find(platform => element.querySelector(`img.badge[src*="${platform}-badge"]`));
      const content = element.querySelector('.message-content, .float-text');
      if (!user || !content || key !== 'twitch') return;
      const text = content.textContent.slice(user.textContent.length);
      content.innerHTML = `<span class="${user.className}" style="color:${platforms.twitch.color}">${user.textContent}</span>${renderTwitchEmotes('twitch', text)}`;
    });
  } catch (error) {
    console.warn('Não foi possível carregar os emotes da Twitch.', error);
  }
}
function renderTwitchEmotes(key, text) {
  if (key !== 'twitch' || twitchEmotes.size === 0) return text;
  return text.replace(/\b[A-Za-z][A-Za-z0-9_]*\b/g, (code) => {
    const canonicalCode = [...twitchEmotes.keys()].find(name => name.toLowerCase() === code.toLowerCase());
    const url = canonicalCode && twitchEmotes.get(canonicalCode);
    return url ? `<img class="chat-emote" src="${url}" alt="${canonicalCode}" title="${canonicalCode}">` : code;
  });
}
function badgeMarkup(key) {
  const p = platforms[key];
  const badgeFiles = { youtube: 'youtube', tiktok: 'tiktok', twitch: 'twitch', kick: 'kick' };
  return `<img class="badge" src="../../shared/badges/${badgeFiles[key]}-badge.png" alt="${p.name}">`;
}
function messageText(key, text, emote) {
  const normalizedText = key === 'twitch'
    ? text.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').replace(/\s{2,}/g, ' ').trim()
    : text;
  const renderedText = renderTwitchEmotes(key, normalizedText);
  if (!emote) return renderedText;
  const renderedEmote = key === 'twitch'
    ? ` ${renderTwitchEmotes(key, emote)}`
    : ` <span class="emoji">${emote}</span>`;
  return `${renderedText}${renderedEmote}`;
}
function makeMessage(key, user, text, emote = '') {
  const p = platforms[key];
  const row = document.createElement('div'); row.className = 'message';
  row.innerHTML = `${badgeMarkup(key)}<div class="message-content"><span class="username" style="color:${p.color}">${user}</span>${messageText(key, text, emote)}</div>`;
  messagesEl.appendChild(row);
  while (messagesEl.children.length > 16) messagesEl.firstElementChild.remove();
}
function makeFloat([key, user, text, emote], index, run) {
  const p = platforms[key], el = document.createElement('div');
  el.className = 'floating-message initial-message';
  el.innerHTML = `${badgeMarkup(key)}<span class="float-text"><span class="float-user" style="color:${p.color}">${user}</span>${messageText(key, text, emote)}</span>`;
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
      const horizontalGap = 54;
      const verticalGap = 38;
      return candidate.x < left + message.offsetWidth + horizontalGap && candidate.x + el.offsetWidth + horizontalGap > left && candidate.y < top + message.offsetHeight + verticalGap && candidate.y + el.offsetHeight + verticalGap > top;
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
  const gatherAt = 700 + 13 * 185 + 900;
  later(() => {
    const remaining = [...particlesEl.querySelectorAll('.floating-message')];
    const gap = 18;
    const totalHeight = remaining.reduce((height, message) => height + message.offsetHeight, 0) + gap * Math.max(0, remaining.length - 1);
    const columnWidth = Math.max(...remaining.map(message => message.offsetWidth));
    const left = chatWindow.offsetLeft + 24;
    let top = (innerHeight - totalHeight) / 2 + 14;
    remaining.forEach((message, index) => {
      message.classList.add('gathered');
      message.style.left = `${left}px`;
      message.style.top = `${top}px`;
      top += message.offsetHeight + gap;
    });
  }, gatherAt - 700, run);
  later(() => { chatWindow.classList.add('frame-visible'); }, gatherAt + 300, run);
  later(() => {
    const gathered = [...particlesEl.querySelectorAll('.floating-message')];
    gathered.forEach((message) => {
      message.className = 'message stacked-message';
      message.style.removeProperty('left');
      message.style.removeProperty('top');
      message.style.removeProperty('border-left-color');
      const content = message.querySelector('.float-text');
      content.className = 'message-content';
      const username = content.querySelector('.float-user');
      username.className = 'username';
      messagesEl.appendChild(message);
    });
    particlesEl.replaceChildren();
    chatWindow.classList.remove('frame-visible');
    chatWindow.classList.add('visible');
  }, gatherAt + 1500, run);
  let recentPlatforms = seed.slice(0, 14).map(([key]) => key).slice(-2);
  for (let i = 0; i < 48; i++) {
    later(() => {
      const availablePlatforms = recentPlatforms[0] === recentPlatforms[1]
        ? allPlatforms.filter(platform => platform !== recentPlatforms[1])
        : allPlatforms;
      const key = random(availablePlatforms), p = platforms[key];
      recentPlatforms.push(key);
      recentPlatforms.shift();
      const emojiOnly = Math.random() < 0.14;
      const twitchCodes = ['KEKW', 'Pog', 'LUL', 'Kappa', 'PepeLaugh', 'FeelsGoodMan', 'PogU', 'Sadge', 'MonkaS', 'PauseChamp', 'HeyGuys', 'PogChamp'];
      const twitchEmote = key === 'twitch' ? random(twitchCodes) : '';
      const repeatedTwitchEmote = key === 'twitch' && Math.random() < 0.12;
      const text = repeatedTwitchEmote
        ? Array(5 + Math.floor(Math.random() * 4)).fill(twitchEmote).join(' ')
        : emojiOnly
          ? key === 'twitch' ? `${twitchEmote} ${random(twitchCodes)}` : `${random(p.emojis)} ${random(p.emojis)}`
          : random(p.messages);
      const extraEmoji = !emojiOnly && !repeatedTwitchEmote && Math.random() < 0.28
        ? key === 'twitch' ? twitchEmote : random(p.emojis)
        : '';
      makeMessage(key, random(p.users), text, extraEmoji);
    }, gatherAt + 1600 + i * 380, run);
  }
}
window.addEventListener('keydown', (event) => { if (event.code === 'Space' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) { event.preventDefault(); start(); } });
loadTwitchEmotes();
start();
