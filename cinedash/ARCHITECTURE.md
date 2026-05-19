# ARCHITECTURE.md — CineDash

## Estrutura de Pastas

O projeto adota uma variação do **Feature-Sliced Design (FSD)** adaptada ao contexto do desafio:

```
src/
├── app/              # Configuração global: roteador, layout, QueryClient, CSS
│   ├── App.tsx
│   ├── AppLayout.tsx
│   ├── router.tsx
│   └── globals.css
│
├── pages/            # Páginas roteáveis (composição de features)
│   ├── LoginPage.tsx
│   ├── DashboardPage.tsx
│   ├── WatchlistPage.tsx
│   └── MovieDetailsPage.tsx
│
├── features/         # Módulos de domínio — cada feature encapsula UI + lógica
│   ├── auth/
│   │   ├── LoginForm.tsx
│   │   └── store.ts          # Zustand store de autenticação
│   ├── movies/
│   │   ├── MovieCard.tsx
│   │   └── MovieFilterBar.tsx
│   ├── watchlist/
│   │   ├── WatchlistTable.tsx # TanStack Table com ordenação
│   │   └── store.ts           # Zustand store da watchlist (persist)
│   └── movie-detail/
│       └── MovieDetailCard.tsx
│
├── entities/         # Tipos e interfaces de domínio (sem lógica)
│   ├── movie.ts      # Movie, MovieDetails, Genre, MoviesResponse…
│   └── auth.ts       # User, LoginCredentials
│
└── shared/           # Código reutilizável sem dependência de domínio
    ├── api/
    │   └── tmdb.ts       # TMDBApiService (classe) + singleton tmdbAPI
    ├── hooks/
    │   ├── useMovies.ts   # Hooks TanStack Query (trending, search, discover…)
    │   ├── useDebounce.ts # useDebounce + useDebouncedValue
    │   └── useTheme.ts    # Store de tema (Zustand persist)
    ├── stores/
    │   ├── authStore.ts   # Re-export (store primário em features/auth)
    │   ├── watchlistStore.ts
    │   ├── themeStore.ts
    │   └── toastStore.ts  # Sistema de notificações (toast)
    ├── ui/            # Componentes de UI agnósticos de domínio
    │   ├── Button.tsx
    │   ├── Input.tsx
    │   ├── Card.tsx
    │   ├── Skeleton.tsx
    │   └── Toast.tsx
    └── lib/
        ├── utils.ts        # cn, formatDate, getImageUrl, truncateText
        └── validations.ts  # Schemas Zod (loginSchema, movieFiltersSchema)
```

### Princípios aplicados

- **Separação de responsabilidades**: a camada `shared/api` isola o acesso à TMDB API; hooks TanStack Query ficam em `shared/hooks`; stores Zustand em `features/*/store.ts`; componentes de UI puros em `shared/ui`.
- **Sem prop drilling**: estado global via Zustand, dados de servidor via TanStack Query com cache compartilhado.
- **Componentes de UI desacoplados de domínio**: `Button`, `Input`, `Card` não conhecem `Movie` ou `User`.

---

## Autenticação sem Backend

A autenticação é 100% simulada no frontend, mas segue o mesmo fluxo de uma auth real:

1. **Validação**: o formulário usa **React Hook Form + Zod** — email válido e senha ≥ 6 caracteres.
2. **Geração de token**: ao submeter, `simulateAuth()` aguarda 500ms (simula latência) e gera um token fictício via `btoa(email + timestamp)`.
3. **Persistência**: o Zustand store usa o middleware `persist` com `localStorage` — ao recarregar a página, `isAuthenticated` e `user` são restaurados automaticamente sem nenhuma chamada extra.
4. **Proteção de rotas**: cada rota protegida tem `beforeLoad` que checa `useAuthStore.getState().isAuthenticated` e redireciona para `/login` se falso. A verificação usa o estado do store diretamente (sem hook) para funcionar fora do contexto React.
5. **Logout**: limpa o store (que por sua vez limpa o localStorage via persist).

```
LoginForm → Zod validate → simulateAuth() → set(user, isAuthenticated)
           └→ navigate('/dashboard')

Reload → persist middleware rehydrate localStorage → isAuthenticated=true
```

---

## Decisões Técnicas

### TanStack Query (Server State)
- `staleTime` configurado por endpoint: 5min para listas, 30min para detalhes, 24h para gêneros.
- Chaves de cache compostas (`['movies', searchQuery, genreIds, year, rating, page]`) garantem invalidação granular ao mudar filtros.
- `useInfiniteQuery` disponível para scroll infinito (implementado em `usePopularMoviesInfinite`).

### Zustand (Client State)
- **Auth store** (`features/auth/store.ts`): persist no localStorage, `partialize` para salvar apenas `user` e `isAuthenticated` (não salva `isLoading` nem `error`).
- **Watchlist store** (`features/watchlist/store.ts`): persist completo — salva o array de `Movie` para sobreviver ao reload.
- **Theme store** (`shared/hooks/useTheme.ts`): persist com `onRehydrateStorage` para aplicar a classe `dark` no `<html>` assim que hidrata.
- **Toast store** (`shared/stores/toastStore.ts`): sem persist, efêmero — auto-dismiss em 3.5s.

### TanStack Table (Diferencial)
A `WatchlistTable` usa `@tanstack/react-table` com:
- `getCoreRowModel` + `getSortedRowModel` para ordenação client-side.
- Colunas tipadas via `createColumnHelper<Movie>()`.
- Ordenação por Título, Lançamento e Nota (Gênero desativado por ser multi-valor).

### Debounce
O campo de busca no `MovieFilterBar` usa `useDebouncedValue(searchInput, 400ms)` — o `useEffect` que dispara `onFiltersChange` só executa quando o valor debounced muda, evitando chamadas à API a cada tecla.

### TanStack Router
- Rotas protegidas via `beforeLoad` síncrono (sem `async` desnecessário).
- Rota index `/` redireciona para `/dashboard` ou `/login` dependendo do estado de auth.
- Rota dinâmica `/movie/$id` para detalhes.

---

## Desafios com a API do TMDB

- **Filmes sem poster**: tratado em `getImageUrl()` com fallback para placeholder quando `posterPath` é `null`.
- **Gêneros como IDs**: a API retorna `genre_ids` (array de números) em listagens, mas nomes completos apenas em `/movie/{id}`. Resolvido buscando `/genre/movie/list` uma única vez (cache de 24h) e mapeando IDs → nomes no frontend via `Map`.
- **Filtros na busca vs. discover**: a rota `/search/movie` não aceita filtros de gênero; a rota `/discover/movie` não aceita query de texto. A lógica no `DashboardPage` seleciona o endpoint correto baseado em se há `searchQuery` preenchido.
- **Rate limiting**: o debounce de 400ms no input de busca evita exceder os limites da API gratuita do TMDB.
- **Imagens de elenco ausentes**: atores sem foto recebem um placeholder visual (`?`) no `MovieDetailCard`.
