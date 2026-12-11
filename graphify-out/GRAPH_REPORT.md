# Graph Report - VYRA  (2026-12-10)

## Corpus Check
- 88 files · ~53,395 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 5, .lock 1, .toml 1)

## Summary
- 684 nodes · 998 edges · 58 communities (53 shown, 5 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 17 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d8afe727`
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
- Attention Mechanics Deep Dive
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
- Advanced Evaluation: LLM-as-a-Judge Techniques
- Context Compression Strategies
- Context Degradation Patterns
- Context Optimization Techniques
- Detailed Topics
- Detailed Topics
- Detailed Topics
- Detailed Topics
- Detailed Topics
- BDI Mental State Modeling
- Context Engineering Fundamentals
- Evaluation Frameworks for Agent Systems
- Hosted Agent Infrastructure
- Latent Briefing via KV Cache Compaction
- Multi-Agent Architecture Patterns
- Detailed Detection Checklists
- Pattern Catalog
- BDI Ontology Reference
- Coordination Protocol Templates
- Compression Strategy Reference
- Budget Allocation Templates
- Implementation Patterns
- LLM-as-Judge Reference
- Evaluation Framework Reference
- Harness Pattern Reference
- Sandbox Architecture Reference
- KV Cache Compaction Reference
- Pipeline Architecture Reference
- Tool Contract Reference
- art.ts

## God Nodes (most connected - your core abstractions)
1. `pageHead()` - 23 edges
2. `compilerOptions` - 22 edges
3. `@tanstack/react-router` - 21 edges
4. `Button` - 20 edges
5. `CatalogPage()` - 18 edges
6. `useStore()` - 14 edges
7. `react` - 14 edges
8. `money()` - 13 edges
9. `CartPage()` - 11 edges
10. `GameImage()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `Page()` --calls--> `CartPage()`  [EXTRACTED]
  vyra-store/src/routes/cart.tsx → vyra-store/src/components/store/cart-page.tsx
- `Page()` --calls--> `CatalogPage()`  [EXTRACTED]
  vyra-store/src/routes/offers.tsx → vyra-store/src/components/store/catalog-page.tsx
- `Page()` --calls--> `CatalogPage()`  [EXTRACTED]
  vyra-store/src/routes/pc.tsx → vyra-store/src/components/store/catalog-page.tsx
- `Page()` --calls--> `CatalogPage()`  [EXTRACTED]
  vyra-store/src/routes/playstation.tsx → vyra-store/src/components/store/catalog-page.tsx
- `Page()` --calls--> `CatalogPage()`  [EXTRACTED]
  vyra-store/src/routes/wishlist.tsx → vyra-store/src/components/store/catalog-page.tsx

## Import Cycles
- None detected.

## Communities (58 total, 5 thin omitted)

### Community 0 - "catalog.ts"
Cohesion: 0.08
Nodes (55): @fortawesome/free-solid-svg-icons, @fortawesome/react-fontawesome, react, @tanstack/react-router, CartPage(), CatalogPage(), GameAbout(), GameCard (+47 more)

### Community 1 - "routeTree.gen.ts"
Cohesion: 0.07
Nodes (40): FormPage(), pageHead(), getRouter(), Route, Page(), Route, Route, Route (+32 more)

### Community 2 - "Core Rules"
Cohesion: 0.07
Nodes (28): Algorithm Explanation, Anti-Pattern 1: Telegraphic Ambiguity, Anti-Pattern 2: Over-Compression, Anti-Pattern 3: Information Addition, Anti-Patterns, Caveman Compression Specification v1.0, Conditionals, Core Rules (+20 more)

### Community 3 - "dependencies"
Cohesion: 0.07
Nodes (29): class-variance-authority, @fortawesome/fontawesome-svg-core, @fortawesome/free-brands-svg-icons, @fortawesome/free-regular-svg-icons, @radix-ui/react-dialog, react-dom, tailwind-merge, tailwindcss (+21 more)

### Community 4 - "server.ts"
Cohesion: 0.13
Nodes (16): @tanstack/react-start, @tanstack/react-start@1.168.61, consumeLastCapturedError(), describeError(), describeStatus(), originalConsoleError, safeStringify(), renderErrorPage() (+8 more)

### Community 5 - "compilerOptions"
Cohesion: 0.08
Nodes (23): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, jsx, lib, module, moduleResolution, noEmit (+15 more)

### Community 6 - "devDependencies"
Cohesion: 0.10
Nodes (21): eslint, eslint-config-prettier, nitro, prettier, sharp, @types/node, @types/react, @types/react-dom (+13 more)

### Community 7 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 8 - "__root.tsx"
Cohesion: 0.15
Nodes (10): sonner, sonner@^2.0.7, StoreProvider(), describeThrown(), LovableErrorOptions, LovableEvents, reportLovableError(), Window (+2 more)

### Community 9 - "package.json"
Cohesion: 0.13
Nodes (14): clsx, jsdom, @radix-ui/react-slot, @testing-library/react, vite, clsx@^2.1.1, @radix-ui/react-slot@^1.2.4, jsdom@^20.0.3 (+6 more)

### Community 10 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js, eslint-plugin-prettier, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, typescript-eslint, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6 (+4 more)

### Community 11 - "Project rules"
Cohesion: 0.20
Nodes (9): Before you write, Caveman compression rules, Caveman skill (default), Context Management skills (default), Graphify skill (default), Ponytail, lazy senior dev mode, Ponytail skill (default), Project rules (+1 more)

### Community 12 - "Ponytail Help"
Cohesion: 0.22
Nodes (8): Band (Claude Code), Configure Default Mode, Deactivate, Levels, More, Ponytail Help, Skills, Update

### Community 13 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, build:dev, dev, format, lint, preview, test (+1 more)

### Community 14 - "vitest"
Cohesion: 0.33
Nodes (4): @vitejs/plugin-react, vitest, @vitejs/plugin-react@^5.2.0, vitest@^4.1.12

### Community 15 - "Attention Mechanics Deep Dive"
Cohesion: 0.15
Nodes (12): Attention Mechanics Deep Dive, Cross-Model Consistency, Effective vs. Raw Context Capacity, Estimated Effective Capacities, Experimental Evidence, Factors Reducing Effective Capacity, Multi-Needle-in-a-Haystack Tests, Practical Implications (+4 more)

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

### Community 28 - "Advanced Evaluation: LLM-as-a-Judge Techniques"
Cohesion: 0.17
Nodes (11): Advanced Evaluation: LLM-as-a-Judge Techniques, Bias Mitigation, Core Concepts, Detailed Topics, Direct Scoring, Evaluator Reliability, Gotchas, Integration (+3 more)

### Community 29 - "Context Compression Strategies"
Cohesion: 0.17
Nodes (11): Compaction Triggers, Compression Quality Verification, Context Compression Strategies, Core Concepts, Detailed Topics, Gotchas, Handoff Summaries, Hierarchical Summarization (+3 more)

### Community 30 - "Context Degradation Patterns"
Cohesion: 0.17
Nodes (11): Context Clash: Conflict Resolution Protocols, Context Confusion: Task Isolation, Context Degradation Patterns, Context Distraction: Curation Over Accumulation, Context Poisoning: Prevention and Recovery, Core Concepts, Detailed Topics, Gotchas (+3 more)

### Community 31 - "Context Optimization Techniques"
Cohesion: 0.17
Nodes (11): Budget Allocation, Context Optimization Techniques, Context Partitioning, Core Concepts, Detailed Topics, Format Optimization, Gotchas, Integration (+3 more)

### Community 32 - "Detailed Topics"
Cohesion: 0.17
Nodes (11): Core Concepts, Detailed Topics, Dynamic Context Discovery, Filesystem-Based Context Management, Gotchas, Integration, Plan Persistence, Scratch Pad Pattern (+3 more)

### Community 33 - "Detailed Topics"
Cohesion: 0.17
Nodes (11): Core Concepts, Detailed Topics, Gotchas, Harness Engineering for Autonomous Agents, Human Approval Boundaries, Integration, Locked Metrics, Novelty Gates (+3 more)

### Community 34 - "Detailed Topics"
Cohesion: 0.17
Nodes (11): Core Concepts, Detailed Topics, Entity Tracking, File-System-as-Memory Pattern, Gotchas, Integration, Knowledge Graph Memory, Memory Selection Guide (+3 more)

### Community 35 - "Detailed Topics"
Cohesion: 0.17
Nodes (11): Batch Processing, Core Concepts, Cost Estimation, Detailed Topics, Gotchas, Integration, LLM Project Development, Pipeline Architecture (+3 more)

### Community 36 - "Detailed Topics"
Cohesion: 0.17
Nodes (11): Architectural Reduction, Core Concepts, Detailed Topics, Error Design, Gotchas, Integration, MCP Server Design, The Consolidation Principle (+3 more)

### Community 37 - "BDI Mental State Modeling"
Cohesion: 0.18
Nodes (10): BDI Mental State Modeling, Core Concepts, Detailed Topics, Explainable Decision Traces, From Context to Mental States, Gotchas, Integration, Plan Libraries (+2 more)

### Community 38 - "Context Engineering Fundamentals"
Cohesion: 0.18
Nodes (10): Attention Mechanics and the U-Curve, Context Engineering Fundamentals, Core Concepts, Detailed Topics, Gotchas, Integration, References, The Anatomy of Context (+2 more)

### Community 39 - "Evaluation Frameworks for Agent Systems"
Cohesion: 0.18
Nodes (10): Core Concepts, Detailed Topics, Deterministic Evaluation, Evaluation Frameworks for Agent Systems, Evaluation Pipeline Architecture, Gotchas, Integration, Metric Design (+2 more)

### Community 40 - "Hosted Agent Infrastructure"
Cohesion: 0.18
Nodes (10): Core Concepts, Detailed Topics, Gotchas, Hosted Agent Infrastructure, Integration, Pre-Built Environment Images, Self-Spawning Patterns, Session Persistence (+2 more)

### Community 41 - "Latent Briefing via KV Cache Compaction"
Cohesion: 0.20
Nodes (9): Core Concepts, Detailed Topics, Gotchas, Integration, KV Cache Compaction, Latent Briefing via KV Cache Compaction, Prefix Construction, When to Activate (+1 more)

### Community 42 - "Multi-Agent Architecture Patterns"
Cohesion: 0.20
Nodes (9): Architectural Patterns, Coordination Protocols, Core Concepts, Detailed Topics, Gotchas, Integration, Multi-Agent Architecture Patterns, When to Activate (+1 more)

### Community 43 - "Detailed Detection Checklists"
Cohesion: 0.22
Nodes (8): Clash Checklist, Confusion Checklist, Degradation Pattern Reference, Detailed Detection Checklists, Distraction Checklist, Lost-in-Middle Checklist, Pattern Taxonomy, Poisoning Checklist

### Community 44 - "Pattern Catalog"
Cohesion: 0.22
Nodes (8): 1. Scratch Pad (Working Memory Extension), 2. Plan File (Task Orchestration), 3. Knowledge Directory (Structured Reference), 4. Tool Output Archive (Offloaded Results), 5. Communication Channel (Agent-to-Agent), Discovery Primitives, Filesystem Context Patterns Reference, Pattern Catalog

### Community 45 - "BDI Ontology Reference"
Cohesion: 0.25
Nodes (7): BDI Ontology Reference, BDI Reasoning Cycle, Belief Structure, Core BDI Components, Desire Structure, Intention Structure, RDF-to-BDI Mapping

### Community 46 - "Coordination Protocol Templates"
Cohesion: 0.25
Nodes (7): Coordination Protocol Templates, Hierarchical Protocol, Multi-Agent Coordination Protocols, Pattern Selection Decision Tree, Supervisor Protocol, Swarm Protocol, Token Cost Benchmarks

### Community 47 - "Compression Strategy Reference"
Cohesion: 0.29
Nodes (6): Agent-to-Agent Handoff, Compression Quality Metrics, Compression Strategy Reference, Handoff Summary Templates, Session-to-Session Handoff, Strategy Comparison Matrix

### Community 48 - "Budget Allocation Templates"
Cohesion: 0.33
Nodes (5): Budget Allocation Templates, Chat Agent (128K context), Optimization Techniques Reference, Research Agent (200K context), Technique Comparison

### Community 49 - "Implementation Patterns"
Cohesion: 0.33
Nodes (5): Architecture Decision Matrix, Implementation Patterns, Memory Architecture Reference, Memory Lifecycle, Tiered Memory Architecture

### Community 50 - "LLM-as-Judge Reference"
Cohesion: 0.40
Nodes (4): Evaluator Bias Taxonomy, LLM-as-Judge Reference, Reliability Measurement, Rubric Design Template

### Community 51 - "Evaluation Framework Reference"
Cohesion: 0.40
Nodes (4): Common Evaluation Pitfalls, Evaluation Framework Reference, Evaluation Layer Stack, Regression Test Fixture Format

### Community 52 - "Harness Pattern Reference"
Cohesion: 0.40
Nodes (4): Approval Boundary Framework, Harness Component Checklist, Harness Pattern Reference, Logging Schema

### Community 53 - "Sandbox Architecture Reference"
Cohesion: 0.40
Nodes (4): Resource Limits Template, Sandbox Architecture Reference, Sandbox Lifecycle States, Security Considerations

### Community 54 - "KV Cache Compaction Reference"
Cohesion: 0.40
Nodes (4): Compaction Quality Metrics, Comparison with Text-Based Alternatives, KV Cache Compaction Reference, When Latent Briefing is Feasible

### Community 55 - "Pipeline Architecture Reference"
Cohesion: 0.40
Nodes (4): Cost Estimation Formula, Pipeline Architecture Reference, Pipeline Selection Guide, Task-Model Fit Scorecard

### Community 56 - "Tool Contract Reference"
Cohesion: 0.40
Nodes (4): Error Response Template, Naming Convention Guide, Tool Contract Reference, Tool Description Checklist

### Community 57 - "art.ts"
Cohesion: 0.40
Nodes (4): ArtEntry, artFor(), ArtSource, buildSrcSet()

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `catalog.ts` to `__root.tsx`, `package.json`, `dependencies`, `routeTree.gen.ts`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `catalog.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07591553060678963 - nodes in this community are weakly interconnected._
- **Why does `devDependencies` connect `devDependencies` to `package.json`, `eslint.config.js`, `vitest`, `@lovable.dev/vite-tanstack-config`, `@testing-library/jest-dom`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06567992599444958 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-start` connect `server.ts` to `package.json`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `Core Rules` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._