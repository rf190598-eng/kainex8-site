# Estilo do site da Kainex8

## Direção
- Tipo de negócio: tecnologia/software. Por isso o site pode usar 3D de verdade (WebGL).
- Ideia central: **Nexus**, a conexão do nome Kainex8. No topo, um núcleo de cristal azul com os 9 apps orbitando como luzes, ligados por fios de luz.
- Clima: escuro, sofisticado, silencioso. Um momento marcante por dobra, o resto quieto.

## Cores
| Uso | Cor |
|---|---|
| Fundo | `#05070D` (obsidiana) e `#080C18` |
| Painéis | `#0C1222` com borda `rgba(150,172,255,.12)` |
| Texto | `#EEF2FF`; texto secundário `#9AA6C3` |
| Marca | Royal `#1D4ED8`, elétrico `#4C7BFF`, gelo `#BFD0FF` |
| Apps | cada app usa a própria cor (`apps[].c` no `site.js`) |

O site é escuro nos dois temas do aparelho (`color-scheme: dark`).

## Fontes
- Títulos: **Sora 800**, letras juntas (-0.025em a -0.035em), entrelinha ~1.
- Texto: **Inter** 400 a 600.
- As duas ficam em `public/fonts` (a CSP não deixa usar Google Fonts).

## Efeitos (arquivo `public/assets/fx.js`)
- **Nexus 3D** (three.js r170 em `public/vendor`): roda só em telas com 768px ou mais, com WebGL e sem "reduzir movimento". No celular e sem WebGL aparece o desenho estático em SVG. A cena pausa quando sai da tela ou quando a aba fica escondida.
- Títulos com a classe `reveal-words` sobem palavra por palavra quando entram na tela.
- `.tilt` inclina e acende sob o mouse (só com mouse de verdade). `data-magnet` deixa o botão "magnético".
- Na seção "Por dentro dos apps", os celulares se levantam conforme a rolagem.
- O anel 3D de apps gira sozinho devagar, dá para arrastar, usar as setas ou o teclado.
- O caminho do processo se desenha na rolagem. O nome KAINEX8 do rodapé se enche de cor.
- Com "reduzir movimento" ligado, tudo aparece no estado final, sem deslocamento.

## Regras aprendidas
- Nada de recurso externo: bibliotecas vão para `public/vendor` (baixadas com `npm pack`).
- As telas dos celulares do início ficam prontas no HTML, para não depender do JavaScript (lição do iPhone, nov/2026).
- Etiquetas e luzes do Nexus somem quando passam por cima do título.
- Sempre testar em 1440, 1024, 768 e 390px antes de publicar, com e sem "reduzir movimento".
- Ao mudar CSS ou JS, trocar o `?v=` nos links do `index.html`, `404.html` e `privacidade.html`, porque o navegador guarda esses arquivos por 7 dias.
- Cada app mostra a sua fase com um selo (`st` no `site.js`): **Em uso** (verde), **Beta** (azul) ou **Em desenvolvimento** (cinza). O site nunca diz que um app está nas lojas antes de estar (dez/2026).
- "Por dentro dos apps": tocar em Rito, Raio ou Mana destaca o celular daquele app e apaga os outros; tocar de novo volta ao modo de rolagem (dez/2026).
- Seção "Caso real · Raio × Lav.me" logo depois: só números verdadeiros (60+ franquias, raio de 1 km, fontes públicas). Número que não dá para provar não entra (dez/2026).
- **Manifesto em pontos** (`initManifesto` no `fx.js`): Kainos, Kairós, Nexus e K8 escritos com 16 mil pontos em 3D (7 mil no celular), que se desfazem e se refazem conforme a rolagem; o mouse empurra os pontos. Sem WebGL ou com "reduzir movimento", a seção vira uma lista simples com as três palavras. Pausa fora da tela (dez/2026).
- **Entrada**: na primeira visita da sessão, pontos voam de fora da tela, formam "K8" e se abrem para o topo (2,1 s; qualquer toque, rolagem ou tecla pula). Só no início, nunca com "reduzir movimento" (dez/2026).
- **Troca de página**: ao abrir um app, uma onda de pontos na cor dele sai do ponto do clique (0,75 s) (dez/2026).
- **Caso Lav.me**: fundo com mapa de pontos, raio de 1 km tracejado e varredura que acende os pontos; vermelho = concorrente, laranja = gerador de fluxo (ilustrativo). Parado com "reduzir movimento" (dez/2026).
