# Sistema de design — álbum de figurinhas

## Organização da coleção

O álbum é uma coleção editorial integrada à folha ilustrada da jornada. As figurinhas ficam agrupadas por personagem, em vez de misturadas em uma grade única. Cada grupo mostra o nome público da personagem, seu contador individual e três espaços numerados. A coleção completa tem nove figurinhas: três para Maria, três para Millena e três para Geovana.

| Personagem | Figurinha 1 — hero | Figurinha 2 — talk | Figurinha 3 — wow |
|---|---|---|---|
| Maria | `mariastckersalt.png` | `maria-talk.png` | `mariawuw.png` |
| Millena | `milenahappystcker.png` | `milena-vogal.png` | `milenawow.png` |
| Geovana | `geovana-smile-nobg.png` | `geovana-talk.png` | `geovana-wow.png` |

Os nomes `hero`, `talk` e `wow` são identificadores internos das poses e não aparecem na interface. O componente `Character` resolve essas poses pelo manifesto `assets/optimized/manifest.js`, com fallback para o arquivo original. No álbum, no modal ampliado e no feedback de conquista, `compactOnMobile={false}` mantém a arte da figurinha igual em todos os tamanhos de tela.

## Estados e progresso

- **Bloqueada:** espaço reservado numerado, com contorno pontilhado e símbolo `?`; a arte não é carregada nem revelada.
- **Conquistada:** arte original otimizada, fundo verde claro e borda sólida. O controle tem nome acessível e abre a ampliação.
- **Recém-conquistada:** contorno roxo adicional e rótulo “Nova”, além do feedback da resposta correta com a personagem e a pose recebida.
- **Coleção completa:** resumo verde e mensagem de conclusão quando as nove recompensas foram conquistadas.

O resumo do álbum apresenta conquistas e itens restantes; cada personagem apresenta seu próprio contador `n/3`. Os oito indicadores de parada continuam medindo a jornada, separadamente do contador de nove figurinhas. Depois de concluir as oito paradas, uma pergunta bônus sobre o Art. 225 da Constituição desbloqueia a nona figurinha, sem criar uma nova parada.

## Interação e acessibilidade

As figurinhas conquistadas são botões que funcionam por toque e teclado. O diálogo de ampliação tem título acessível, botão de fechar, foco nativo de `<dialog>` e altura limitada à tela com rolagem interna. O feedback de conquista usa `role="status"`. As poses decorativas têm texto alternativo vazio quando o nome da figurinha já é fornecido pelo controle ou pelo título do diálogo.

O estado recém-conquistado usa o movimento já existente do portal; as regras globais de `prefers-reduced-motion` reduzem animações. As áreas de toque mantêm os estilos comuns dos botões. Em celular, tablet e desktop, cada personagem mantém três colunas estreitas de figurinha, com imagens contidas em seus espaços e sem recorte.

## Persistência e migração

O armazenamento continua na chave `trilha-cidadania-jornada-v1`, agora com `version: 2`, IDs de paradas concluídas, IDs de figurinhas conquistadas, registros de conquistas anteriores e uma lista preservada de IDs legados. A migração do formato v1 deduplica as recompensas que podem ser ligadas com segurança às novas artes e guarda cada recompensa antiga como registro legado. Uma cópia integral do valor v1 fica na chave `trilha-cidadania-jornada-v1-backup-v1`. O formato v2 é idempotente e a migração não se repete após a gravação.

Uma recompensa anterior de Maria usava a pose `hero`, que o componente antigo substituía por outra imagem em telas móveis. Como não há como saber qual imagem aquele visitante viu, seu registro é preservado sem associação especulativa à coleção nova. Reiniciar exige confirmação explícita e limpa progresso novo, registros legados e a cópia v1.
