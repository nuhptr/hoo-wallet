# Project Rules & Guidelines (`agents.md`)

## Tech Stack

- **Framework**: Astro 7 (static output) + TypeScript 6 (`astro/tsconfigs/strict`)
- **Runtime**: Node.js `>=26.0.0`, Bun (`bun install`, `bun run dev`, `bun run check`, `bun run build`)
- **Styling**: Tailwind CSS v4 via `@tailwindcss/vite` + Prettier (`prettier-plugin-astro`, `prettier-plugin-tailwindcss`)
- **Typography**: `Manrope` (Google Fonts, mapped to `--font-sans` in `@theme`)
- **Navigation**: `astro-navbar` (`<Astronav>`, `<MenuItems>`, `<MenuIcon>`, `<OpenIcon>`, `<CloseIcon>`)
- **Environment**: Varlock (`.env.schema` with `@env-spec` decorators)

## Architecture: MVP + SOLID

Keep `src/` flat and cleanly separated into 6 cohesive directories:

```text
src/
├── models/       # Pure TypeScript domain interfaces & repository port contracts (ILandingRepository)
├── data/         # Concrete datasets & repository implementations (StaticLandingRepository)
├── presenters/   # Presenter classes & factories (LandingPresenter) shaping narrow view slices
├── views/        # Passive presentational Astro UI (layouts/, components/, sections/)
├── styles/       # Compact functionality-based Tailwind CSS v4 stylesheets
└── pages/        # Thin composition root binding Presenters to passive Views
```

- **Path Aliases** (in `tsconfig.json`, without deprecated `baseUrl`):
    - `@data/*` -> `./src/data/*`
    - `@models/*` -> `./src/models/*`
    - `@presenters/*` -> `./src/presenters/*`
    - `@views/*` -> `./src/views/*`
    - `@styles/*` -> `./src/styles/*`
- **SOLID Rules**:
    - **SRP**: Keep models, data repositories, presenters, views, and styles strictly separated. Views never hardcode domain datasets.
    - **OCP**: Extend reusable views (`SplitSection`, `ActionButton`, `AmbientGlow`) via props and slots.
    - **LSP**: Polymorphic components (`ActionButton`) and `ILandingRepository` implementations remain safely substitutable.
    - **ISP**: Pass only the minimal typed presentation slice each section/component needs.
    - **DIP**: `LandingPresenter` depends on `ILandingRepository`, never on raw datasets directly.

## Code Quality & Readability

- Keep every hand-written source file `<= 100` lines (strict ceiling `< 120` lines).
- Zero single-character or abbreviated variable/parameter names (no `vm`, `e`, `i`, `idx`, `cfg`, `msg`, `val`, `err`).
- Document every exported interface, class, method, function, component, and Astro frontmatter with `/** ... */` JSDoc comments explaining its use-case.

## Styling, Performance & Security

- **Tailwind CSS v4**: Use `@theme` tokens and canonical utilities (zero `canonicalSuggestion` warnings).
- **LCP & Below-the-Fold Media**: Hero/LCP images use `loading="eager" fetchpriority="high"` with explicit `width`/`height`; below-the-fold images use `loading="lazy" decoding="async"` with explicit `width`/`height`.
- **Content Visibility**: Apply `@utility section-defer` (`content-visibility: auto; contain-intrinsic-size: auto 600px;`) to below-the-fold sections.
- **Security**: Maintain OWASP security headers in `vercel.json`, AI crawler disallow rules in `public/robots.txt`, and run `bun run security:audit`.

## Verification

```sh
bun run format:check && bun run check && bun run build
```

Ensure **0 errors, 0 warnings, and 0 hints** from `astro check` and `tsc --noEmit`.
