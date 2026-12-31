# Architecture

Keywise frontend is a client-rendered React SPA organised in layers: each layer may import only from the layers below it. The rules are enforced by `yarn lint:deps` (dependency-cruiser, `.dependency-cruiser.cjs`).

## Stack

| Area | Tools |
| --- | --- |
| UI | React 19, React Router 7 (`BrowserRouter`) |
| Language | TypeScript |
| Build | Rspack (`builtin:swc-loader`, `HtmlRspackPlugin`), CSS Modules (`*.module.css`) |
| Tests | Vitest, Testing Library, jsdom |
| Static checks | dependency-cruiser (layer rules), knip (unused files and exports) |
| Hosting | Vercel (`vercel.json`: build, security headers) |

The backend is the [Keywise API](https://github.com/AliakseiMalinouski/keywise). Its URL comes from `KEYWISE_API_PATH` at build time; `yarn dev` uses `http://localhost:3000/`.

`index.html` and `about.html` are static shells with SEO markup and the first-paint layout; React mounts into `#root` inside them.

## Layers

```mermaid
flowchart TD
  app["app — src/main.tsx"] --> router["router"]
  router --> pages["pages"]
  pages --> containers["containers"]
  containers --> ui["ui"]
  containers --> hooks["hooks"]
  containers --> utils["utils"]
  containers --> types["types"]
  containers --> constants["constants"]
  containers --> assets["assets"]
```

| Layer | Folder | Role | May import |
| --- | --- | --- | --- |
| app | `src/main.tsx` | Mounts React, global styles (`index.css`) | router |
| router | `src/router` | Maps URLs to pages | pages |
| pages | `src/pages` | One component per route; composes containers | containers and everything below |
| containers | `src/containers` | Page sections with state and data: search form, results, best offer, sidebar | ui, hooks, utils, types, constants, assets |
| ui | `src/ui` | Presentational components: props in, markup out | utils, types, constants, other ui |
| hooks | `src/hooks` | Shared state, side effects and their API calls: `use-search/api` holds the search request, DTOs and response mapping | utils, types, constants |
| utils | `src/utils` | Pure functions shared by several modules: `normalizeQuery`, `normalizeSteam`, `isSearchRegion` | other utils, types, constants |
| types | `src/types` | Domain types of the search response (`SearchResponse`, `Offer`, …) | other types |
| constants | `src/constants` | Values only: texts, regions, statuses, limits; no functions | other constants |
| assets | `src/assets` | Images and other static files | — |

`ui`, `hooks`, `utils`, `types`, `constants` and `assets` form the foundation: none of them imports router, pages or containers.

## Rules

- Imports go only downward; a lower layer never imports a higher one.
- A container never imports another container; pages compose them side by side.
- `ui` and `hooks` do not import each other: a component that needs a hook is a container.
- `constants`, `types` and `assets` import nothing outside themselves; `utils` imports only `constants` and `types`.
- An API call lives next to the hook that uses it, in `src/hooks/<hook>/api/`; it is not imported from outside that hook.
- No circular dependencies.

## Module layout

- One folder per module: `src/<layer>/<module-name>/` with the component or function, its `*.module.css` and an `index.ts`.
- `index.ts` is the module's public API. Other modules import from the folder, not from files inside it.
- Layers are imported through aliases: `&pages`, `&containers`, `&hooks`, `&ui`, `&utils`, `&types`, `&constants` (`tsconfig.json`, `rspack.config.ts`, `vitest.config.ts`).
- Tests live next to the code in `__tests__/*.test.ts(x)`; fixtures in `__fixtures__/`.
- A constant used by a single module lives next to it in `<module>.const.ts`; `src/constants` holds only what several modules share.
- Code that is not needed on first paint is loaded with `lazy()` and wrapped in `SuspenseBoundary` from `&ui/suspense-boundary`.

## Where to add code

| New code | Layer |
| --- | --- |
| A route | a page in `src/pages` + a `<Route>` in `src/router/app-routes.tsx` |
| A page section that loads or holds data | `src/containers` |
| A reusable visual element | `src/ui` |
| Logic shared between containers or pages | `src/hooks` |
| A new API call, DTO or mapping | `src/hooks/<hook>/api/` next to the hook that uses it |
| A type shared by several layers | `src/types` |
| A pure function used by several modules | `src/utils` |
| User-facing text, a list of options | `src/constants` |
