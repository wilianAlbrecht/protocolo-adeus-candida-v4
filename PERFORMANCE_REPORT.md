# Relatório de performance — 05/12/2026

> Revisão posterior: a sequência dos popups foi alterada a pedido do usuário após esta auditoria. As métricas e hashes de performance abaixo registram a versão anterior dessa lógica. Consulte a revisão ao fim do relatório e `popup-sequence-evidence.json` para a validação atual.

## Resultado e escopo

Otimização técnica aplicada às três páginas e aos scripts próprios, preservando os textos, links, parâmetros, imagens, ordem das seções, estilos, eventos, animações e fluxos existentes. As nove comparações de screenshots foram idênticas byte a byte; os pixels RGBA das 21 imagens também permaneceram idênticos. Nenhuma dependência foi adicionada ao projeto e nenhuma configuração de produção foi alterada.

Código local: **110.645 → 86.269 bytes (22,03% menos)**. Documento principal: **72.433 → 56.232 bytes (22,37% menos)**. O ganho de transferência é menor quando a hospedagem já comprime os arquivos: HTML principal Gzip **15.732 → 14.199 bytes**.

As medições são de laboratório local, com serviços externos interceptados. Não demonstram desempenho de produção nem garantem Lighthouse ≥95 ou INP real ≤100 ms. A economia de bytes é determinística; os tempos são amostras sujeitas à variação.

## Referência original e evidências

- Original completo, antes de qualquer alteração: `/tmp/webperf-20261205-original` (30 arquivos, incluindo README; 1.904.561 bytes).
- Manifesto original: `/tmp/webperf-original-manifest.json`, com SHA-256 e tamanhos.
- Evidências persistentes nesta pasta: [performance-evidence.json](performance-evidence.json), incluindo medições, tamanhos, hashes e resultados dos testes.
- Screenshots e saídas auxiliares: `/tmp/webperf-results`.
- O diretório `.git` disponível não é um repositório Git utilizável nesta sessão; foi feita cópia não destrutiva. Os diretórios em `/tmp` são temporários e devem ser guardados em local permanente se necessário.

## Diagnóstico inicial

Arquitetura estática: `index.html`, `cupom.html`, `cupom-75.html`, quatro scripts JavaScript próprios e uma folha CSS externa. Não há framework, gerenciador de dependências, build, servidor de aplicação ou configuração de hospedagem no projeto. Fontes locais/sistema (Segoe UI, Arial, Helvetica, Times New Roman e fallbacks), sem downloads de fontes. Não há vídeos, APIs próprias, formulários ou quiz no código local.

O documento principal continha CSS e JS próprios legíveis, com comentários e espaços de formatação. O CSS principal já era inline: não existe cadeia de download para ele. `exit-popup.css` é a única folha externa que bloqueia renderização e é pequena; sua posição e estratégia foram preservadas para manter os estados do dialog desde o início. Scripts próprios externos continuam nas mesmas posições e ordem.

Há 21 imagens WebP, 1.793.888 bytes no original. Todas as imagens HTML secundárias já tinham `loading="lazy"`; dimensões e `decoding="async"` já estavam definidos na maioria dos elementos. A logo já possuía `fetchpriority="high"`, sem lazy loading. A imagem comparativa do hero é reutilizada em dois SVGs. Oito prints de WhatsApp são controlados por carrossel com intervalo de 2,5 s e animação de 480 ms. Esse avanço pode solicitar novos prints durante uma auditoria mesmo sem rolagem.

Os maiores arquivos são ingredientes naturais (~243 KB), mockup da oferta (~219 KB), garrafada (~175 KB) e prints de WhatsApp de até ~173 KB. Transparências, texto e detalhes impedem cortes agressivos sem comprometer as restrições visuais. Recompressão WebP lossless foi avaliada em todas as imagens e não produziu arquivos menores com pixels idênticos. Metadados XMP desnecessários estavam presentes em cinco arquivos.

Integração externa explícita: carregador assíncrono de `https://track.acesso-premium.online/api/t/tracker.js`, com `tid=f417e562-5f2b-49af-85cf-e9382c8b4d87`. Checkout Cakto nas três URLs originais. Meta Pixel, Google Analytics, GTM, consentimento e webhooks não aparecem como integrações diretas nos arquivos locais; o conteúdo e as dependências internas do rastreador externo não foram executados nem auditados nesta sessão.

Não havia cache, compressão ou CDN configurados nos arquivos disponíveis. Sem URL de produção validada, TTFB real, cabeçalhos do host, protocolo HTTP e distribuição geográfica não foram medidos.

## Alterações implementadas e justificativas

| Alteração | Arquivos | Justificativa e preservação |
|---|---|---|
| Compactação do CSS inline | Três HTMLs | Reduz documento e parsing; mantém seletores, valores, declarações, especificidade, ordem e media queries. Nenhuma regra removida, exceto comentários. |
| Compactação conservadora do HTML | Três HTMLs | Compacta espaços de sintaxe dentro das tags. Preserva valores de atributos e nós de texto, inclusive espaços entre elementos inline. |
| Minificação do JS próprio | Quatro JS e scripts inline das três páginas | Terser sem compressão de expressões, sem eliminação de código e sem renomear símbolos. Mantém escopos, execução e listeners; comparação de AST confirmou equivalência semântica. |
| Compactação do CSS externo | exit-popup.css | Remove comentários e formatação, sem reordenar regras ou modificar a cascata. |
| Remoção de XMP | Cinco WebP abaixo | Preserva os blocos comprimidos de cor e alpha e os pixels decodificados. Mantém URLs, dimensões e transparência. |

Foram usados PostCSS, Terser e Playwright já disponíveis na máquina, apenas como ferramentas de trabalho. Nenhum pacote ou arquivo de dependência entrou no site. O carregador externo foi preservado byte a byte e não foi minificado.

Preloads da logo e da imagem SVG foram experimentados e retirados: não houve benefício consistente suficiente, e o preload da imagem SVG apresentou descoberta duplicada em uma medição. A entrega final conserva os mesmos recursos e a estratégia original de descoberta. Não foram usados `content-visibility`, contenção, novos lazy loaders, defer de tracking, substituição de fontes ou redução de resolução/qualidade de imagens.

## Tamanhos dos arquivos modificados

Bytes decimais; Gzip nível 6 calculado localmente, com a mesma compressão nas duas versões e no servidor de laboratório. Valores Gzip não comprovam configuração do host de produção.

| Arquivo | Original | Otimizado | Gzip original | Gzip otimizado |
|---|---:|---:|---:|---:|
| `assets/images/embedded-38393c6e9bb11c1c.webp` | 14.232 | 13.044 | 14.232 | 13.044 |
| `assets/images/embedded-54495c4b29d03b80.webp` | 34.210 | 32.958 | 34.210 | 32.958 |
| `assets/images/embedded-a30709af5837d5ab.webp` | 12.620 | 11.432 | 12.620 | 11.432 |
| `assets/images/embedded-d1e0a411cf1c750e.webp` | 26.238 | 24.968 | 26.238 | 24.968 |
| `assets/images/embedded-e1a2a4cfb243e5a4.webp` | 36.268 | 35.010 | 36.268 | 35.010 |
| `checkout-return.js` | 1.620 | 1.232 | 724 | 562 |
| `checkout-touch.js` | 1.866 | 1.367 | 760 | 576 |
| `cupom-75.html` | 10.294 | 8.430 | 3.394 | 3.194 |
| `cupom.html` | 11.971 | 9.640 | 3.858 | 3.558 |
| `exit-popup.css` | 1.042 | 906 | 498 | 458 |
| `exit-popup.js` | 8.861 | 6.668 | 2.961 | 2.331 |
| `funnel-exit.js` | 2.558 | 1.794 | 1.040 | 764 |
| `index.html` | 72.433 | 56.232 | 15.732 | 14.199 |

Para WebP, a coluna Gzip mantém o tamanho da imagem: não foi aplicada compressão HTTP adicional às imagens.

| Agregado | Original | Otimizado | Economia |
|---|---:|---:|---:|
| Código local sem compressão | 110.645 B | 86.269 B | 22,03% |
| Imagens | 1.793.888 B | 1.787.732 B | 0,34% |
| Site completo local sem compressão | 1.904.533 B | 1.874.001 B | 1,60% |
| Site local, código Gzip + WebP | 1.822.855 B | 1.813.374 B | 0,52% |
| Todos os recursos próprios únicos do index, código Gzip + WebP | 1.813.839 B | 1.805.296 B | 0,47% |

Agregados excluem README, relatório, evidências, headers HTTP e serviços externos. A última linha contabiliza as 21 imagens, inclusive todos os slides do carrossel, e não representa uma transferência inicial. Os mesmos 25 recursos próprios únicos continuam disponíveis ao index; o rastreador acrescenta um carregamento externo por execução de documento, além de possíveis dependências desconhecidas. O iframe dos cupons continua sem `src` inicial e só carrega a página quando a oferta é aberta.

## Medições de laboratório por conexão

Chromium headless via Playwright, viewport 390×844, DPR 1, emulação de toque, throttling de rede e CPU por CDP. Servidor local em loopback com Gzip para HTML/CSS/JS nas duas versões. HTML `no-cache`; assets `max-age=3600`, exclusivamente no servidor de testes. Primeiro acesso em contexto novo; acesso com cache na mesma aba e contexto, sem intervalo artificial entre visitas. Em conexões extremas, downloads ainda em andamento podem disputar banda com a segunda navegação; esse efeito aparece no TTFB do acesso recorrente.

| Perfil | Download | Latência | CPU | Janela após commit |
|---|---:|---:|---:|---:|
| Extremamente ruim | 100 Kbps | 500 ms | 6× | 18 s |
| Ruim | 400 Kbps | 300 ms | 6× | 10 s |
| Limitado | 1 Mbps | 150 ms | 4× | 6,5 s |
| Normal | 5 Mbps | 80 ms | 2× | 5 s |

Cada célula mostra original → otimizado. Tempos em milissegundos; uma amostra final por condição, sem significância estatística. FCP e LCP foram coletados pelas APIs de Performance do navegador. O LCP apresentado é o último candidato observado na janela, especialmente limitado nas conexões que ainda carregavam recursos. Não equivale a uma medição definitiva da página completa.

| Perfil / cache | TTFB | FCP | LCP observado | CLS | Recursos finalizados¹ | Transferência observada² |
|---|---:|---:|---:|---:|---:|---:|
| 100K / vazio | 509 → 504 | 1724 → 1728 | 1724 → 1728 | 0.000 → 0.000 | 7 → 7 | 82.199 → 77.290 B |
| 100K / disponível | 2820 → 2609 | 4212 → 3824 | 4212 → 3824 | 0.000 → 0.000 | 9 → 9 | 16.332 → 14.799 B |
| 400K / vazio | 306 → 306 | 996 → 976 | 996 → 976 | 0.000 → 0.000 | 10 → 10 | 345.925 → 341.016 B |
| 400K / disponível | 303 → 303 | 636 → 504 | 636 → 504 | 0.000 → 0.000 | 11 → 11 | 16.032 → 14.499 B |
| 1M / vazio | 158 → 153 | 584 → 580 | 584 → 580 | 0.000 → 0.000 | 10 → 9 | 437.827 → 315.748 B |
| 1M / disponível | 159 → 156 | 400 → 344 | 400 → 344 | 0.000 → 0.000 | 10 → 10 | 16.032 → 14.499 B |
| 5M / vazio | 84 → 84 | 344 → 364 | 344 → 364 | 0.000 → 0.000 | 9 → 9 | 319.387 → 315.748 B |
| 5M / disponível | 84 → 84 | 228 → 224 | 228 → 224 | 0.000 → 0.000 | 9 → 9 | 16.032 → 14.499 B |

¹ Entradas ResourceTiming finalizadas + documento principal. Incluem fixture externa e eventual favicon automático; não incluem requisições ainda em andamento. O conjunto varia com o avanço automático do carrossel e a janela de observação. Não usar essas contagens para alegar remoção de dependências. O grafo de recursos próprios permanece igual.

² Soma de `transferSize` do documento e dos recursos finalizados, com headers contabilizados pelo navegador; cache pode produzir zero. Cross-origin sem Timing-Allow-Origin não expõe todos os bytes. Nesta sessão o terceiro foi substituído por resposta de teste vazia, portanto a coluna NÃO mede o custo real dos serviços externos e NÃO constitui total de produção. Não é comparável diretamente ao orçamento crítico, pois inclui lazy images descobertas perto do viewport e slides que avançaram automaticamente.

Há variação entre os tempos: não se afirma aceleração universal nem se extrapola uma amostra para usuários reais. A redução de bytes é comprovada independentemente dos tempos. Nas conexões de 100 Kbps e em parte dos primeiros acessos a 400 Kbps, a página ainda carregava recursos ao fim da janela; não houve espera por todas as imagens. Os detalhes de `readyState`, DOMContentLoaded e Long Tasks estão no JSON.

Não foram executados Lighthouse, medição oficial de TBT, coleta de INP de campo ou estudo estatístico. Long Tasks foram observadas, mas sua soma não foi apresentada como INP ou como TBT oficial. Não há nota Lighthouse inventada.

## Orçamento de performance

Os limites são avaliados com Gzip local para texto e WebP original para imagens. A tipografia não gera transferências.

| Recurso | Otimizado | Meta | Avaliação |
|---|---:|---:|---|
| HTML principal Gzip, incluindo CSS e JS inline | 14.199 B | 15 KB | Dentro |
| Todo o CSS inline do index Gzip, não apenas o crítico | 5.863 B | 15 KB | Dentro; já incluído no HTML |
| JS próprio do index, soma de blocos comprimidos isoladamente | 4.350 B | 20 KB | Dentro; estimativa de atribuição, inline já integra o HTML |
| Logo | 32.958 B | 80 KB | Dentro |
| Comparativo do hero | 43.476 B | 80 KB | Dentro |
| Conjunto próprio do hero³ | 93.998 B | 150 KB | Dentro como orçamento de payload, sem terceiros |
| Index completo, todas as imagens | 1.805.296 B | 500 KB | Acima; preservar imagens e prints teve prioridade |

³ Soma de HTML Gzip, CSS externo Gzip, dois scripts externos Gzip, logo e comparativo. É um orçamento calculado sobre os arquivos, não medição de um waterfall crítico. Não inclui headers, lazy images próximas da dobra, cupons sob demanda ou terceiros. Para atingir a meta total de 150 KB incluindo tracking, é necessário medir o serviço externo em ambiente de teste autorizado. A contribuição inline de CSS/JS não deve ser somada novamente ao HTML.

## Testes de regressão e integrações

- Três páginas × três resoluções (320×640, 390×844 e 1440×900): nove screenshots completas e suas contrapartes originais, com hash e conteúdo binário idênticos. Imagens lazy foram carregadas para a comparação integral.
- Textos próprios dos elementos, destinos dos links, seções e ordem, geometria, cores, família/peso/tamanho de fontes, margens, padding e display comparados programaticamente em ambas as versões: iguais.
- Nas screenshots foram usados movimento reduzido e contador expirado no armazenamento, de forma igual nas duas versões, para eliminar variação temporal. Autoplay e animações não foram removidos do produto; autoplay foi testado separadamente. Não foi feita comparação quadro a quadro de todas as animações.
- 21 imagens com dimensões e pixels RGBA idênticos. Os cinco arquivos menores só perderam XMP; enquadramento, orientação e transparência mantidos.
- JavaScript próprio comparado por AST, normalizando posições de código, representação lexical e sintaxe equivalente de propriedades shorthand. CSS comparado por AST, ignorando apenas formatação e comentários. Sem remoção de lógica ou declarações.
- Carrossel por botões e teclado, avanço automático, link de âncora, saída no desktop com cupom 50% seguido de 75%, centralização do dialog e ausência de terceira oferta: passaram no original e na versão final.
- Voltar em emulação mobile, abertura do cupom, bloqueio de rolagem, fechamento, propagação de UTM ao iframe e revelação por Enter/Espaço: passaram nas duas versões.
- Raspagem com sequência real de eventos de toque via CDP nas duas páginas de cupom, liberação do botão e estado revelado: passaram nas duas versões.
- Toque no checkout principal, retorno para 50%, compra de 50%, retorno para 75% e compra de 75%: passaram com navegações Cakto interceptadas. Nenhum pagamento ou conversão real foi disparado.
- Carregador externo byte a byte igual, URL/tid iguais e chamada inicial única por execução do documento. No roteiro que sai para checkout e retorna, houve três carregamentos do rastreador nas duas versões, por recargas do documento no ambiente de teste; nenhuma duplicação nova identificada.
- Zero erros JavaScript no roteiro final e nas medições finais. O servidor de teste pode responder 404 ao favicon automático, já ausente no original; não foi adicionado favicon para alterar o escopo visual.

Tracking externo foi substituído por fixture vazia antes de executar. Portanto foram validados a preservação do carregador, ordem dos scripts locais, destino e quantidade de carregamentos, UTMs e fluxos; não foram validados ingestão real de eventos, cookies internos do terceiro, atribuição no painel ou processamento de pagamentos. Não há alegação de validação ponta a ponta desses serviços.

## Infraestrutura: configurações necessárias, não aplicadas

A hospedagem não foi identificada no projeto, e a produção não foi modificada. A compressão e o cache utilizados nas medições são do laboratório.

1. Ativar Brotli para HTML/CSS/JS, com Gzip como alternativa e `Vary: Accept-Encoding`. Não recomprimir WebP indiscriminadamente. Brotli depende do host/CDN; não foram criados arquivos `.br` que o host talvez não sirva.
2. Servir HTML com revalidação (`Cache-Control: no-cache`) e ETag/Last-Modified. Não aplicar cache permanente a páginas ou respostas personalizadas.
3. Manter revalidação de imagens e scripts em URLs estáveis, por exemplo `Cache-Control: public, max-age=0, must-revalidate`, com ETag. Prazos curtos podem ser adotados após definir o processo de atualização. Não usar `immutable` em imagens com nomes estáveis que ainda podem mudar.
4. Os scripts já usam parâmetros `v`. Foram preservados para cumprir a restrição de URLs. Ao publicar, invalidar/revalidar as respostas antigas no host/CDN para garantir que a versão otimizada seja entregue; nenhuma invalidação foi executada nesta tarefa.
5. Habilitar HTTP/2 ou HTTP/3 e CDN na camada de hospedagem, após conhecer a infraestrutura e obter autorização para mudanças em produção. Medir TTFB pelo domínio real; loopback não comprova TTFB ≤200 ms.
6. Não armazenar cache compartilhado de respostas de tracking/pagamento nem remover parâmetros de campanha para aumentar taxa de cache.

## Limitações e riscos remanescentes

O peso das imagens domina a transferência. Para preservar os pixels e os prints com texto, não foram reduzidos resolução, qualidade ou transparência. As metas de 500 KB para a página inteira e de carregamento completo em redes extremas permanecem fora do alcance com este conjunto visual. O carrossel continua trabalhando e avançando quando está fora da tela porque alterar isso modificaria o comportamento original.

Os scripts próprios de interação continuam com o mesmo momento de carregamento e as animações com os mesmos tempos. Reduzir trabalho em background, modificar listeners ou adiar inicialização poderia mudar o comportamento observável ou a captura de eventos; não foi feito sem prova de equivalência. Não há análise de heap de longa duração para garantir ausência de vazamentos.

Não foram testados aparelhos Android físicos, WebViews reais do Facebook/Instagram, Safari, Firefox, perda de pacotes ou interrupções reais de rede. Os testes mobile usam Chromium desktop emulado. Não há dados de usuários reais, nem RUM/CrUX. As capturas estabilizadas não substituem a observação de cada frame de carregamento, mas as métricas de layout observaram CLS na janela de teste.

Alterações foram aplicadas apenas nos arquivos locais. Publicação, configuração de host, cache de produção, revisão do rastreador e validação real de atribuição/pagamentos permanecem fora da execução desta sessão.

## Revisão posterior — sequência dos popups

A sequência da página inicial é **50% → 75% → encerrado**, durante a sessão da aba. `exit-popup.js` registra a maior oferta exibida em `sessionStorage`, com estado do histórico como alternativa quando o armazenamento está bloqueado. Fechar a aba e entrar novamente começa uma nova sequência em 50%. Recarregar a página ou retornar do checkout na mesma aba preserva o progresso. A marca persistente em `localStorage` usada na primeira revisão foi removida e é limpa automaticamente para visitantes que já a tenham.

Receber 75% encerra as ofertas nessa aba. Receber 50% e retornar do checkout principal avança para 75%. O fluxo de compras e retornos de checkout continua funcionando, sem reiniciar ou repetir as ofertas. Após o encerramento, não é criada nova barreira no botão Voltar. URLs de checkout, UTMs, rastreador, aparência e raspagem foram preservados.

Sete cenários passaram no Chromium local: sequência, reload, fechamento da aba e nova visita; remoção da marca persistente antiga; retorno dos checkouts; armazenamento bloqueado; e Voltar mobile. Nenhum erro JavaScript. Serviços externos interceptados, sem pagamentos ou eventos reais. Evidências: [popup-sequence-evidence.json](popup-sequence-evidence.json).

O JavaScript permanece minificado. As medições de performance anteriores não foram repetidas para esta mudança funcional. Backups: `/tmp/exit-popup-before-sequence.js` (antes da revisão da sequência) e `/tmp/exit-popup-before-session-reset.js` (antes do ajuste para sessão da aba).
