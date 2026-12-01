# Arquitetura

## Visão geral

Aplicação estática React compilada pelo Vite. `src/main.jsx` carrega os tokens, estilos e o componente em `src/app/App.jsx`. Não existe API de edição ou CMS; os dados editoriais são módulos JavaScript versionados.

## Responsabilidades

- `src/app/App.jsx`: decide se exibe a home ou uma proposta e mantém a navegação baseada nos slugs permitidos.
- `src/components/layout/PortalShell.jsx`: cabeçalho, navegação entre seções e rodapé.
- `src/components/ui/`: ícones, personagens, abas e exploração de mapas.
- `src/features/citizenship/PortalContent.jsx`: reúne as seções informativas.
- `src/features/history/HistoryTimeline.jsx`: apresentação cronológica e diálogo de imagem.
- `src/features/journey/`: etapas, perguntas, recompensas e hook de progresso persistido.
- `src/features/proposals/ProposalPage.jsx`: página e navegação entre as duas propostas.
- `src/data/citizenship/`, `src/data/proposals/`, `src/data/journey/`: conteúdo agrupado por domínio. `src/data/content.js` continua como barrel de compatibilidade.
- `src/styles/tokens.css` e `src/styles/app.css`: tokens globais e estilos dos componentes/experiências.

## Navegação e estado

A home é uma página única com âncoras para as seções. As propostas usam o parâmetro `proposta`, validado contra os dois slugs declarados nos dados. `pushState` e `popstate` mantêm voltar/avançar do navegador. A jornada armazena estado local no navegador via `useJourneyProgress`; a chave e o caminho de migração legado devem ser mantidos ao evoluir o formato.

Os painéis de abas, mapas, quiz, álbum e diálogo são controlados por estado React. A fonte de conteúdo permanece em arquivos locais; a URL não fornece texto ou caminho arbitrário de imagem.

## Imagens

`assets/` guarda fontes originais. `assets/optimized/manifest.js` e `scripts/optimize-images.mjs` descrevem derivados e variantes responsivas. Não remova fonte original apenas por falta de uma ocorrência textual: confira manifestos, imports e script.

## Publicação

Vite gera `dist/`. Vercel deve executar `npm run build` e servir esse diretório. `vercel.json` configura headers estáticos; a CSP fica `Report-Only` até validação dos relatórios no ambiente publicado.
