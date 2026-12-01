# Histórico de alterações

## Reestruturação técnica, documentação, segurança e identidade visual — 01/12/2026

- Organizados os módulos React por aplicação, layout, interface, jornada, história, propostas e domínio dos dados; `src/data/content.js` permanece como camada de compatibilidade.
- Documentadas arquitetura, segurança e manutenção de conteúdo; o README agora descreve a execução e publicação e o texto original das propostas foi preservado em `docs/PROPOSTAS-ORIGINAIS.md`.
- Atualizados tokens e estilos para texto neutro escuro, fundo claro e acentos verdes, azuis e roxos, com leitura editorial mais contínua nas seções da home.
- Refinado o hero para manter a base clara em telas móveis e desktop; favicon.svg e apple-touch-icon.png são derivados otimizados de public/favicon.jpg.
- Removidos estilos órfãos do antigo hero com personagens; mantida a ilustração original da capa e o componente reutilizável de personagens.
- Mantido o widget VLibras e retirado o inicializador duplicado; configurado carregamento deferido e adicionados cabeçalhos de segurança locais, com CSP em modo Report-Only.
- Auditoria de dependências concluída sem vulnerabilidades reportadas. Build Vite validado; validações de navegação e responsividade seguem registradas no relatório da etapa.

## Revisão acadêmica e referências — 29/11/2026

- Corrigidas as explicações das regras de voto e contextualizados os marcos eleitorais de 1932, 1933 e 1988.
- Organizadas as referências por categoria e adicionadas as leis federais, estadual do Paraná e municipal de Araucária relacionadas à saúde escolar e à educação ambiental.
- Atualizado o link de CAPS/UBS, acrescentados os contatos municipais do Conselho Tutelar e do CRAS com indicação de que o canal é institucional, e esclarecido que o CVV não substitui atendimento clínico.
- Atualizada a descrição do Enem conforme as funções divulgadas pelo Inep para 2026.
- Preservados os textos originais das propostas estudantis e o aviso de que não têm vigência legal.

## Refinamento React/Vite — 29/11/2026

- O ponto de entrada React está em `src/main.jsx`, com a aplicação em `src/App.jsx`.
- Componentes reutilizáveis ficam em `src/components/`, dados em `src/data/`, lógica de progresso em `src/hooks/` e estilos em `src/styles/`.
- As abas e mapas montam os painéis ativos via estado React; quiz, diálogo e álbum também respondem ao estado da interface.
- Ícones Lucide usam um componente comum para tamanho e espessura de traço.
- Textos das propostas, leis, referências e o aviso legal foram preservados.
- Para desenvolver e compilar: `npm run dev` e `npm run build`.

## Registro das etapas anteriores

- Base visual em `style.css` refatorada para o sistema de caderno/fanzine solicitado.
- Paleta fixa em variáveis CSS, tipografia de interface, fundo de papel e componentes arredondados.
- `script.js` atualizado com fallback das personagens, abas acessíveis, barra de progresso, ScrollSpy e suporte a interação por painel.
- Ajustes para `prefers-reduced-motion` e imagens com filtro adesivo.

## Próximas atualizações
- Confirmar páginas específicas oficiais ainda não disponíveis para captura direta.
- Revisar visualmente em dispositivos móveis reais.
- Incluir `video/apresentacao.mp4` no diretório `video/` quando o arquivo estiver disponível.

## Atualização concluída

- Criado o novo `index.html` como hub com sete etapas e dois cards-portais.
- Criada `juventude-viva.html` com mapa da rede de cuidado, painel interativo, linha do tempo e separação entre resumo e artigos.
- Criada `herdeiros-do-planeta.html` com ilustração da escola verde, zonas interativas, linha do tempo Hoje → Futuro e separação entre resumo e artigos.
- Os textos dos Projetos de Lei 18/2026 e 19/2026 foram mantidos como conteúdo institucional.
- Em todas as páginas existe o aviso: "Proposta elaborada por estudantes. Não é lei em vigor."
- Toda referência de imagem principal usa a pasta `assets/` e o fallback por inicial continua ativo.
- Restauradas as etapas Assistir, marco CLT de 1943 e data completa da Lei Áurea.
- Restaurados artigos e voto juvenil. CVV 188 e Disque 100 aparecem em destaque; Conselho Tutelar e CRAS orientam procurar o serviço da cidade. SENAI/FIEP e Câmara de Araucária permanecem como espaços oficiais.
- Textos literais dos artigos 18/2026 e 19/2026 transferidos para as abas internas, com Ementa e Justificativa completas.
- Mapas receberam SVGs, estados de painel, conteúdo `noscript`, incisos e posições clicáveis.
- Adicionados favicon, metadados Open Graph, theme color e página 404.
- Geovana foi renomeada para `geovana-smile-nobg.png`.

## Verificações externas em 29/11/2026
- CVV: 188 gratuito, sigiloso e atendimento 24 horas.
- MEC: página oficial do Pé-de-Meia conferida; valores não foram repetidos na interface.
- Sistema FIEP/SENAI: página oficial de cursos técnicos gratuitos conferida.
- Câmara Municipal de Araucária: site oficial conferido.

## A confirmar
- URLs específicos oficiais do Disque 100, Conselho Tutelar e CRAS.
- Arquivo `video/apresentacao.mp4` e poster dedicado ainda não fornecidos.

## Passo 5 — Jornada gamificada do hub
- Adicionado caminho jogável com oito paradas, estados novo/atual/concluído e progressão local.
- Implementadas duas paradas completas: Assistir e Conhecer, com micropassos, perguntas, feedback, fonte e figurinha.
- Adicionado diálogo acessível com foco modal, fechamento por Esc e retorno ao botão da parada.
- Adicionado álbum de oito posições e botão de recomeço.
- Estado salvo em `localStorage` com fallback seguro; nenhuma informação é enviada ao servidor.
- Sem JavaScript, as paradas aparecem como lista numerada com links às seções.

### Fatos conferidos em 29/11/2026
- Lei Áurea de 13/05/1888: https://www.planalto.gov.br/ccivil_03/leis/lim/lim3353.htm
- Código Eleitoral de 1932: https://www.planalto.gov.br/ccivil_03/decreto/1930-1949/d21076.htm
- Voto facultativo aos 16 e 17 anos e obrigatório a partir dos 18: Constituição, art. 14.
- Meio ambiente equilibrado para gerações presentes e futuras: Constituição, art. 225.
- CVV 188: gratuito, sigiloso e disponível 24 horas — https://www.cvv.org.br/

### A confirmar
- URLs específicas oficiais do Disque 100, Conselho Tutelar e CRAS.
- Arquivo `video/apresentacao.mp4`.

## Fase 1 — Revisão geral concluída
- O texto das propostas nas páginas internas foi alinhado ao README, com Ementa, artigos, incisos e Justificativa completa.
- Os painéis citam os incisos do Art. 3º. O painel de árvores usa avaliação ambiental; não afirma arborização como ação separada.
- Foi mantida a linha “Caminho ilustrativo (a proposta não define uma ordem)”.
- Apoio foi organizado em abas e inclui Maria como guia no card acolhedor.
- Links e informações de apoio sem verificação específica foram removidos da publicação.
- CVV 188 e Disque 100 aparecem em destaque. Conselho Tutelar e CRAS orientam procurar o serviço da cidade.
- O marco 1943, a Lei Áurea de 13/05/1888, os artigos constitucionais e o bloco “No dia a dia” foram mantidos no hub.
- O fallback sem JavaScript, os listeners separados e o scroll suave dos painéis foram preservados.

## Apoio — itens solicitados
- Adicionados CAPS/UBS, ENEM, SISU, PROUNI, FIES, CRAS e SAMU 192.
- O SAMU 192 é apresentado apenas para emergências médicas.
- Os cards remetem às páginas oficiais vigentes, sem publicar valores ou regras que possam mudar.

## Etapa 3 — Refinamento visual e experiência — 29/11/2026

- A abertura e a navegação dão acesso direto à jornada gamificada; o indicador acompanha a seção atual e evita esconder destinos sob a barra fixa.
- Refinada a leitura das oito paradas em celular, o estado da parada atual e a semântica acessível do progresso.
- Reaproveitadas as expressões existentes das personagens no feedback de respostas corretas e incorretas, sem adicionar arquivos de imagem.
- `Character` preserva `alt=""` para ilustrações decorativas; o retorno ao topo das propostas agora aponta para um destino existente.
- Preservados quiz, abas, mapas, armazenamento local, reinicialização e textos das propostas.
- Registrada para etapa posterior a otimização responsiva de algumas artes de alta resolução; os arquivos originais foram preservados.

## Etapa 4 — Redesign visual e interatividade responsiva — 29/11/2026

- Recomposta a abertura como capa editorial ilustrada, com textura de papel, camadas de adesivo e hierarquia tipográfica ampliada.
- Redesenhada a navegação desktop em faixa compacta numerada, com estados ativo e visitado; as oito etapas e suas âncoras foram preservadas.
- Transformadas as oito paradas em um percurso editorial assimétrico, com destaque para etapa atual, concluídas, progresso e reinicialização.
- Refeito o álbum como folha de coleção ilustrada, com expressões variadas existentes, espaços de figurinhas e títulos sem quebra no meio das palavras.
- Incluída personagem no encerramento; a capa usa prioridade de carregamento e variantes compactas já existentes em celular, enquanto imagens abaixo da dobra são carregadas sob demanda.
- Criado menu recolhível para celular, com seção atual, acessos numerados e indicação de itens visitados; cartões e percurso reorganizados para toque.
- Figurinhas conquistadas agora abrem uma visualização ampliada; a conquista mais recente recebe destaque acessível.
- Estados de toque, quiz, álbum e progresso mantêm retorno visual e suporte a movimento reduzido.
- Preservados arquivos originais de arte, conteúdo estudantil e lógica do progresso.
## Etapa 5 — Otimização de imagens e desempenho — 29/11/2026

- Adicionada a dependência de desenvolvimento sharp e o comando reproduzível npm run optimize:images, que gera variantes AVIF/WebP responsivas e um manifesto para os dez arquivos usados pela interface; os originais permanecem intactos.
- Geradas 39 versões derivadas em assets/optimized/ (38 variantes responsivas de personagens e WebP do pôster); transparência e proporções foram preservadas.
- Atualizados Character.jsx, Journey.jsx e App.jsx para servir formatos modernos com fallback original, seleção responsiva, carregamento sob demanda dos elementos fora da abertura e prioridade para personagens principais; o pôster usa WebP.
- Os dez arquivos ativos somam 8.014.526 bytes originais. A menor variante AVIF de cada arte e o pôster WebP somam 223.670 bytes (redução potencial de 7.790.856 bytes; 97,21% nessa comparação por arquivo). O payload varia conforme viewport e imagens visíveis.
- Comparação visual lado a lado não mostrou perda perceptível de transparência, contornos, nitidez, cor ou proporção.
- npm run build concluído; testes no navegador em 375, 390, 430, 768, 1366 e 1920 px não encontraram imagens quebradas nem rolagem horizontal. Abas, pergunta/feedback, progresso e abertura de figurinha no álbum verificados. git diff --check verificado.

## Sistema de figurinhas — coleção equilibrada por personagem — 29/11/2026

- O álbum passa a ter nove figurinhas distintas e balanceadas: três para Maria, três para Millena e três para Geovana. As oito paradas da jornada foram mantidas; oito perguntas existentes recebem recompensas fixas e intercaladas, e uma pergunta bônus distinta sobre o Art. 225 libera a nona figurinha após a conclusão da jornada.
- Ordem intercalada: perguntas das paradas Assistir, Conhecer e Compreender recompensam Maria 1, Millena 1 e Geovana 1; Questionar, Propor e Apoio recompensam Maria 2, Millena 2 e Geovana 2; Participar e Fontes recompensam Maria 3 e Millena 3; a pergunta bônus recompensa Geovana 3.
- Cada resposta correta concede somente o ID estável da recompensa associada à pergunta. Respostas incorretas continuam permitindo nova tentativa; repetir uma pergunta não duplica a figurinha. O feedback mostra a arte recebida e o álbum destaca a conquista.
- O álbum agora agrupa espaços conquistados e bloqueados por personagem, sem revelar a arte bloqueada, com contadores individuais, total, restantes e estado de coleção completa; as figurinhas conquistadas abrem ampliação.
- Reaproveitadas nove artes distintas já derivadas no manifesto AVIF/WebP existente; Character usa a mesma pose no celular e no desktop dentro do álbum e feedback. Não foram criadas conversões ou arquivos de imagem novos.
- O armazenamento foi atualizado para esquema v2 de modo idempotente. A migração preserva paradas concluídas, associa artes antigas somente quando a correspondência é segura, mantém recompensas antigas como registros e salva cópia integral do valor v1. Reiniciar agora pede confirmação explícita.
- Na migração do álbum antigo, sete registros podem ser comparados às poses salvas; associações de imagens iguais são deduplicadas na coleção nova, mas cada conquista histórica é preservada. O antigo “hero” de Maria, que variava entre celular e desktop, permanece como registro legado sem associação presumida.
- Criado DESIGN_SYSTEM.md com organização visual, estados, contadores, interação, responsividade e migração. A quantidade final é nove perguntas/recompensas: oito existentes mais a pergunta bônus do álbum.

## Redesign editorial das propostas e da linha do tempo — 01/12/2026

- Reorganizadas as duas propostas em quatro etapas navegáveis, com controles anterior/próxima, posição atual, navegação direta e área de leitura; textos dos artigos e justificativas foram preservados.
- Criadas capas distintas com as imagens originais de juventude e plantio e variantes responsivas AVIF/WebP, mantendo fallback JPG e prioridade de carregamento.
- Incluída aba de referências contextuais por tema, com aviso explícito de que as fontes relacionadas não tornam as propostas estudantis leis vigentes.
- Substituída a lista histórica por mural cronológico responsivo e visualização ampliada em diálogo acessível. Foram associadas imagens a 1932, 1943 e 1988; a autoria original não veio nos arquivos e isso está indicado na interface. Imagens sem correspondência segura não foram associadas a eventos.
- Atualizado o script reproduzível de otimização para ler os assets nas pastas atuais e gerar 51 variantes derivadas, sem modificar os originais.
- Build de produção concluído. Permanecem pendentes os créditos e a proveniência fotográfica original das três imagens usadas.

## Ajustes prioritários de responsividade e remoção do vídeo — 01/12/2026

- Ajustada a composição mobile da home para evitar largura intrínseca excedente no título, ações e painel de personagens; a navegação compacta passa a ter uma coluna em celulares estreitos.
- Rebalanceada a faixa de navegação desktop para oito entradas após remover a seção de vídeo, sem deixar uma coluna vazia.
- Refinados espaçamentos e tamanhos de leitura no percurso, quiz, álbum, mural histórico, capas das propostas, abas e diálogos em celular, preservando o enquadramento integral das ilustrações das propostas.
- Removidos do portal o player, poster, seção de apresentação e item órfão da navegação. A transcrição não continha informações exclusivas; direitos, história, desafios e propostas já têm seções próprias.
- Mantida a primeira parada da jornada e sua persistência, agora apresentada como “Introdução”; preservado o ID legado para não afetar progresso salvo.
- Removidos imports e estilos exclusivos do vídeo e o poster do manifesto de otimização. O arquivo original de mídia foi preservado; o script agora gera 50 variantes sem o poster.
- Emulada a home e as duas propostas em 320, 360, 375, 390, 430, 768, 1366 e 1920 px; a largura do documento correspondeu à viewport em todos os tamanhos. A navegação deslizável permanece confinada ao próprio componente.
- Testados os quatro passos da proposta e o fluxo da primeira parada do quiz, com abertura do diálogo, seleção, feedback correto e desbloqueio de uma figurinha. O mural e seu diálogo de fotografia também foram conferidos em 375 px.
- Build e verificações `git diff --check` e `git diff --cached --check` concluídos.

## Capa inicial e contextualização do CVV — 01/12/2026

- Integrada à abertura a arte original `assets/fundos/fundo-home-primeira-tela.jpg`, com variantes responsivas AVIF/WebP no manifesto e fallback para o arquivo original; o script de otimização aceita processar uma chave individual sem substituir os demais registros do manifesto.
- A capa mantém proporção e enquadramento integral, com prioridade de carregamento na primeira tela.
- O encerramento da jornada agora celebra a conclusão, conduz às propostas e oferece um link para continuar explorando o portal. O CVV 188 permanece em bloco complementar com contexto de apoio emocional e esclarecimento de que não substitui atendimento psicológico ou clínico.
- Build de produção concluído; a capa foi conferida visualmente em 375, 768 e 1366 px e carregou as variantes AVIF adequadas a cada largura, sem corte ou overflow horizontal.
- O encerramento foi conferido em 375 e 1366 px com estado de jornada completa temporário no preview; hierarquia de celebração/propostas e bloco complementar do CVV foram verificados. O valor de localStorage anterior foi restaurado após o teste.
- `git diff --check` e `git diff --cached --check` concluídos sem erros.
