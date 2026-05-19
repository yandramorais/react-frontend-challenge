# INSTRUCTIONS.md — CineDash

## Projeto escolhido

**CineDash** — Dashboard de curadoria e descoberta de filmes utilizando a [API do TMDB](https://developer.themoviedb.org/docs).

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) v18+
- Uma chave de API gratuita do [TMDB](https://www.themoviedb.org/settings/api)

---

## Como rodar

### 1. Instale as dependências

```bash
npm install
```

### 2. Configure as variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto (copie de `.env.example`):

```bash
cp .env.example .env.local
```

Edite `.env.local` e adicione sua chave de API do TMDB:

```env
VITE_TMDB_API_KEY=sua_chave_aqui
VITE_TMDB_API_BASE_URL=https://api.themoviedb.org/3
```

> Para obter uma chave gratuita: acesse [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api), crie uma conta e gere uma **API Key (v3 auth)**.

### 3. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:5173](http://localhost:5173) no navegador.

---

## Login

A autenticação é **simulada no frontend** — não há backend.

Use qualquer credencial válida:

Email: Formato válido (ex: `user@email.com`)
| Senha: Mínimo 6 caracteres (ex: `123456`)

---

## Funcionalidades

| Feature               | Descrição                                                           |
| --------------------- | ------------------------------------------------------------------- |
| **Login simulado**    | Validação Zod + token fictício persistido no localStorage           |
| **Dashboard**         | Listagem de filmes trending/populares com paginação                 |
| **Busca**             | Campo de busca com debounce de 400ms                                |
| **Filtros avançados** | Gênero, Ano de lançamento e Nota mínima                             |
| **Minha Lista**       | Adicionar/remover filmes com persistência no localStorage           |
| **Watchlist Table**   | Tabela com ordenação por Título, Lançamento e Nota (TanStack Table) |
| **Detalhes do filme** | Sinopse, elenco, trailer (YouTube) e nota                           |
| **Tema Dark/Light**   | Toggle persistido via Zustand                                       |
| **Toasts**            | Feedback visual ao adicionar/remover filmes da lista                |

---

## Scripts disponíveis

```bash
npm run dev          # Servidor de desenvolvimento (porta 5173)
npm run build        # Build de produção
npm run preview      # Preview do build
npm run test         # Testes unitários (Vitest)
npm run test:ui      # Interface visual dos testes
npm run type-check   # Verificação TypeScript sem compilar
npm run lint         # ESLint
```

---

## Stack utilizada

| Categoria    | Tecnologia                             |
| ------------ | -------------------------------------- |
| Core         | React 18, TypeScript (strict), Vite    |
| Server State | TanStack Query v5                      |
| Client State | Zustand v4 (com persist middleware)    |
| Routing      | TanStack Router v1                     |
| UI           | TailwindCSS + componentes customizados |
| Formulários  | React Hook Form + Zod                  |
| Tabela       | TanStack Table v8                      |
| Ícones       | Lucide React                           |
| HTTP         | Axios                                  |
| Testes       | Vitest + React Testing Library         |
