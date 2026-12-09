# Especificação: multichat infinito

Aplicação: `../../apps/multichat-infinite/`.

## Propósito

Exibir um chat de demonstração contínuo como overlay transparente, posicionado no canto inferior esquerdo e utilizável como fonte de navegador no OBS.

## Comportamento atual

- Adiciona mensagens continuamente e limita a quantidade renderizada para manter o overlay leve.
- Usa temas e pools compartilhados de `../../shared/messages.js`, além de variações aleatórias filtradas por plataforma e tema.
- Oferece checkboxes para filtrar YouTube, TikTok, Twitch e Kick e temas como Geral e GTA VI.
- Botões `+` e `−` ajustam o intervalo entre mensagens; a barra indica velocidade mínima e máxima.
- Evita repetir o mesmo conteúdo nos dez envios seguintes.
- Metadados e emotes Twitch vêm de `../../shared/platforms.js`; carregamento externo não bloqueia a primeira renderização.

## Critérios de aceitação

- Fundo transparente, chat ancorado à esquerda inferior e controles operáveis sem cobrir o chat em resoluções usuais.
- Mensagens respeitam as plataformas e os temas marcados; desmarcar remove mensagens incompatíveis já visíveis.
- Velocidade respeita os limites configurados e o indicador acompanha os botões.
- Nenhuma mensagem se repete dentro da janela das dez mensagens seguintes, salvo se o conjunto filtrado não oferecer variedade suficiente; nesse caso, o gerador deve evitar travar e aguardar/continuar com segurança.
- O chat aparece mesmo sem rede e usa fallbacks para emotes conhecidos.
