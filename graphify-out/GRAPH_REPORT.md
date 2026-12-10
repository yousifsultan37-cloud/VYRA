# Graph Report - VYRA  (2026-12-10)

## Corpus Check
- 57 files · ~36,538 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 148 file(s) not represented in the graph (top: .avif 140, (none) 4, .lock 1)
- WARNING: 148 of 351 files seen (42%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 409 nodes · 747 edges · 28 communities (23 shown, 5 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 17 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d9064d47`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- catalog.ts
- routeTree.gen.ts
- Core Rules
- dependencies
- server.ts
- compilerOptions
- devDependencies
- components.json
- __root.tsx
- package.json
- eslint.config.js
- Project rules
- Ponytail Help
- scripts
- vitest
- art.ts
- ponytail-audit/SKILL.md
- Ponytail Gain
- ponytail-review/SKILL.md
- Ponytail
- ponytail-debt/SKILL.md
- Screenshot Perfect
- @lovable.dev/vite-tanstack-config
- @testing-library/jest-dom
- vyra-store/AGENTS.md
- overrides
- Routes
- roadmap.md

## God Nodes (most connected - your core abstractions)
1. `pageHead()` - 23 edges
2. `compilerOptions` - 22 edges
3. `@tanstack/react-router` - 21 edges
4. `Button` - 20 edges
5. `CatalogPage()` - 18 edges
6. `useStore()` - 14 edges
7. `react` - 13 edges
8. `money()` - 13 edges
9. `CartPage()` - 11 edges
10. `GameImage()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `Page()` --calls--> `CartPage()`  [EXTRACTED]
  vyra-store/src/routes/cart.tsx → vyra-store/src/components/store/cart-page.tsx
- `CatalogPage()` --calls--> `GameCard`  [EXTRACTED]
  vyra-store/src/components/store/catalog-page.tsx → vyra-store/src/components/store/game-card.tsx
- `CatalogPage()` --calls--> `useStore()`  [EXTRACTED]
  vyra-store/src/components/store/catalog-page.tsx → vyra-store/src/components/store/store-context.tsx
- `CatalogPage()` --calls--> `Button`  [EXTRACTED]
  vyra-store/src/components/store/catalog-page.tsx → vyra-store/src/components/ui/button.tsx
- `CatalogPage()` --calls--> `money()`  [EXTRACTED]
  vyra-store/src/components/store/catalog-page.tsx → vyra-store/src/data/catalog.ts

## Import Cycles
- None detected.

## Communities (28 total, 5 thin omitted)

### Community 0 - "catalog.ts"
Cohesion: 0.09
Nodes (48): @fortawesome/free-regular-svg-icons, @fortawesome/free-solid-svg-icons, @fortawesome/react-fontawesome, react, CartPage(), GameAbout(), GameCard, GameCardComponent() (+40 more)

### Community 1 - "routeTree.gen.ts"
Cohesion: 0.06
Nodes (48): @tanstack/react-router, CatalogPage(), FormPage(), pageHead(), getRouter(), Page(), Route, Page() (+40 more)

### Community 2 - "Core Rules"
Cohesion: 0.07
Nodes (28): Algorithm Explanation, Anti-Pattern 1: Telegraphic Ambiguity, Anti-Pattern 2: Over-Compression, Anti-Pattern 3: Information Addition, Anti-Patterns, Caveman Compression Specification v1.0, Conditionals, Core Rules (+20 more)

### Community 3 - "dependencies"
Cohesion: 0.07
Nodes (28): class-variance-authority, clsx, @fortawesome/fontawesome-svg-core, @fortawesome/free-brands-svg-icons, @radix-ui/react-slot, react-dom, tailwind-merge, tailwindcss (+20 more)

### Community 4 - "server.ts"
Cohesion: 0.13
Nodes (16): @tanstack/react-start, @tanstack/react-start@1.168.61, consumeLastCapturedError(), describeError(), describeStatus(), originalConsoleError, safeStringify(), renderErrorPage() (+8 more)

### Community 5 - "compilerOptions"
Cohesion: 0.08
Nodes (23): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, jsx, lib, module, moduleResolution, noEmit (+15 more)

### Community 6 - "devDependencies"
Cohesion: 0.10
Nodes (21): eslint, eslint-config-prettier, jsdom, nitro, sharp, @testing-library/react, @types/react, @types/react-dom (+13 more)

### Community 7 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 8 - "__root.tsx"
Cohesion: 0.15
Nodes (10): sonner, sonner@^2.0.7, StoreProvider(), describeThrown(), LovableErrorOptions, LovableEvents, reportLovableError(), Window (+2 more)

### Community 9 - "package.json"
Cohesion: 0.13
Nodes (14): prettier, @radix-ui/react-dialog, tw-animate-css, @types/node, wrangler, @radix-ui/react-dialog@^1.1.15, tw-animate-css@^1.3.4, prettier@^3.7.3 (+6 more)

### Community 10 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js, eslint-plugin-prettier, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, typescript-eslint, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6 (+4 more)

### Community 11 - "Project rules"
Cohesion: 0.22
Nodes (8): Before you write, Caveman compression rules, Caveman skill (default), Graphify skill (default), Ponytail, lazy senior dev mode, Ponytail skill (default), Project rules, The smallest complete change

### Community 12 - "Ponytail Help"
Cohesion: 0.22
Nodes (8): Band (Claude Code), Configure Default Mode, Deactivate, Levels, More, Ponytail Help, Skills, Update

### Community 13 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, build:dev, dev, format, lint, preview, test (+1 more)

### Community 14 - "vitest"
Cohesion: 0.33
Nodes (4): @vitejs/plugin-react, vitest, @vitejs/plugin-react@^5.2.0, vitest@^4.1.12

### Community 15 - "art.ts"
Cohesion: 0.40
Nodes (4): ArtEntry, artFor(), ArtSource, buildSrcSet()

### Community 16 - "ponytail-audit/SKILL.md"
Cohesion: 0.40
Nodes (4): 1. Map first, 2. Look for, 3. Check before you report, 4. Output

### Community 17 - "Ponytail Gain"
Cohesion: 0.40
Nodes (4): Boundaries, Honesty boundary, Ponytail Gain, Scoreboard

### Community 18 - "ponytail-review/SKILL.md"
Cohesion: 0.40
Nodes (4): 1. Understand first, 2. Look for, 3. Check before you report, 4. Output

### Community 19 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 20 - "ponytail-debt/SKILL.md"
Cohesion: 0.50
Nodes (3): Boundaries, Output, Scan

### Community 21 - "Screenshot Perfect"
Cohesion: 0.50
Nodes (3): Build with Lovable, Development, Screenshot Perfect

### Community 25 - "overrides"
Cohesion: 0.67
Nodes (3): overrides, rolldown, shell-quote

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `routeTree.gen.ts` to `catalog.ts`, `package.json`, `dependencies`, `__root.tsx`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `catalog.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09335038363171355 - nodes in this community are weakly interconnected._
- **Why does `devDependencies` connect `devDependencies` to `package.json`, `eslint.config.js`, `vitest`, `@lovable.dev/vite-tanstack-config`, `@testing-library/jest-dom`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.061057692307692306 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-start` connect `server.ts` to `package.json`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `Core Rules` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._