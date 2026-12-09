window.MultichatPlatforms = {
  youtube: { name: 'YouTube', mark: '▶', badge: 'youtube', color: '#ff5964', users: ['LunaLive', 'pedro.exe', 'Nina Costa', 'RafaM'], emojis: ['✨', '👏', '❤️', '🚀', '😂', '🔥', '😍'] },
  tiktok: { name: 'TikTok', mark: '♪', badge: 'tiktok', color: '#48d8da', users: ['biazinha', 'gui.clips', 'mah ★', 'Leo Santos'], emojis: ['💖', '🔥', '🌹', '😍', '💫', '👏', '😂'] },
  twitch: { name: 'Twitch', mark: '▰', badge: 'twitch', color: '#ad83ff', users: ['pixelNerd', 'brunogg', 'xXDarkSoulxX', 'M4theus'], emotes: ['KEKW', 'Pog', 'LUL', 'Kappa', 'PepeLaugh', 'PogU', 'Sadge', 'PauseChamp', 'HeyGuys', 'PogChamp', 'MonkaS', 'FeelsGoodMan'], emojis: ['KEKW', 'Pog', 'LUL', 'Kappa', 'PepeLaugh', 'PogU', 'Sadge', 'PauseChamp', 'HeyGuys', 'PogChamp', 'MonkaS', 'FeelsGoodMan'] },
  kick: { name: 'Kick', mark: 'K', badge: 'kick', color: '#8cff69', users: ['ViniOn', 'juhzinha', 'br4sil', 'luizfps'], emojis: ['💚', '🚀', '🔥', '👑', '👏', '😂', '⚡'] },
};

window.TwitchEmoteFallbacks = {
  KEKW: 'https://cdn.frankerfacez.com/emoticon/381875/2',
  Pog: 'https://cdn.frankerfacez.com/emoticon/290589/2',
  LUL: 'https://cdn.frankerfacez.com/emoticon/752283/2',
  PogChamp: 'https://cdn.frankerfacez.com/emoticon/555018/2',
  HeyGuys: 'https://static-cdn.jtvnw.net/emoticons/v2/30259/default/dark/2.0',
  PogU: 'https://cdn.frankerfacez.com/emoticon/256055/2',
  PepeLaugh: 'https://cdn.frankerfacez.com/emoticon/493540/2',
  PauseChamp: 'https://cdn.frankerfacez.com/emoticon/349048/2',
  Sadge: 'https://cdn.frankerfacez.com/emoticon/493537/2',
};
window.TwitchEmotes = new Map(Object.entries(window.TwitchEmoteFallbacks));
window.loadTwitchEmotes = async () => {
  try {
    const response = await fetch('https://emotes.crippled.dev/v1/global/all');
    if (!response.ok) throw new Error(`API respondeu ${response.status}`);
    const emotes = await response.json();
    if (!Array.isArray(emotes)) throw new Error('Formato inesperado na resposta de emotes');
    emotes.forEach((emote) => {
      const url = emote.urls?.find((item) => item.size === '2x')?.url ?? emote.urls?.find((item) => item.size === '1x')?.url;
      if (emote.code && url) window.TwitchEmotes.set(emote.code, url);
    });
  } catch (error) {
    console.warn('Usando os emotes Twitch de fallback.', error);
  }
};
