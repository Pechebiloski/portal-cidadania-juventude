# Segurança e manutenção

## Modelo

O portal é conteúdo estático público. Não há API de escrita, painel administrativo, formulário de publicação nem upload de conteúdo. Os textos e referências publicados são código versionado. A jornada salva progresso somente no armazenamento local do próprio navegador; isso não é um mecanismo de autenticação ou dado confiável para decisões externas.

## Controles no código

- Rotas de propostas aceitam somente os dois slugs conhecidos.
- React renderiza conteúdo como texto; não se deve introduzir HTML remoto via `dangerouslySetInnerHTML`.
- Links externos abertos em nova aba usam `noopener noreferrer`.
- O site não lê credenciais ou segredos de ambiente no cliente.
- VLibras é carregado de `vlibras.gov.br`; fontes são fornecidas pelo Google Fonts. São dependências de terceiros e devem ser revistas periodicamente.
- `vercel.json` define nosniff, política de referenciador, permissões de câmera/microfone/geolocalização, bloqueio de frames e CSP em modo `Report-Only`. Os relatórios da implantação devem ser inspecionados antes de impor CSP; a integração externa pode exigir ajuste de domínios.

## Atualização segura

1. Revise alterações de conteúdo, código e dependências antes de publicar.
2. Execute `npm audit` e `npm run build`; investigue avisos sem aplicar atualizações forçadas indiscriminadamente.
3. Confira no navegador links, assets, console, navegação por teclado e integração de terceiros.
4. Mantenha MFA no GitHub e Vercel, limite colaboradores, proteja `main`, bloqueie force push e use revisão obrigatória quando disponível.
5. Guarde credenciais em armazenamento privado da plataforma e faça rotação em caso de exposição.

As configurações da organização, proteção de branch, MFA e permissões remotas não podem ser confirmadas por este repositório. A configuração Vercel local só terá efeito se o projeto estiver ligado ao arquivo e as regras forem aceitas pela plataforma.

## Terceiros e CSP

O script VLibras e seus recursos carregados internamente podem mudar. A CSP é deliberadamente não bloqueante (`Content-Security-Policy-Report-Only`) para permitir coleta e ajuste com evidência real. Não transforme em política executável sem testar páginas, fontes, imagens, frames e o widget publicado.
