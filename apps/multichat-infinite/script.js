const platforms = {
  youtube: { name: 'YouTube', color: '#ff5964', users: ['LunaLive', 'pedro.exe', 'Nina Costa', 'RafaM'], messages: ['Cheguei na live!', 'Salve, chat!', 'Que qualidade absurda', 'Boraaa, começou!', 'Tamo junto', 'Esse setup tá lindo!', 'Quem tá assistindo de qual cidade?', 'Já deixei o like', 'A live tá muito boa', 'Manda um salve pra galera!'], emojis: ['✨', '👏', '❤️', '🚀', '😂', '🔥', '😍'] },
  tiktok: { name: 'TikTok', color: '#48d8da', users: ['biazinha', 'gui.clips', 'mah ★', 'Leo Santos'], messages: ['Vim pelo TikTok', 'Faz a dancinha kkk', 'Manda um salve!', 'A energia tá boa demais', 'Presenteei com uma rosa', 'Cheguei agora, o que perdi?', 'Essa trend combina com a live', 'Te acompanho faz tempo', 'Essa live merecia viralizar', 'Manda coração pro chat'], emojis: ['💖', '🔥', '🌹', '😍', '💫', '👏', '😂'] },
  twitch: { name: 'Twitch', color: '#ad83ff', users: ['pixelNerd', 'brunogg', 'xXDarkSoulxX', 'M4theus'], messages: ['Primeiro!', 'Esse momento foi cinema', 'GG demais!', 'clipa isso!', 'Salve família!', 'Que jogada foi essa?', 'Isso merece um clipe', 'Não tankei essa', 'Chat tá impossível hoje', 'A melhor live da semana'], emotes: ['KEKW', 'Pog', 'LUL', 'Kappa', 'PepeLaugh', 'PogU', 'Sadge', 'PauseChamp', 'HeyGuys', 'PogChamp', 'MonkaS', 'FeelsGoodMan'] },
  kick: { name: 'Kick', color: '#8cff69', users: ['ViniOn', 'juhzinha', 'br4sil', 'luizfps'], messages: ['Tamo ao vivo', 'Cheguei junto!', 'Que live insana', 'Manda o papo!', 'Salve do Kick', 'Partiu próxima partida', 'Que resenha boa', 'Tropa reunida!', 'Hoje a live promete!', 'O chat tá voando'], emojis: ['💚', '🚀', '🔥', '👑', '👏', '😂', '⚡'] }
};
const chat = document.querySelector('#chat');
const recentMessages = [];
let messageInterval = 1250;
let messageTimer;
const speedMeterFill = document.querySelector('#speedMeterFill');
const speedMeterThumb = document.querySelector('#speedMeterThumb');
function updateSpeedMeter(){
  const progress=(3000-messageInterval)/(3000-300)*100;
  speedMeterFill.style.width=`${progress}%`;
  speedMeterThumb.style.left=`${progress}%`;
  document.querySelector('.speed-meter').setAttribute('aria-valuenow',String(Math.round(progress)));
}
const twitchEmoteFallbacks = {
  KEKW:'https://cdn.frankerfacez.com/emoticon/381875/2', Pog:'https://cdn.frankerfacez.com/emoticon/290589/2',
  LUL:'https://cdn.frankerfacez.com/emoticon/752283/2', PogChamp:'https://cdn.frankerfacez.com/emoticon/555018/2',
  HeyGuys:'https://static-cdn.jtvnw.net/emoticons/v2/30259/default/dark/2.0', PogU:'https://cdn.frankerfacez.com/emoticon/256055/2',
  PepeLaugh:'https://cdn.frankerfacez.com/emoticon/493540/2', PauseChamp:'https://cdn.frankerfacez.com/emoticon/349048/2',
  Sadge:'https://cdn.frankerfacez.com/emoticon/493537/2'
};
const twitchEmotes = new Map(Object.entries(twitchEmoteFallbacks));
const random = values => values[Math.floor(Math.random() * values.length)];
const badge = platform => `<img class="badge" src="../../shared/badges/${platform}-badge.png" alt="${platform}">`;
function renderTwitch(text){
  return text.replace(/\b[A-Za-z][A-Za-z0-9_]*\b/g, code => {
    const name=[...twitchEmotes.keys()].find(item=>item.toLowerCase()===code.toLowerCase());
    return name?`<img class="chat-emote" src="${twitchEmotes.get(name)}" alt="${name}" title="${name}">`:code;
  });
}
function addMessage(entry){
  const [platform,user,text,extra='',theme='general']=entry;
  const config=platforms[platform];
  const cleaned=platform==='twitch'?text.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu,'').replace(/\s{2,}/g,' ').trim():text;
  const body=platform==='twitch'?renderTwitch(`${cleaned} ${extra}`.trim()):`${cleaned}${extra?` ${extra}`:''}`;
  const row=document.createElement('div'); row.className='message';
  row.dataset.platform=platform;
  row.dataset.theme=theme;
  row.innerHTML=`${badge(platform)}<div class="message-content"><span class="username" style="color:${config.color}">${user}</span>${body}</div>`;
  chat.appendChild(row);
  while(chat.children.length>18)chat.firstElementChild.remove();
}
function randomMessage(){
  const enabledPlatforms=[...document.querySelectorAll('[data-platform]:checked')].map(input=>input.dataset.platform);
  const enabledThemes=[...document.querySelectorAll('[data-theme]:checked')].map(input=>input.dataset.theme);
  if(!enabledPlatforms.length||!enabledThemes.length)return null;
  const theme=random(enabledThemes);
  const candidates=window.MultichatMessageThemes[theme].filter(entry=>enabledPlatforms.includes(entry[0]));
  if(!candidates.length)return null;
  if(Math.random()<.62)return [...random(candidates),theme];
  const platform=random(enabledPlatforms), config=platforms[platform];
  if(platform==='twitch'){
    const emote=random(config.emotes);
    if(Math.random()<.18)return [platform,random(config.users),Array(2+Math.floor(Math.random()*5)).fill(emote).join(' '),'',theme];
    return [platform,random(config.users),random(config.messages),Math.random()<.55?random(config.emotes):'',theme];
  }
  if(Math.random()<.15)return [platform,random(config.users),`${random(config.emojis)} ${random(config.emojis)}`,'',theme];
  return [platform,random(config.users),random(config.messages),Math.random()<.45?random(config.emojis):'',theme];
}
function messageSignature(entry){return [entry[0],entry[2],entry[3]??'',entry[4]??'general'].map(value=>String(value).trim().toLowerCase()).join('|')}
function nextUniqueMessage(){
  for(let attempt=0;attempt<100;attempt++){
    const entry=randomMessage();
    if(!entry)return null;
    const signature=messageSignature(entry);
    if(recentMessages.includes(signature))continue;
    recentMessages.push(signature);
    if(recentMessages.length>10)recentMessages.shift();
    return entry;
  }
  return null;
}
function scheduleNextMessage(){
  messageTimer=setTimeout(()=>{
    const entry=nextUniqueMessage();
    if(entry)addMessage(entry);
    scheduleNextMessage();
  },messageInterval);
}
async function loadTwitchEmotes(){
  try{
    const response=await fetch('https://emotes.crippled.dev/v1/global/all');
    if(!response.ok)throw new Error(`Emote API ${response.status}`);
    const data=await response.json();
    if(!Array.isArray(data))throw new Error('Formato de resposta inesperado');
    data.forEach(emote=>{const url=emote.urls?.find(item=>item.size==='2x')?.url??emote.urls?.find(item=>item.size==='1x')?.url;if(emote.code&&url)twitchEmotes.set(emote.code,url)});
  }catch(error){console.warn('Usando os emotes Twitch de fallback.',error)}
}
function start(){
  loadTwitchEmotes();
  for(let index=0;index<18;index++){
    const entry=nextUniqueMessage();
    if(entry)addMessage(entry);
  }
  scheduleNextMessage();
}
function applyFilters(){
  const enabledPlatforms=new Set([...document.querySelectorAll('[data-platform]:checked')].map(input=>input.dataset.platform));
  const enabledThemes=new Set([...document.querySelectorAll('[data-theme]:checked')].map(input=>input.dataset.theme));
  chat.querySelectorAll('.message').forEach(message=>{
    if(!enabledPlatforms.has(message.dataset.platform)||!enabledThemes.has(message.dataset.theme))message.remove();
  });
  recentMessages.length=0;
}
document.querySelectorAll('[data-platform], [data-theme]').forEach(input=>input.addEventListener('change',applyFilters));
document.querySelector('#slower').addEventListener('click',()=>{
  messageInterval=Math.min(3000,messageInterval+250);
  updateSpeedMeter();
  clearTimeout(messageTimer);
  scheduleNextMessage();
});
document.querySelector('#faster').addEventListener('click',()=>{
  messageInterval=Math.max(300,messageInterval-250);
  updateSpeedMeter();
  clearTimeout(messageTimer);
  scheduleNextMessage();
});
updateSpeedMeter();
start();
