# Hurry Away — monitor meteorológico (Norte de SC)

Aplicação web educativa para acompanhar **tempo severo** e **boletins** relacionados a **Santa Catarina** e ao **Norte do estado**, com mapa (Leaflet) e lista de textos públicos. **Não substitui** canais oficiais de emergência (Defesa Civil **199**, Bombeiros **193**, INMET).

Stack: **Next.js 15** (App Router), **React 19**, **TypeScript**, **Tailwind CSS 4**, **Leaflet**.

**Repositório:** [github.com/Costanza22/Hurry-away](https://github.com/Costanza22/Hurry-away)

---

## Requisitos funcionais

| ID | Descrição |
|----|-----------|
| **RF01** | A **página inicial** apresenta contexto meteorológico (ciclone extratropical, vento, mar, chuva), **mapa** interativo com pontos derivados dos itens exibidos, **lista de boletins** (coluna lateral em ecrãs grandes), **orientações** (guias), formulário **SOS** apenas demonstrativo, **painel** com estatísticas de exemplo e **rodapé** com ligações institucionais. |
| **RF02** | O sistema **obtém boletins** através de pedidos HTTP **GET** à **API REST pública WordPress** do site da **Defesa Civil de Santa Catarina** (somente leitura). |
| **RF03** | Os posts retornados são **filtrados** no servidor: devem mencionar **meteorologia** (palavras-chave definidas em código) **e** estar relacionados com **SC / Norte de SC / âmbito estadual** (regras em `src/lib/load-alerts.ts` e `src/lib/region-norte-sc.ts`). Posts fora deste critério não entram na lista nem no mapa. |
| **RF04** | Cada post relevante é **mapeado** para o modelo interno de alerta (`AreaAlert`): tipo de fenómeno, severidade, rótulo de região, magnitude textual heurística (ex.: rajadas km/h), resumo, data relativa em português e **URL oficial** do post (`link` da API). |
| **RF05** | Se a API **não responder**, devolver HTML inesperado ou **nenhum post** passar no filtro, a aplicação usa **dados de exemplo locais** (`src/data/mock.ts`) para mapa e lista, mantendo a interface utilizável. |
| **RF06** | A interface indica, de forma explícita, se os itens mostrados **provêm da Defesa Civil de SC** ou se estão em **modo de exemplo** (fallback). |
| **RF07** | A rota **`/sobre`** descreve a origem dos dados, o **endpoint** usado, o **mapa** (fontes cartográficas) e **limitações** do monitor. |
| **RF08** | Outras rotas existentes (`/alertas`, `/guias`, `/resgate`, `/sos`) mantêm placeholders mínimos conforme a estrutura atual do projeto. |

---

## API WordPress (Defesa Civil de SC) — uso na aplicação

### Finalidade

Listar as **últimas postagens públicas** do site institucional, no formato JSON do WordPress, para mostrar títulos, resumos e ligações aos boletins oficiais — **sem autenticação** e **sem escrita**.

### Endpoint base

Por defeito o *origin* é `https://www.defesacivil.sc.gov.br`. O caminho da API é:

```text
{ORIGEM}/wp-json/wp/v2/posts
```

Em código: `getDefesaCivilScWpPostsApiBase()` em `src/lib/load-alerts.ts`.

### Pedido HTTP

- **Método:** `GET`
- **URL de exemplo (com parâmetros usados pelo projeto):**

  ```text
  https://www.defesacivil.sc.gov.br/wp-json/wp/v2/posts?per_page=20&_fields=id,date,link,title,excerpt
  ```

- **Cabeçalhos:** `Accept: application/json` e `User-Agent` identificando uso educativo.
- **Campos pedidos:** `id`, `date`, `link`, `title`, `excerpt` — reduz payload e limita-se ao necessário para lista e filtro.

### Tratamento na aplicação

1. **Resposta:** espera-se um **array JSON** de objetos no formato WordPress (`title.rendered`, `excerpt.rendered`, etc.).
2. **Filtro editorial automático:** só entram posts que, no título e excerto, cumpram as regras de **meteorologia** e **âmbito geográfico** (ver `postRelevant` em `load-alerts.ts`).
3. **Enriquecimento:** inferência de tipo (ciclone, inundação, tempestade, …), severidade e texto de magnitude a partir do texto — **heurísticas**, não classificação oficial.
4. **Cache:** `fetch` com `revalidate: 600` (10 minutos) e `unstable_cache` com o mesmo intervalo, para reduzir carga no servidor da Defesa Civil e acelerar páginas estáticas.

### Variável de ambiente

| Variável | Descrição |
|----------|-----------|
| `DEFESA_CIVIL_SC_WP_ORIGIN` | Opcional. URL base do site WordPress (sem barra final desnecessária). Se omitida, usa-se `https://www.defesacivil.sc.gov.br`. |

Exemplo (`.env.local`):

```env
DEFESA_CIVIL_SC_WP_ORIGIN=https://www.defesacivil.sc.gov.br
```

### Limitações e avisos

- A API reflete **conteúdo editorial** do site; não é um serviço de alerta em tempo real dedicado.
- **Marcadores no mapa** são derivados do processamento local dos textos — **não** são posições oficiais de alerta.
- O servidor da Defesa Civil pode **bloquear**, limitar ou alterar o comportamento do REST; nesse caso o utilizador vê o **fallback** local.
- Respeite os **termos de uso** e a **disponibilidade** do site; evite intervalos de pedido mais agressivos que os já configurados (revalidação 10 min).

---

## Como executar

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm start
```

---

## Estrutura relevante

| Caminho | Função |
|---------|--------|
| `src/lib/load-alerts.ts` | Pedido à API, filtro, mapeamento e fallback |
| `src/lib/region-norte-sc.ts` | Palavras-chave de região / meteorologia |
| `src/app/page.tsx` | Home: mapa, lista, secções |
| `src/app/sobre/page.tsx` | Documentação resumida para o utilizador |
| `src/components/HomeMapClient.tsx` | Mapa Leaflet (cliente) |

---

## Licença e créditos externos

- Conteúdos institucionais: **Defesa Civil de Santa Catarina** (fonte dos posts quando a API é utilizada com sucesso).
- Ilustração decorativa na home (GIF “Vento e chuva”): blog [**Mensagens e GIFs da Teka**](https://mensagensegifsdateka.blogspot.com/2018/10/vento-e-chuva.html), com referência no rodapé do banner.

Este repositório é um **projeto independente** (“Hurry Away”); não representa a Defesa Civil nem o INMET.
