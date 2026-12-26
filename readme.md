# hoo-wallet

Modern fintech landing page built with **Astro 7**, **Tailwind CSS v4**, and a **Model-View-Presenter (MVP) + SOLID** architecture. Designed for zero-CLS rendering, fast Largest Contentful Paint (LCP), deferred below-the-fold rendering via `content-visibility: auto`, and OWASP-hardened static deployment on Vercel.

## Architecture (MVP + SOLID)

| Layer         | Directory         | Responsibility                                                                                                                 |
| :------------ | :---------------- | :----------------------------------------------------------------------------------------------------------------------------- |
| **Model**     | `src/models/`     | Pure TypeScript domain interfaces (`common`, `sections`, `social`) and the `ILandingRepository` port contract (ISP / DIP).     |
| **Data**      | `src/data/`       | Concrete domain datasets split into focused modules and `StaticLandingRepository` implementing `ILandingRepository`.           |
| **Presenter** | `src/presenters/` | `LandingPresenter` & `createLandingPresenter()` transforming repository snapshots into narrow, view-ready presentation slices. |
| **View**      | `src/views/`      | Passive Astro layouts, reusable UI components, and page sections consuming typed slices without domain coupling.               |
| **Styles**    | `src/styles/`     | Tailwind CSS v4 `@theme` design tokens, `@utility section-defer`, ambient glow utilities, and component presets.               |
| **Pages**     | `src/pages/`      | Thin composition root wiring `LandingPresenter` slices into passive Astro Views.                                               |

## Prerequisites

- **Node.js** `>=26.0.0`
- **Bun** (package manager and script runner)

## Commands

| Command                  | Action                                                          |
| :----------------------- | :-------------------------------------------------------------- |
| `bun install`            | Install project dependencies                                    |
| `bun run dev`            | Start local Astro development server                            |
| `bun run check`          | Run `astro check` and `tsc --noEmit` strict typechecking        |
| `bun run format`         | Format codebase with Prettier (`astro` + `tailwindcss` plugins) |
| `bun run format:check`   | Verify Prettier formatting without writing changes              |
| `bun run build`          | Typecheck and build production static output to `dist/`         |
| `bun run preview`        | Preview the production build locally                            |
| `bun run security:audit` | Audit dependencies for known vulnerabilities via `bun audit`    |
