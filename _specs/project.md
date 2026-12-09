# Contexto do projeto

## Objetivo

Projeto de animações em páginas web para usar em vídeos e como fontes de navegador no OBS. As páginas são assets locais em HTML, CSS e JavaScript, sem processo de build.

## Estrutura atual

- `apps/multichat-intro/`: sequência de mensagens dispersas que convergem para um chat central e continuam rolando.
- `apps/multichat-infinite/`: overlay transparente de multichat contínuo, com filtros de plataforma/tema e controle de velocidade.
- `shared/messages.js`: mensagens organizadas por tema (`window.MultichatMessageThemes`) e pools por animação/plataforma (`window.MultichatPlatformMessagePools`).
- `shared/platforms.js`: metadados comuns de plataforma e fallback/carregamento do catálogo de emotes Twitch (`window.MultichatPlatforms`, `window.TwitchEmoteFallbacks`, `window.TwitchEmotes` e `window.loadTwitchEmotes`).
- `shared/badges/`: badges PNG por plataforma, nomeados `<plataforma>-badge.png`.
- `_specs/`: contexto e especificações SDD.
- `apps/`: animações executáveis independentes.

## Contratos compartilhados

### Mensagem

As entradas compartilhadas são arrays no formato `[plataforma, usuário, texto, emoteOpcional]`. Plataformas válidas: `youtube`, `tiktok`, `twitch` e `kick`. Os consumidores usam esses identificadores para cor, badge e tratamento de emotes.

### Temas

`window.MultichatMessageThemes` é um objeto cujas chaves são IDs estáveis de tema (por exemplo, `general` e `gta6`) e cujos valores são arrays de mensagens. Ao criar um tema, registre as mensagens aqui e conecte-o aos controles da animação que o oferece.

### Badges

Os arquivos compartilhados ficam em `shared/badges/`. Use esses arquivos nas duas páginas; atualize os caminhos relativos ao adicionar um novo consumidor. Evite cópias divergentes em pastas de animações. Metadados como nome, cor, badge, usuários e emojis/emotes ficam em `shared/platforms.js`; pools de frases podem continuar no app quando forem específicos da animação.

### Emotes da Twitch

`multichat-infinite` consulta `https://emotes.crippled.dev/v1/global/all` e mantém URLs de fallback no código para emotes usados na amostra. A rede pode estar indisponível; a animação deve iniciar sem esperar pela API. Em mensagens Twitch, use códigos de emote e não emojis Unicode comuns.

## Requisitos operacionais

- Abrir `index.html` diretamente ou servir a pasta localmente; nenhuma instalação é necessária.
- O overlay infinito deve manter o fundo transparente para composição no OBS.
- As páginas devem funcionar em navegadores atuais e tamanhos de tela variados.
- APIs e fontes externas são opcionais para a animação iniciar; providencie fallback quando possível.

## Verificações

- Sintaxe: `node --check apps/multichat-intro/script.js` e `node --check apps/multichat-infinite/script.js`.
- Visual: abrir a página no navegador e verificar animação, transparência, filtros, badges e emotes.
- Captura final: verificar o posicionamento e a transparência usando uma fonte de navegador no OBS.

Não há suíte de testes nem comandos de build configurados atualmente.
