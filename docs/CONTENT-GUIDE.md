# Guia de conteúdo

## Onde editar

- Direitos, contexto histórico, desafios, apoio e referências: `src/data/citizenship/content.js`.
- Textos e metadados das propostas: `src/data/proposals/content.js`.
- Mapas das propostas: `src/data/proposals/maps.js`.
- Etapas, quiz, figurinhas e bônus: `src/data/journey/content.js`.
- Composição das seções informativas: `src/features/citizenship/PortalContent.jsx`.
- Páginas das propostas: `src/features/proposals/ProposalPage.jsx`.
- Linha do tempo: `src/features/history/HistoryTimeline.jsx`.

`src/data/content.js` reexporta módulos antigos para compatibilidade. Código novo deve importar do domínio específico.

## Propostas estudantis

O texto fonte integral está em `docs/PROPOSTAS-ORIGINAIS.md`; a aplicação apresenta os dados em `src/data/proposals/content.js`. Preserve integralmente e confira ambos ao alterar. Não misture as propostas, não modifique autoria e mantenha visível o aviso: “Proposta elaborada por estudantes. Não é lei em vigor.” Contextualização jurídica deve distinguir legislação vigente, política pública e proposta estudantil.

## Fontes, imagens e personagens

Inclua fonte direta e institucional junto a afirmações verificáveis. Não declare um serviço disponível sem confirmação atual. Imagens originais e personagens estão em `assets/`; verifique nomes, créditos, manifestos, imports e script de otimização antes de mover ou remover qualquer arquivo. Mantenha proporção, transparência, textos alternativos e estados de personagem.

## Jornada e validação

Não renomeie a chave de `localStorage`, identificadores das etapas ou figurinhas sem plano de migração compatível. Após mudanças, valide build, navegação, quiz, progresso antes/depois de recarregar, álbum, mapas, links e a página das duas propostas. Confira se os textos integrais continuam iguais à fonte original.
