# Identidade visual — Noah's Phonics Ark

> Como a marca aparece em tudo que o MazyOS gera.
> As skills de conteúdo, carrossel, peça estática e landing **leem esse arquivo antes de criar qualquer visual**.

**Status atual:** manual de marca formal ainda não existe — está em desenvolvimento. As diretrizes abaixo refletem o que está definido. Paleta hex provisória e fontes propostas foram fechadas em maio/2025 para a primeira landing page (`landing/`) e seguem **abertas a revisão** quando os materiais Canva forem a referência operacional definitiva.

---

## Direção estética central

**Premium, acolhedor, literário, centrado na criança.**

A marca é um **programa de literacia premium baseado em histórias** — não tutoria avulsa de fonética. A identidade visual precisa transmitir:

- **Confiança** (autoridade educacional britânica)
- **Acolhimento** (criança no centro)
- **Peso editorial** (publicação infantil de qualidade)
- **Narrativa** (universo de personagens e histórias)

### Referências de mercado

**Usborne** e **Scholastic** — capas e livros infantis com peso editorial, paleta sóbria, ilustração com técnica, tipografia bem tratada, sensação de coleção e progressão.

### O oposto do que queremos

ESL colorido genérico, "curso de inglês infantil divertido", Comic Sans, balões coloridos saturados, gradientes arco-íris, ilustração estilo clipart, estética de "aula particular online".

### Filtro de uma frase

Toda peça (carrossel, Reel cover, peça estática, landing, slide) precisa passar no filtro:

> *"Isso poderia estar na contracapa de um livro Usborne, ou parece curso de inglês infantil colorido?"*

Se a resposta for "parece curso de inglês", **refazer**.

### Engajamento emocional

Real **para as crianças** — não apenas funcional para os pais. Mesmo materiais voltados para tomada de decisão dos pais (landing, carrossel) devem transparecer um mundo que a criança ia querer entrar.

---

## Sistema narrativo (mudança estratégica recente)

A partir de maio/2025, o programa passou a operar como universo narrativo. Isso afeta a identidade visual:

- **Personagens recorrentes** com visuais ricos acompanham a progressão do aluno — devem aparecer em peças, slides e materiais
- **Estrutura narrativa** é fio condutor — peças podem fazer referência a história, capítulo, fase do programa
- **Materiais de aula no Canva** com **paleta de cores fixa, fontes consistentes e regras de layout** — qualquer peça externa (Insta, ads, landing) deve **conversar visualmente com esses materiais** pra reforçar a sensação de marca educacional real (não fichas avulsas)
- **Aprendizado em espiral** — a sensação visual de "coleção que se acumula" (níveis, módulos progressivos) reforça o diferencial do produto

---

## Cores

**Paleta fechada para a landing page (provisória — alinhar com materiais Canva quando disponível):**

| Token | Hex | Uso |
|---|---|---|
| `ink` (Navy editorial) | `#1B2A4E` | Texto principal, headlines, logo, CTAs primários |
| `ink-soft` | `#2F3E63` | Subtítulos, navegação, texto secundário |
| `ink-deep` | `#0E1A38` | Estado hover do CTA primário |
| `sage` | `#9DB39D` | Acentos, ícones sutis, separadores, ilustração de apoio |
| `sage-deep` | `#6E8A6E` | Hover de acentos, micro-detalhes |
| `sage-soft` | `#C4D2C4` | Glow / blur de fundo, gradientes editoriais |
| `paper` | `#FBF8F1` | Fundo principal (papel de livro, **NÃO branco puro**) |
| `paper-2` | `#F1ECDF` | Cards, seções alternadas |
| `paper-3` | `#E8E1CF` | Caixas de placeholder, áreas com peso editorial |
| `terracotta` | `#C97A3F` | **Acento ativo** (a partir de 2026-05) — usado em eyebrows, números, sublinhados, micro-acentos. Ainda escasso, nunca CTA primário. |
| `terracotta-deep` | `#A85F2A` | Hover do terracotta, eyebrows escuros, números de cards |
| `terracotta-soft` | `#E2A878` | Acento em fundo escuro (sobre `ink-night`), highlights de cabeçalho na landing |
| `terracotta-glow` | `#F2C8A1` | Glow / shadow `terracotta-glow` em estados de hover |
| `ink-night` | `#08122A` | Fundo das **seções editoriais escuras** (TrustBand, FinalCTA). Mais profundo que `ink-deep` — cria contraste de "página versus capa". |

**Significados conforme briefing:**
- **Navy (ink)** — confiança, educação, peso editorial. Azul de capa de livro Usborne — não azul saturado de tecnologia.
- **Ink-night** — escuro editorial. Usado em faixas escuras para dar contraste e ritmo (efeito "capa de livro sobre página clara"). NÃO substitui ink como cor de texto.
- **Sage** — crescimento, otimismo. Apoio, nunca protagonista.
- **Terracotta** — calor, vida, leitura literária. Ativado em maio/2026 como **terceira voz** da paleta (a landing antes parecia "muito azul/bege/branco"). Acento em eyebrows, sublinhados de palavra-chave em headlines, números de cards e seam lines em seções escuras. **Nunca** vira fundo de bloco grande nem cor de CTA primário — continua sendo respiro, não protagonista.
- **Paper** — sensação de livro físico. O branco puro `#FFFFFF` está proibido.

### Cor proibida

Combinações saturadas estilo "kids ESL" (rosa neon + amarelo neon + roxo). Nada de gradientes arco-íris. Nada de neon.

---

## Tipografia

**Fontes fechadas para a landing page (Google Fonts, gratuitas, peso editorial):**

- **Títulos e destaques:** **Fraunces** — serif moderno com contraste óptico e peso de livro infantil premium. Pesos usados: 400 (regular), 500 (medium), 600 (semibold). Italic disponível para citações.
- **Corpo, subtítulos, botões, eyebrows:** **Inter** — sans-serif workhorse, ótima legibilidade em mobile. Pesos: 400, 500, 600, 700.
- **Peso do título:** 400–600 (nunca 700+). A leveza serif faz o trabalho — peso pesado contraria o filtro editorial.

**Hierarquia tipográfica:**
- Display XL (Hero H1): `clamp(2.5rem, 6vw + 1rem, 5rem)` · line-height 1.05 · tracking -0.02em
- Display LG (seções H2): `clamp(2rem, 4vw + 1rem, 3.5rem)` · line-height 1.1
- Display MD (subseções): `clamp(1.625rem, 2.5vw + 1rem, 2.5rem)`
- Body: 1rem–1.125rem · line-height 1.5–1.7
- Eyebrow: 0.75rem · uppercase · tracking 0.18em · weight 600

**Evitar** fontes infantis (Comic Sans), manuscritas casuais, fontes de tecnologia. Se materiais Canva fecharem em outra família, importar de lá e atualizar este arquivo.

---

## Estilo geral

- Composições com **espaço de respiro** — não amontoar
- Tratamento editorial, **não publicitário**
- Imagens de criança lendo: luz natural, enquadramento limpo. **Evitar** banco de imagens com sorriso forçado, headset estilo "aula online", composição genérica de stock
- **Arca de Noé** como símbolo guia — pode aparecer como suporte sutil. **Não infantilizar** (sem ilustração caricata de arquinha colorida)
- **Personagens do programa** podem aparecer com visuais ricos quando a peça falar sobre o conteúdo das aulas
- Sensação de **coleção progressiva** (módulos, níveis, jornada) em peças que falam do programa de 12 semanas

---

## Elementos-chave

- **Bordas:** 1px sólidas em `ink/10` (navy 10% opacity). Discretas, nunca dominantes.
- **Border-radius dos cards:** `8px` (token `rounded-card`). Pequeno-médio — nada de pílula extrema.
- **Border-radius dos botões:** `4px` (token `rounded-button`). Sóbrio, editorial.
- **Botões CTA:**
  - Primário: fundo `ink` (#1B2A4E), texto `paper` (#FBF8F1). Hover: `ink-deep` (#0E1A38) + lift de -2px.
  - Outline: borda `ink/15`, fundo `paper`. Hover: borda `ink/40`.
  - Tamanho mínimo touch target: 44×44px (a11y).
- **Sombras:** apenas editoriais — `0 1px 0 rgba(27,42,78,0.06)` (shadow-editorial) ou `0 8px 24px -12px rgba(27,42,78,0.18)` (shadow-editorial-lifted no hover). Nunca sombras 3D ou grandes.
- **Iconografia:** Lucide React, stroke-width 1.5–1.75, linha fina. Nada cartunesco.
- **Texturas:** grão sutil de papel via SVG noise (4–6% opacity) em fundos `.paper-texture`.
- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (token `ease-editorial`) — saída suave, sensação de página de livro virando.

### Animações de título (decidido em 2026-05)

- **Headlines de seção (h1/h2)** usam `SplitTextReveal` em `mode="char"` com `staggerChar` entre 0.012 e 0.018. Sensação editorial, não "tech-animação".
- **Palavra-chave dentro da headline** pode receber `highlight` + `underline-warm` (terracotta semi-transparente) ou `italic text-terracotta-deep`. Sublinhado entra com o texto, sem animação separada — evita poluição.
- **CTAs primários** ficam dentro do componente `<Magnetic strength={0.18}>` — pull sutil no cursor, honra `prefers-reduced-motion`.
- **Cards de pain/method** usam `<TiltCard>` com `intensity ≤ 5°` — tilt 3D discreto + glare radial terracotta no hover. Nunca exagerar — saída editorial, não 3D dramático.
- **Seções escuras** (TrustBand, FinalCTA) entram com marquee lento de credenciais em `font-serif italic` separadas por `✦` em terracotta.

### Componentes-base (referência)

- `motion/SplitTextReveal` — title reveal char/word, com `highlight`
- `motion/Magnetic` — wrapper magnético do CTA
- `motion/TiltCard` — tilt 3D + glare
- `ui/Eyebrow` — tones `warm` (default · terracotta), `sage`, `paper` (terracotta-soft sobre fundo escuro)

---

## O que NUNCA fazer

- Visual de "curso de inglês kids" — colorido saturado, balões, emojis grandes em peças
- Comic Sans ou qualquer fonte manuscrita casual
- Gradientes arco-íris ou cores neon
- Ilustração estilo clipart ou stock infantil genérico
- Estética "diversão garantida" — o método é **sério**, mesmo sendo pra criança
- Stock photo de criança sorrindo com headset estilo "aula online"
- Estética de "aula particular avulsa" — Noah's Phonics Ark é programa estruturado, não tutoria solta
- Emoji decorativo grande em peça visual — emoji só em copy de legenda, e sempre funcional

---

## Logo

- **Status:** logo da Arca de Noé existe — navy + sage com texto "Noah's Phonics Ark" e ilustração de livro/sol abaixo
- **Arquivo no MazyOS:** `identidade/logo.jpeg` (versão completa) + `landing/public/logo-mark.svg` (versão vetorial só do símbolo, navy + sage, sem texto)
- **Versão pra fundo escuro:** pendente — usar versão atual com fundo claro por enquanto; aplicar em fundos navy via container `paper` com border (ver Hero da landing)
- **Onde usar:** header da landing (60–80px altura), slide final do carrossel (CTA), peças com CTA pra aula experimental, materiais Canva
- **Tamanho sugerido:** altura entre 40–80px em headers; 56–96px em footers; 200–400px em hero compositions
- **Símbolo isolado:** `logo-mark.svg` serve como elemento decorativo de fundo (opacity 6%) em seções que referenciam o universo narrativo

---

## Sentimentos a transmitir

### Para os pais
**Confiança, alívio, segurança, parceria.** Pais que sentem que finalmente encontraram quem entende o problema real do filho (fala mas trava na leitura) e tem método sério pra resolver.

### Para as crianças
**Confiança, segurança, orgulho, prazer, curiosidade.** Mundo no qual a criança quer entrar — não "mais uma aula obrigatória".

---

## Observações adicionais

- Quando uma skill for gerar peça visual sem identidade fechada, ela deve **declarar** a escolha provisória ("usando azul base #XXXXXX como aproximação até paleta exata ser definida") em vez de inventar silenciosamente.
- **Cada decisão visual tomada (cor exata, fonte, regra) deve ser registrada aqui imediatamente** pra próxima peça herdar. Esse arquivo é a fonte da verdade visual.
- Quando os materiais Canva tiverem paleta e fontes finalizadas, **importar essas decisões pra cá** — Canva é a operação, esse arquivo é a constituição.
- Tópico aberto: criar fichas dos **personagens recorrentes** (visual, nome, papel no universo) e referenciá-las aqui ou em arquivo dedicado em `identidade/personagens.md` quando começarem a aparecer em peças externas.
