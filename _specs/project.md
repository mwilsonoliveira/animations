# Contexto do projeto

## Objetivo

Projeto de animações em páginas web para usar em vídeos e como fontes de navegador no OBS. As páginas são assets locais em HTML, CSS e JavaScript, sem processo de build.

## Estrutura atual

- `apps/multichat-intro/`: sequência de mensagens dispersas que convergem para um chat central e continuam rolando.
- `apps/multichat-infinite/`: overlay transparente de multichat contínuo, com filtros de plataforma/tema e controle de velocidade.
- `shared/messages.js`: mensagens organizadas por tema (`window.MultichatMessageThemes`) e pools por animação/plataforma (`window.MultichatPlatformMessagePools`). A intro usa o seed geral compartilhado; não mantenha cópias locais.
- `shared/platforms.js`: metadados de plataforma (`window.MultichatPlatforms`), fallbacks de emotes Twitch (`window.TwitchEmoteFallbacks`), mapa (`window.TwitchEmotes`) e carregador comum (`window.loadTwitchEmotes`). Ambos os apps importam esse arquivo.
- `shared/badges/`: badges PNG por plataforma, nomeados `<plataforma>-badge.png`.
- `_specs/`: contexto e especificações SDD.

## Contratos compartilhados

### Mensagem

As entradas compartilhadas são arrays no formato `[plataforma, usuário, texto, emoteOpcional]`. Plataformas válidas: `youtube`, `tiktok`, `twitch` e `kick`. Os consumidores usam esses identificadores para cor, badge e tratamento de emotes.

### Temas

`window.MultichatMessageThemes` é um objeto cujas chaves são IDs estáveis de tema (por exemplo, `general` e `gta6`) e cujos valores são arrays de mensagens. `window.MultichatPlatformMessagePools` guarda os textos por app e plataforma. Ao adicionar conteúdo, atualize esses dados compartilhados em vez de duplicá-los em `script.js`.

### Badges

Os arquivos compartilhados ficam em `shared/badges/`. Use esses arquivos nas duas páginas; atualize os caminhos relativos ao adicionar um novo consumidor. Evite cópias divergentes em pastas de animações. Metadados como nome, cor, badge, usuários e emojis/emotes ficam em `shared/platforms.js`; pools de frases podem continuar no app quando forem específicos da animação.

### Emotes da Twitch

`shared/platforms.js` consulta `https://emotes.crippled.dev/v1/global/all` e mantém URLs de fallback para os emotes usados na amostra. Os dois apps compartilham o mesmo mapa; carregamento externo não pode bloquear a animação. Em mensagens Twitch, use códigos de emote e não emojis Unicode comuns.

## Requisitos operacionais

- Abrir `index.html` diretamente ou servir a pasta localmente; nenhuma instalação é necessária.
- O overlay infinito deve manter o fundo transparente para composição no OBS.
- As páginas devem funcionar em navegadores atuais e tamanhos de tela variados.
- APIs e fontes externas são opcionais para a animação iniciar; providencie fallback quando possível.

## Verificações

- Sintaxe: `node --check shared/messages.js`, `node --check shared/platforms.js`, `node --check apps/multichat-intro/script.js` e `node --check apps/multichat-infinite/script.js`.
- Visual: abrir a página no navegador e verificar animação, transparência, filtros, badges e emotes.
- Captura final: verificar o posicionamento e a transparência usando uma fonte de navegador no OBS.

Não há suíte de testes nem comandos de build configurados atualmente.
