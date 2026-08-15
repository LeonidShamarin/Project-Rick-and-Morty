# Rick and Morty Explorer

A three-section browser for the Rick and Morty universe: **51 episodes, 826
characters and 126 locations**, all served by the public
[Rick and Morty API](https://rickandmortyapi.com/documentation/).

**Live:** https://project-rick-and-morty-one.vercel.app/

Built with React 18 and TypeScript. Episodes and characters come over REST
(axios), locations over GraphQL (Apollo Client) — the same data set through two
transports, on purpose.

---

## What it does

**Episodes** — every episode with air date and code. Each card shows a collage
of four characters who appear in it, and opens a dialog with the full cast.

**Characters** — search by name plus status and gender filters, with server-side
paging. An empty result is an empty state, not an error.

**Locations** — name, type and dimension, with the faces and count of the
residents living there. Paged over GraphQL.

---

## Two things worth knowing about the data layer

**A page of episodes costs one request.** Every card used to mount a details
component that immediately fetched its episode plus three characters — about
**81 requests for 20 cards**, all to fill dialogs nobody had opened. Now the
list request is the only one, and the dialog fetches its cast when it opens,
batched into a single call (`/character/1,2,35,…`).

**The thumbnails cost nothing.** The API serves avatars at a predictable path,
`/character/avatar/{id}.jpeg`, and an episode payload already carries the
character urls. Deriving the ids gives a real collage per episode with no extra
API call — the previous version shipped two ~600 KB placeholder images and drew
the same picture on every card.

Search is debounced by 350 ms, so typing a six-letter name sends one request
instead of six.

---

## Stack

| Piece | Why |
|---|---|
| React 18 + TypeScript | UI and typed API models (`src/types.ts`) |
| Tailwind CSS 3 | styling; theme colours live in `tailwind.config.js` |
| axios | REST calls for episodes and characters |
| Apollo Client + GraphQL | locations query with residents |
| Create React App | build tooling |

```
src/
  components/    cards, filters, pagination, dialog, skeletons
  pages/         Episodes, Characters, Locations
  graphql/       the locations query
  utils/         Apollo client, avatar/id helpers, error logging
  types.ts       Episode, Character, Location, PageInfo
```

---

## Running it

Requires **Node 22** (the version the deployment builds with).

```bash
npm install
npm start        # http://localhost:3000
npm run build    # production bundle in build/
```

No API key and no environment variables — the Rick and Morty API is public and
unauthenticated.

Deployed on Vercel with the Create React App preset. The Node version is pinned
in `package.json` (`engines.node: 22.x`) rather than in the Vercel dashboard, so
it travels with the repository.

---

## Known limits

- **No detail routes.** Episode details live in a dialog, so a specific episode
  cannot be linked to; characters and locations have no detail view at all.
- **No client-side cache for REST.** Going back to a page re-fetches it. Apollo
  caches the GraphQL queries, axios calls do not.
- **Filters are not in the URL** — a filtered list cannot be shared or restored
  by refreshing.
- **Create React App is no longer maintained upstream.** The build works and is
  pinned to Node 22; Vite is the obvious next step.
- **No tests.** The testing-library packages are installed but nothing uses them.

Show data and images belong to their rights holders; this is a personal project
built against a public API.
