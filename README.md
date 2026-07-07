# Medola

AI travel assistant that plans flights, stays, routes and a day-by-day itinerary under a fixed budget.

- **Backend** — Node + TypeScript, Express, Clean Architecture + DDD (`src/domain`, `src/application`, `src/infrastructure`, `src/interface`).
- **Frontend** — Next.js 14 (App Router) + TypeScript, MUI styled through the **styled-components** engine.

## Requisitos

- Node.js ≥ 18.18 (Next.js 14 requirement)
- npm ≥ 9

## Instalação

```bash
git clone <repo-url> medola
cd medola
npm run install:all   # installs root (backend) + frontend deps in one shot
```

Or manually:

```bash
npm install                       # backend deps at the repo root
npm install --prefix frontend     # frontend deps
```

## Variáveis de ambiente

Copie os dois `.env.example` e ajuste conforme necessário — nenhuma delas é obrigatória para rodar em modo demo (dados mock):

```bash
cp .env.example .env                       # backend
cp frontend/.env.example frontend/.env.local  # frontend
```

**Root `.env`** (backend, lido por `src/infrastructure/config/env.ts`):

```bash
AMADEUS_API_KEY=
BOOKING_API_KEY=
GOOGLE_PLACES_API_KEY=
ANTHROPIC_API_KEY=
PORT=4000
```

**`frontend/.env.local`**:

```bash
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_API_PROXY_TARGET=http://localhost:4000
NEXT_PUBLIC_USE_MOCK=true
```

## Scripts

| Comando (raiz) | O que faz |
|---|---|
| `npm run dev` | Sobe **backend + frontend em paralelo** (via `concurrently`) |
| `npm run dev:backend` | Só o backend (`ts-node src/interface/http/server.ts`) |
| `npm run dev:frontend` | Só o frontend (`next dev` dentro de `frontend/`) |
| `npm run build` | Compila o backend (`tsc`) |
| `npm test` | Testes do backend (`vitest run`) |
| `npm run install:all` | Instala dependências da raiz e do `frontend/` |

| Comando (`frontend/`) | O que faz |
|---|---|
| `npm run dev` | `next dev -p 5173` |
| `npm run build` | `next build` (inclui type-check) |
| `npm run start` | `next start -p 5173` (produção, após `build`) |

## Portas

| Serviço | Porta | URL |
|---|---|---|
| Frontend (Next.js) | `5173` | http://localhost:5173 |
| Backend (Express) | `4000` | http://localhost:4000 |

## Padrão de UI

Componentes reutilizáveis vivem em `frontend/src/components/UI/<ComponentName>/`, cada um com:

```
components/UI/<ComponentName>/
  <ComponentName>.tsx   # componente + props públicas
  styles.ts             # styled() do MUI (engine = styled-components)
```

Exemplo:

```
frontend/src/components/UI/Button/
  Button.tsx
  styles.ts
```

Todo componente usa `styled` de `@mui/material/styles` (que roda sobre `styled-components` — ver decisão na seção "Plano de migração" abaixo) e lê cores/raio/sombra do tema central em `frontend/src/theme.ts` via `theme.medola.*`. Nunca hardcode cores — adicione o tom que falta em `theme.ts`.

Componentes já migrados: `Icon`, `Logo`, `Photo`, `Button`, `Card`, `Rating`, `Header`, `BudgetSlider`, `Avatar`.

## Estrutura de rotas (App Router)

```
frontend/src/app/
  layout.tsx              # <html>/<body>, MUI ThemeProvider, styled-components SSR registry
  page.tsx                # "/"        -> screens/landing/LandingPage
  chat/page.tsx            # "/chat"    -> screens/chat/ChatPage
  trip/[tripId]/page.tsx   # "/trip/:id"-> screens/workspace/WorkspacePage
```

As páginas de fato (lógica de UI) ficam em `frontend/src/screens/*`; os arquivos em `app/` só resolvem navegação (`next/navigation`) e passam dados.

## Validação de 5 minutos

```bash
# 1. instalar tudo (na raiz do repo)
npm run install:all

# 2. copiar os .env de exemplo (opcional — o modo mock não exige chaves)
cp .env.example .env
cp frontend/.env.example frontend/.env.local

# 3. subir backend + frontend juntos
npm run dev
```

Depois, com os dois processos rodando:

```bash
# 4. backend respondendo (em outro terminal)
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:4000/trips/anything   # esperado: 404 (rota existe, trip não)

# 5. frontend respondendo
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:5173/                 # esperado: 200
```

E no navegador: abra `http://localhost:5173/`, clique em **"Plan a trip"**, siga até **"Build itinerary"** no painel direito — deve navegar para `/trip/<id>` e mostrar o workspace (abas Itinerary/Prices/Routes/Local apps) com os dados demo de Sicília.

## Arquitetura do backend (não alterada nesta migração)

Ver `src/domain`, `src/application`, `src/infrastructure`, `src/interface` — Clean Architecture + DDD já implementado. Providers externos (Amadeus/Booking/Google Places) e o adapter da Anthropic são stubs com dados fake determinísticos; ver `grep -rn "Not implemented" src` para a lista exata de pontos a implementar.
