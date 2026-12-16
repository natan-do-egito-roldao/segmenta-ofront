# Identidade Visual & Design System — Essência Digital (Para Aplicação em SaaS)

> **Instrução para a IDE / Agente de Destino:**
> Use este documento como **fonte única de verdade (Single Source of Truth)** para estilizar e construir toda a interface do SaaS da **Essência Digital**. Mantenha fidelidade absoluta à paleta de cores, tipografia, superfícies, raios de borda, micro-interações e hierarquia visual descritos abaixo, adaptando apenas a densidade espacial para telas operacionais de SaaS (dashboards, sidebars, tabelas, CRM/Kanban e inbox de WhatsApp).

---

## 1. Conceito & Direção de Arte

- **Marca:** `ESSÊNCIA DIGITAL` (`essenciadigital.chat`)
- **Conceito Estético:** **Obsidian & Burnished Gold** (Obsidiana Profunda & Ouro Champanhe Polido)
- **Personalidade Visual:** Editorial B2B premium, tecnológico, preciso e confiável — alto contraste sem agressividade (branco marfim quente sobre azul-obsidiana profundo, nunca `#000000` puro nem `#FFFFFF` puro em grandes blocos).
- **Modo de Cor:** Dark Mode nativo (`color-scheme: dark`).
- **Regra de Ouro no SaaS:**
  - Use **Obsidian (`#040611`, `#090D1F`, `#0F152E`)** para 85% da interface.
  - Use **Ouro Champanhe (`#E7CFA0` / `#C8A86B`)** de forma cirúrgica (10%): CTAs primários, item ativo na sidebar, bordas de foco/hover, números de KPI em destaque e indicadores de seleção.
  - Use **Esmeralda (`#34D399`)** exclusivamente para status em tempo real (`Online 24h`, conexão WhatsApp oficial ativa, variações positivas e confirmações).

---

## 2. Logotipo & Marca (Brand Lockup)

- **Arquivo de ícone original na LP:** `public/favicon.png` *(copie este arquivo para a pasta `public/` do seu SaaS)*
- **Descrição do símbolo:** Ícone geométrico orgânico e simétrico em dourado metálico (arcos ascendentes concêntricos sobre base dividida, remetendo a ondas de sinal/essência).
- **Container do ícone (`.brand-mark`):**
  - Dimensões: `34px × 34px` | Padding: `5px` | Border-radius: `10px`
  - Fundo: `linear-gradient(145deg, rgba(200, 168, 107, 0.16), rgba(200, 168, 107, 0.04))`
  - Borda: `1px solid rgba(200, 168, 107, 0.24)`
  - Filtro na imagem: `filter: brightness(1.18) saturate(1.08)`
- **Wordmark (`.brand-name`):**
  - Fonte: `Syne`, `0.98rem`, `letter-spacing: 0.06em`, `line-height: 1`, caixa alta
  - **`ESSÊNCIA`** → cor `#E7CFA0`, `font-weight: 700`
  - **`DIGITAL`** → cor `#F5F3EE`, `font-weight: 600`

---

## 3. Paleta de Cores

### 3.1 Fundos & Superfícies (Obsidian Scale)

| Token | Valor | Uso Principal no SaaS |
|---|---|---|
| `--bg-canvas` | `#040611` | Fundo raiz da aplicação (`body`, área principal atrás dos cards) |
| `--bg-surface` | `#090D1F` | Sidebar, topbar, drawers, dropdowns, cabeçalhos fixos |
| `--bg-surface-2` | `#0F152E` | Cards elevados, hover em linhas de tabela, popovers |
| `--bg-elevated` | `rgba(15, 21, 46, 0.72)` | Superfícies translúcidas com `backdrop-filter: blur()` |
| *Container embutido / Input* | `rgba(4, 6, 17, 0.65)` a `0.75` | Campos de formulário, blocos internos de gráficos, caixas de código/log |
| *Backdrop de Modal/Drawer* | `rgba(2, 4, 12, 0.82)` | Overlay escuro com `backdrop-filter: blur(10px)` |

### 3.2 Acento Primário (Burnished Gold)

| Token | Valor | Uso Principal |
|---|---|---|
| `--gold-bright` | `#E7CFA0` | Textos de destaque, valores de KPI principais, ícones ativos, foco (`:focus-visible`), links inline |
| `--gold` | `#C8A86B` | Cor base da marca, borda lateral de KPI (`3px`), setas, pontos indicadores, hover preenchido |
| `--gold-deep` | `#96753B` | Início de gradientes dourados (barras de progresso, strokes de gráficos) |
| *Gold Button End* | `#B4904F` | Fim do gradiente do botão primário |
| `--gold-soft` | `rgba(200, 168, 107, 0.12)` | Fundo de badges ativos, caixas de ícone, item selecionado na sidebar/filtros |
| `--gold-border` | `rgba(200, 168, 107, 0.24)` | Borda de painéis em destaque, modais, hover em cards padrão |
| `--gold-border-hi` | `rgba(231, 207, 160, 0.48)` | Borda hover/ativa de alta ênfase |

### 3.3 Tipografia / Tintas (Ink Scale)

| Token | Valor | Uso Principal |
|---|---|---|
| `--ink-primary` | `#F5F3EE` | Títulos, texto principal, valores numéricos, itens ativos |
| `--ink-secondary` | `#B6BCD0` | Parágrafos, descrições, links inativos, corpo de mensagens |
| `--ink-muted` | `#828AA6` | Metadados, timestamps, kickers, placeholders, legendas de gráficos |
| `--ink-faint` | `rgba(245, 243, 238, 0.08)` | Divisores muito sutis, fundos de hover neutros |
| *Ink on Gold* | `#060814` | Texto/ícone sobre botões ou badges preenchidos com dourado |

### 3.4 Bordas & Divisores

| Token | Valor | Uso Principal |
|---|---|---|
| `--border-subtle` | `rgba(245, 243, 238, 0.08)` | Bordas padrão de cards, divisores de tabela, separadores internos |
| `--border-medium` | `rgba(245, 243, 238, 0.14)` | Bordas de inputs, selects, botões secundários, cards interativos |

### 3.5 Cores Semânticas & Status

| Status | Cor Principal | Fundo Suave (`soft`) | Borda | Origem |
|---|---|---|---|---|
| **Sucesso / Online / Ativo** | `#34D399` (`--emerald`) | `rgba(52, 211, 153, 0.12)` | `rgba(52, 211, 153, 0.25)` | **LP Original** |
| **Aviso / Pendente** | `#FBBF24` | `rgba(251, 191, 36, 0.12)` | `rgba(251, 191, 36, 0.25)` | *Extensão SaaS* |
| **Erro / Destrutivo / Offline** | `#F87171` | `rgba(248, 113, 113, 0.12)` | `rgba(248, 113, 113, 0.25)` | *Extensão SaaS* |
| **Info / Secundário** | `#60A5FA` | `rgba(96, 165, 250, 0.12)` | `rgba(96, 165, 250, 0.25)` | *Extensão SaaS* |

### 3.6 Gradientes Oficiais

- **Botão Primário:** `linear-gradient(135deg, #E7CFA0 0%, #C8A86B 55%, #B4904F 100%)`
- **Texto com Gradiente Dourado (`.text-gold-gradient`):** `linear-gradient(110deg, #F5F3EE 10%, #E7CFA0 58%, #C8A86B 100%)`
- **Superfície de Card Padrão (`.card-surface`):** `linear-gradient(180deg, rgba(15, 21, 46, 0.72) 0%, rgba(8, 11, 26, 0.88) 100%)`
- **Painel Destaque / Dashboard Hero (`.telemetry-panel`):** `linear-gradient(165deg, rgba(16, 22, 48, 0.88) 0%, rgba(7, 10, 24, 0.94) 100%)`
- **Dialog de Modal (`.modal-dialog`):** `linear-gradient(165deg, #101630 0%, #070A19 100%)`
- **Card Destaque Dourado (`.section-cta-bar` / `.legal-card.highlight`):** `linear-gradient(90deg, rgba(200, 168, 107, 0.10) 0%, rgba(15, 21, 46, 0.72) 100%)`
- **Barra de Progresso / Fill:** `linear-gradient(90deg, #96753B, #E7CFA0)`
- **Glow Ambiente (Hero / Login / Empty State):**
  ```css
  background:
    radial-gradient(ellipse 52% 48% at 62% 28%, rgba(200, 168, 107, 0.14) 0%, transparent 72%),
    radial-gradient(ellipse 40% 42% at 24% 18%, rgba(74, 106, 200, 0.10) 0%, transparent 70%);
  filter: blur(18px);
  ```

---

## 4. Tipografia

### 4.1 Importação (Google Fonts)

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap"
  rel="stylesheet"
/>
```

### 4.2 Papéis das 4 Famílias

| Token | Família | Pesos | Uso na LP e no SaaS |
|---|---|---|---|
| `--font-display` | `'Syne', system-ui, sans-serif` | `600`, `700`, `800` | Títulos de páginas, cabeçalhos de cards, valores numéricos de KPI, nome da marca, títulos de modais. `letter-spacing: -0.02em` a `-0.03em`. |
| `--font-serif` | `'Instrument Serif', Georgia, serif` | `400` *(itálico)* | Classe `.editorial-italic` (`color: #E7CFA0`, `font-size: 1.12em`). Usar com moderação para 1–2 palavras de destaque em telas de login, onboarding, títulos de boas-vindas e empty states. **Não usar em tabelas ou menus.** |
| `--font-sans` | `'Plus Jakarta Sans', system-ui, -apple-system, sans-serif` | `400`, `500`, `600`, `700` | Toda a interface operacional do SaaS: textos corridos, itens de menu, botões, inputs, células de tabela, mensagens de chat. |
| `--font-mono` | `'DM Mono', ui-monospace, monospace` | `400`, `500` | Eyebrows/kickers, labels de formulários, tags/badges, status, timestamps, números de protocolo/CNPJ/IDs, eixos de gráficos. Geralmente `0.68rem–0.76rem`, `uppercase`, `letter-spacing: 0.10em–0.16em`. |

### 4.3 Escala Tipográfica Recomendada para o SaaS

- **Page Title (H1 SaaS):** `Syne`, `1.75rem–2.25rem` (`28px–36px`), weight `700`, `line-height: 1.1`, `letter-spacing: -0.025em`
- **Section / Card Title (H2/H3):** `Syne`, `1.05rem–1.35rem` (`17px–22px`), weight `700`, `line-height: 1.2`
- **KPI Big Value:** `Syne`, `1.7rem–2.5rem`, weight `700–800`, `font-variant-numeric: tabular-nums`
- **Body UI (SaaS):** `Plus Jakarta Sans`, `0.875rem–0.9375rem` (`14px–15px`), weight `400–500`, `line-height: 1.55–1.65`
- **Form Label / KPI Label / Table Header:** `DM Mono`, `0.70rem–0.74rem` (`11px–12px`), weight `500`, `uppercase`, `letter-spacing: 0.10em–0.14em`, cor `#828AA6` ou `#B6BCD0`
- **Eyebrow (`.eyebrow`):** `DM Mono`, `0.74rem`, `uppercase`, `letter-spacing: 0.16em`, cor `#E7CFA0`, precedido por linha horizontal de `24px × 1px` (`linear-gradient(90deg, #C8A86B, transparent)`).
- **Números em Dashboards/Tabelas:** Sempre aplicar `font-variant-numeric: tabular-nums` (`.tabular`) para alinhamento perfeito.

---

## 5. Texturas de Fundo, Elevação, Raios & Motion

### 5.1 Atmosfera de Fundo (Opcional em Telas de Auth/Dashboard)
- **Grid técnico sutil (`72px × 72px`):**
  ```css
  background-image:
    linear-gradient(to right, rgba(245, 243, 238, 0.025) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(245, 243, 238, 0.025) 1px, transparent 1px);
  background-size: 72px 72px;
  mask-image: radial-gradient(ellipse 85% 70% at 50% 0%, #000 35%, transparent 100%);
  ```
- **Granulação editorial (Noise SVG):** `opacity: 0.026`, `pointer-events: none`, usando `feTurbulence` (`baseFrequency='0.85'`, `numOctaves='3'`).

### 5.2 Border Radius

| Token | Valor | Onde Aplicar |
|---|---|---|
| `--radius-sm` | `10px` | Inputs, selects, botões compactos/segmentados, `.brand-mark` |
| `--radius-md` | `16px` | KPI boxes, sub-cards, gráficos embutidos, accordions, cards de canal |
| `--radius-lg` | `24px` | Cards principais, drawers, containers de tabela |
| `--radius-xl` | `32px` | Modais, painéis hero, containers de login/onboarding |
| `--radius-pill` | `9999px` | Botões CTA, badges/pills de status, barras de progresso, tabs em pílula |

*(Nota de adaptação SaaS: em telas muito densas como tabelas e menus laterais, use `--radius-sm` (`10px`) e `12px` para itens de lista, mantendo `--radius-md`/`--radius-lg` nos containers externos.)*

### 5.3 Sombras & Glassmorphism

- **Botão Primário:** `0 10px 30px -8px rgba(200, 168, 107, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.45)`
  - *Hover:* `0 18px 40px -8px rgba(200, 168, 107, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.65)`
- **Navbar / Header flutuante:** `0 14px 40px -16px rgba(0, 0, 0, 0.65)` + `backdrop-filter: blur(18px)`
- **Painel Principal / Dashboard Card Destaque:** `0 32px 72px -20px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(231, 207, 160, 0.22)`
- **Modal Dialog:** `0 36px 90px rgba(0, 0, 0, 0.85)`

### 5.4 Motion, Micro-interações & Acessibilidade

- **Curvas de transição:**
  - `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)` (hover de botões, abertura de modais, drawers, accordions, transições de cards)
  - `--ease-smooth: cubic-bezier(0.25, 0.46, 0.45, 0.94)`
- **Cursor Spotlight em Cards Destaque:** gradiente radial `420px` acompanhando o mouse (`--mx`, `--my`) com `rgba(200, 168, 107, 0.10)`.
- **Indicador Live Pulse (`.pulse-dot`):** bolinha `8px` `#34D399` com keyframe `livePulse` (`2.4s infinite`, expansão de `box-shadow` até `9px` transparente).
- **Seleção de Texto (`::selection`):** fundo `rgba(200, 168, 107, 0.32)`, cor `#F5F3EE`.
- **Foco Acessível (`:focus-visible`):** `outline: 2px solid #E7CFA0; outline-offset: 3px; border-radius: 6px;`.
- **Reduced Motion:** Respeitar `@media (prefers-reduced-motion: reduce)` desligando animações e `transform` de hover.

---

## 6. Especificação dos Componentes UI

### 6.1 Botões
- **Primário (`.btn-primary`):** Formato pill (`9999px`) ou `10px` em toolbars compactas; gradiente dourado `135deg`, texto `#060814`, `font-weight: 700`, eleva `-2px` no hover.
- **Secundário (`.btn-secondary`):** Fundo `rgba(245, 243, 238, 0.04)`, borda `1px solid rgba(245, 243, 238, 0.14)`, texto `#F5F3EE`, `backdrop-filter: blur(12px)`. Hover: fundo `0.08`, borda `--gold-border-hi`.
- **Ghost Gold (`.btn-ghost-gold`):** Fundo `rgba(200, 168, 107, 0.10)`, borda `--gold-border`, texto `#E7CFA0`. Hover: preenche sólido com `#C8A86B` e texto `#060814`.

### 6.2 Cards & KPIs
- **Card Padrão:** Fundo `linear-gradient(180deg, rgba(15, 21, 46, 0.72), rgba(8, 11, 26, 0.88))`, borda `1px solid var(--border-subtle)`, hover muda borda para `--gold-border`.
- **KPI Box:** Padding `20px`, radius `16px`, fundo `rgba(245, 243, 238, 0.03)`, borda `1px solid var(--border-subtle)` + **borda esquerda de destaque `3px solid #C8A86B`**. Label em `DM Mono` `0.7rem` uppercase (`#828AA6`), valor em `Syne` `1.7rem` bold (`#F5F3EE` ou `#E7CFA0` quando destaque), subtítulo em `0.78rem` (`#B6BCD0`).

### 6.3 Formulários & Controles
- **Label:** `DM Mono`, `0.72rem`, `uppercase`, `letter-spacing: 0.1em`, `#B6BCD0`, `margin-bottom: 7px`.
- **Input / Select / Textarea:** `padding: 13px 15px`, `border-radius: 10px`, `border: 1px solid rgba(245, 243, 238, 0.14)`, `background: rgba(4, 6, 17, 0.75)`, `color: #F5F3EE`. Foco: `border-color: #E7CFA0` (sem outline padrão desalinhado).
- **Toggle / Segmented / Filter Chips (`.signal-tag` / `.niche-btn`):**
  - Inativo: fundo `rgba(245, 243, 238, 0.03–0.04)`, borda `--border-subtle`, texto `#B6BCD0`.
  - Ativo: fundo `--gold-soft` (`rgba(200, 168, 107, 0.12)`), borda `--gold-border` ou `#E7CFA0`, texto `#E7CFA0`.
- **Slider / Range:** Track `8px` pill preenchido dinamicamente com `linear-gradient(90deg, #C8A86B 0%, #E7CFA0 <pct>%, rgba(245,243,238,0.12) <pct>%)`; thumb `24px` `#E7CFA0`, borda `3px solid #040611` + anel `0 0 0 2px #C8A86B`.

### 6.4 Iconografia
- **Biblioteca compatível:** **Lucide Icons** (estilo exato dos SVGs da LP).
- **Atributos padrão:** `fill="none"`, `stroke="currentColor"`, `stroke-width="1.8"` a `"2"`, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- **Icon Badge Container:** `36px–48px`, radius `10px–14px`, fundo `rgba(200, 168, 107, 0.10–0.12)`, borda `1px solid rgba(200, 168, 107, 0.24)`, cor do ícone `#E7CFA0`.

### 6.5 Data Visualization (Gráficos & Telemetria)
- **Gráfico de Linha/Área:**
  - Stroke: gradiente horizontal `#96753B` → `#C8A86B` → `#E7CFA0` (`stroke-width: 2.5`).
  - Área sob a curva: gradiente vertical `#E7CFA0` (`opacity: 0.34`) → `#E7CFA0` (`opacity: 0`).
  - Ponto ativo: círculo `r="4.5"` `#E7CFA0` com halo externo `r="9"` `rgba(231, 207, 160, 0.22)`.
  - Gridlines: `rgba(245, 243, 238, 0.06)`, `stroke-dasharray: 3 4`.
- **Gráfico de Barras:** Inativas em `rgba(200, 168, 107, 0.25)`, hover/ativa em `linear-gradient(180deg, #E7CFA0, #C8A86B)`, topo arredondado `5px 5px 2px 2px`.
- **Barras de Progresso:** Track `4px` `rgba(245, 243, 238, 0.07)`, fill `linear-gradient(90deg, #96753B, #E7CFA0)`.

---

## 7. Guia de Tradução para Telas de SaaS

Ao aplicar esta identidade nas telas internas do SaaS, siga este mapeamento:

1. **Shell Principal (Sidebar + Topbar):**
   - Sidebar fixa em `#090D1F` (`--bg-surface`) com borda direita `1px solid rgba(245, 243, 238, 0.08)`.
   - Logo no topo da sidebar usando `.brand-mark` + `ESSÊNCIA DIGITAL`.
   - Item ativo da sidebar: fundo `rgba(200, 168, 107, 0.12)`, texto `#E7CFA0`, borda `1px solid rgba(200, 168, 107, 0.24)` (ou indicador lateral esquerdo de `3px` em `#C8A86B`), radius `10px`.
   - Topbar translúcida (`rgba(9, 13, 31, 0.76)` + `backdrop-filter: blur(18px)`), borda inferior `--border-subtle`, indicador de status do WhatsApp com `.pulse-dot` verde `#34D399`.
2. **Dashboard / Métricas:**
   - Grid de KPIs usando o padrão `.kpi-box` (borda esquerda `3px solid #C8A86B`, números em `Syne` com `tabular-nums`, variação em pill `--emerald-soft` / `#34D399`).
   - Painéis de gráficos dentro do container `.telemetry-panel` ou `.card-surface`.
3. **Inbox / Chat de WhatsApp (Core do SaaS):**
   - Lista de conversas: fundo `#090D1F`, item selecionado com `--gold-soft` e borda `--gold-border`, badge de não lidas em `#C8A86B` com texto `#060814`.
   - Área de conversa: fundo `#040611` com grid/textura super sutil.
   - Bolha de mensagem recebida (cliente): `#0F152E` com borda `--border-subtle` e texto `#F5F3EE`.
   - Bolha de mensagem enviada (equipe/IA): `rgba(200, 168, 107, 0.14)` com borda `rgba(200, 168, 107, 0.28)` e texto `#F5F3EE` (ou selo `IA` em `DM Mono` `#E7CFA0`).
   - Composer (caixa de envio): fundo `rgba(4, 6, 17, 0.75)`, borda `--border-medium`, botão enviar em gradiente dourado primário.
4. **Tabelas & CRM / Kanban:**
   - Cabeçalho de tabela em `DM Mono` `0.72rem` uppercase `#828AA6`, fundo `rgba(4, 6, 17, 0.55)`.
   - Linhas separadas por `1px solid rgba(245, 243, 238, 0.08)`, hover em `rgba(200, 168, 107, 0.05)`.
   - Colunas Kanban em `#090D1F` com cards em `.card-surface`.
5. **Tela de Login / Onboarding:**
   - Fundo `#040611` + grid `72px` + `.hero-ambient` glow no topo + card central estilo `.modal-dialog` (`#101630` → `#070A19`, borda `--gold-border`, radius `32px`), usando `Instrument Serif` itálico no título de boas-vindas.

---

## 8. Código Pronto para Copiar na Outra IDE

### 8.1 CSS Variables Base (`tokens.css`)

```css
:root {
  /* Palette — Obsidian & Warm Champagne Gold */
  --bg-canvas:       #040611;
  --bg-surface:      #090D1F;
  --bg-surface-2:    #0F152E;
  --bg-elevated:     rgba(15, 21, 46, 0.72);

  --gold-bright:     #E7CFA0;
  --gold:            #C8A86B;
  --gold-deep:       #96753B;
  --gold-soft:       rgba(200, 168, 107, 0.12);
  --gold-border:     rgba(200, 168, 107, 0.24);
  --gold-border-hi:  rgba(231, 207, 160, 0.48);

  --ink-primary:     #F5F3EE;
  --ink-secondary:   #B6BCD0;
  --ink-muted:       #828AA6;
  --ink-faint:       rgba(245, 243, 238, 0.08);

  --border-subtle:   rgba(245, 243, 238, 0.08);
  --border-medium:   rgba(245, 243, 238, 0.14);

  --emerald:         #34D399;
  --emerald-soft:    rgba(52, 211, 153, 0.12);

  /* Extensões semânticas recomendadas para SaaS */
  --warning:         #FBBF24;
  --warning-soft:    rgba(251, 191, 36, 0.12);
  --danger:          #F87171;
  --danger-soft:     rgba(248, 113, 113, 0.12);
  --info:            #60A5FA;
  --info-soft:       rgba(96, 165, 250, 0.12);

  /* Typography */
  --font-display:    'Syne', system-ui, sans-serif;
  --font-serif:      'Instrument Serif', Georgia, serif;
  --font-sans:       'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  --font-mono:       'DM Mono', ui-monospace, monospace;

  /* Radii */
  --radius-sm:       10px;
  --radius-md:       16px;
  --radius-lg:       24px;
  --radius-xl:       32px;
  --radius-pill:     9999px;

  /* Motion */
  --ease-out-expo:   cubic-bezier(0.16, 1, 0.3, 1);
  --ease-smooth:     cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
```

### 8.2 Mapeamento Pronto para Tailwind CSS + shadcn/ui (React / Next.js)

```css
/* globals.css — Compatível com shadcn/ui + Tailwind v4 (@theme) ou v3 */
@theme inline {
  --color-canvas: #040611;
  --color-surface: #090D1F;
  --color-surface-2: #0F152E;
  --color-gold-bright: #E7CFA0;
  --color-gold: #C8A86B;
  --color-gold-deep: #96753B;
  --color-ink-primary: #F5F3EE;
  --color-ink-secondary: #B6BCD0;
  --color-ink-muted: #828AA6;
  --color-emerald-live: #34D399;

  --font-display: 'Syne', system-ui, sans-serif;
  --font-serif: 'Instrument Serif', Georgia, serif;
  --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  --font-mono: 'DM Mono', ui-monospace, monospace;
}

/* Variáveis semânticas para shadcn/ui (Dark Theme padrão) */
:root,
.dark {
  --background: #040611;
  --foreground: #F5F3EE;
  --card: #090D1F;
  --card-foreground: #F5F3EE;
  --popover: #0F152E;
  --popover-foreground: #F5F3EE;
  --primary: #C8A86B;
  --primary-foreground: #060814;
  --secondary: #0F152E;
  --secondary-foreground: #F5F3EE;
  --muted: #0F152E;
  --muted-foreground: #828AA6;
  --accent: rgba(200, 168, 107, 0.12);
  --accent-foreground: #E7CFA0;
  --destructive: #F87171;
  --destructive-foreground: #060814;
  --border: rgba(245, 243, 238, 0.08);
  --input: rgba(245, 243, 238, 0.14);
  --ring: #E7CFA0;
  --radius: 0.625rem; /* 10px */
}
```

### 8.3 Prompt Curto para Colar junto com este Arquivo na Outra IDE

```text
Aplique rigorosamente a identidade visual "Essência Digital — Obsidian & Burnished Gold" descrita no documento anexo em todo este SaaS.

Prioridades:
1. Configure as 4 fontes do Google Fonts (Syne, Instrument Serif, Plus Jakarta Sans, DM Mono) e os tokens CSS/Tailwind exatos.
2. Padronize o tema dark nativo (#040611 canvas, #090D1F superfícies, #0F152E elevações, #F5F3EE texto primário, #B6BCD0 secundário, #828AA6 muted).
3. Aplique o acento dourado (#E7CFA0 / #C8A86B) apenas em CTAs primários (gradiente metálico com texto #060814), navegação ativa, foco, bordas de destaque e KPIs principais — mantendo o verde esmeralda (#34D399) com pulse dot para status Online/WhatsApp ativo.
4. Atualize sidebar, topbar, cards de KPI, tabelas, formulários, modais e tela de login seguindo os padrões de bordas (1px sutil), glassmorphism, tabular-nums e Lucide icons definidos no guia.
```
