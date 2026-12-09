# SDD: desenvolvimento guiado por especificações

Este diretório é a fonte de contexto para mudanças neste projeto. Use-o para planejar e revisar alterações feitas por pessoas ou agentes de IA.

## Fluxo de trabalho

1. **Entender:** leia `project.md`, a especificação da animação afetada e as instruções locais (`AGENTS.md`, se existirem).
2. **Especificar:** para uma funcionalidade ou alteração com impacto visível, crie uma especificação a partir de `templates/feature-spec.md`. Registre objetivo, comportamento esperado, limites e critérios verificáveis antes de implementar.
3. **Planejar:** divida a especificação em etapas pequenas, identificando arquivos, dependências e riscos. Use `templates/tasks.md` se a mudança exigir mais de uma etapa.
4. **Implementar:** altere apenas o necessário para satisfazer a especificação. Preserve o funcionamento sem frameworks ou etapa de compilação, salvo decisão explícita em uma especificação aprovada.
5. **Verificar:** execute verificações proporcionais à mudança. Para JavaScript, use `node --check`; confira manualmente as páginas em navegador e no OBS quando houver alteração visual ou de captura. Não afirme verificações que não foram executadas.
6. **Fechar:** marque tarefas concluídas e atualize a documentação afetada. Mantenha decisões duradouras em `project.md`; mova especificações concluídas para `archive/` apenas se for útil preservar o histórico.

## Quando criar uma especificação

- Crie uma para novas animações, novos controles ou comportamentos que atravessem mais de um arquivo ou página.
- Para ajustes visuais pequenos e isolados, uma especificação formal não é necessária; mantenha este contexto atualizado se a alteração mudar uma regra compartilhada.
- Se o pedido estiver incompleto, registre premissas explícitas na especificação em vez de inventar requisitos silenciosamente.

## Organização

- `project.md`: contexto permanente, arquitetura, contratos compartilhados e regras para agentes.
- `apps/` (na raiz do projeto): páginas das animações.
- `animations/`: especificações por animação, dentro deste diretório SDD.
- `templates/`: modelos para novas especificações e planos de tarefas.
- `archive/`: especificações concluídas que ainda tenham valor histórico.

## Orientações para agentes de IA

- Leia esta página e os documentos relevantes antes de editar.
- Trate especificações como requisitos; se o código divergir, sinalize a divergência e evite ampliar o escopo sem autorização.
- Prefira HTML, CSS e JavaScript nativos. Não introduza dependências para efeitos que possam ser implementados de forma simples no navegador.
- Mantenha transparente o fundo das fontes OBS que exigem transparência.
- Não substitua nem mova assets do usuário sem atualizar todos os consumidores e referências.
- Depois de editar, informe arquivos alterados e verificações realmente realizadas.
