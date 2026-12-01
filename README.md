# Portal da Cidadania e Juventude

Portal educativo desenvolvido em contexto escolar por Maria, Millena e Geovana. A experiência apresenta direitos, participação cidadã, uma jornada interativa e duas propostas estudantis. As propostas **não são leis em vigor**.

O texto integral das propostas está preservado em [`docs/PROPOSTAS-ORIGINAIS.md`](docs/PROPOSTAS-ORIGINAIS.md).

## O que o portal oferece

- Conteúdo sobre cidadania, direitos, participação e história.
- Jornada gamificada com quiz, progresso local e álbum de figurinhas.
- Mapas interativos, linha do tempo e referências institucionais.
- Páginas próprias para Juventude Viva e Herdeiros do Planeta.
- Navegação por teclado, foco visível, suporte a movimento reduzido e integração com VLibras.

## Tecnologias

React 18, Vite 6, JavaScript ES modules, CSS e Lucide React. O script de imagens usa Sharp. O site é predominantemente estático; o progresso é salvo localmente no navegador.

## Estrutura

```text
src/app/                    composição e navegação da aplicação
src/components/layout/      cabeçalho, navegação e rodapé
src/components/ui/          componentes reutilizáveis
src/features/citizenship/   seções de conteúdo do portal
src/features/history/       linha do tempo
src/features/journey/       jornada, quiz e persistência
src/features/proposals/     páginas das propostas
src/data/                   conteúdo separado por domínio
src/styles/                 tokens visuais e estilos
assets/                     artes originais e derivados otimizados
scripts/                    ferramentas de manutenção
docs/                       documentação e propostas originais
```

Veja [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md), [`docs/CONTENT-GUIDE.md`](docs/CONTENT-GUIDE.md) e [`docs/SECURITY.md`](docs/SECURITY.md) para detalhes.

## Requisitos e execução local

Use uma versão LTS atual do Node.js compatível com Vite 6 e npm.

```sh
npm install
npm run dev
```

Comandos úteis:

```sh
npm run build             # compilação de produção em dist/
npm run preview           # servidor local do build
npm run optimize:images   # recria derivados conforme a lista explícita do script
npm audit                 # consulta vulnerabilidades publicadas nas dependências
```

O processo de otimização preserva os arquivos fonte; consulte `scripts/optimize-images.mjs` antes de mudar entradas ou parâmetros.

## Acessibilidade e conteúdo

Imagens informativas devem receber texto alternativo adequado; imagens decorativas podem usar `alt=""`. Preserve os identificadores de etapas e o formato de persistência existentes ao alterar a jornada. Referências externas devem abrir com proteção `rel="noopener noreferrer"` quando usarem nova aba. Não publique os textos originais como HTML não confiável.

## Publicação no Vercel

Importe o repositório no Vercel, mantenha o preset Vite, use `npm run build` e `dist` como diretório de saída. O arquivo `vercel.json` define cabeçalhos HTTP; a CSP está em modo `Report-Only` para que os relatórios possam ser observados antes de eventual aplicação restritiva. A configuração remota da conta e os cabeçalhos efetivamente servidos devem ser confirmados no deployment.

Para proteger publicação e conteúdo, ative MFA no GitHub/Vercel, restrinja colaboradores e permissões de deploy, proteja a branch principal contra force push e exija revisão antes de integrar alterações. Armazene segredos somente nas configurações privadas da plataforma; esta aplicação não requer segredos no cliente.

## Créditos e referências

Os textos das propostas são de autoria das estudantes. As fontes legislativas e institucionais citadas na interface são mantidas nos módulos de dados em `src/data/`. Não interprete conteúdo pedagógico ou proposta estudantil como lei ou serviço público implementado.
