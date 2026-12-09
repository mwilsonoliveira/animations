# Especificação: introdução do multichat

Aplicação: `../../apps/multichat-intro/`.

## Propósito

Mostrar mensagens de YouTube, TikTok, Twitch e Kick aparecendo pela tela, convergindo para uma coluna e entrando em um card central. O chat continua recebendo mensagens até o fim da sequência.

## Comportamento atual

- Fundo preto; mensagens iniciais usam badges compartilhadas e convergem verticalmente antes do card.
- A borda e o fundo do card aparecem durante a transição; as mensagens empilhadas são transferidas para o chat sem serem recriadas.
- Mensagens novas entram abaixo das existentes, que sobem conforme o chat avança.
- A tecla Espaço reinicia a sequência.
- Seed e pools de mensagens em `../../shared/messages.js`; metadados de plataforma e emotes Twitch em `../../shared/platforms.js`. Não mantenha cópias locais desses dados.

## Critérios de aceitação

- A sequência inicial e a transferência para o card não causam desaparecimento, duplicação ou salto perceptível nas mensagens.
- As badges correspondem à plataforma e as mensagens Twitch renderizam emotes quando disponíveis.
- A sequência pode ser reiniciada com Espaço.
