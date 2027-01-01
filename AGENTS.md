# AGENTS.md

## Architecture

Read [ARCHITECTURE.md](ARCHITECTURE.md) before changing code. It describes the stack, the layers (`main.tsx` → router → pages → containers → ui, hooks, utils, types, constants, assets), the import rules between them and where new code goes.

Imports must follow the layer rules; `yarn lint:deps` checks them.

## Performance

Read [CORE_WEB_VITALS.md](CORE_WEB_VITALS.md) before changes that can affect loading or rendering. Performance targets are set for mobile: check the impact with the Lighthouse mobile profile and keep the metrics within the "Good" thresholds listed there.

## Commands

- `yarn dev` - Start the dev server
- `yarn build` - Build the app for production
- `yarn preview` - Preview the production build locally
- `yarn test` - Run unit tests
- `yarn lint:deps` - Check layer and import rules
- `yarn lint:knip` - Find unused files, exports and dependencies

## Docs

- Rspack: https://rspack.rs/llms.txt
