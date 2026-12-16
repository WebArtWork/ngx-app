# ngx-app: agent guide

One Angular 22 site that demonstrates and tests every `@wawjs/ngx-*` package: a page per package plus
its API docs. Live at `https://ngx-app.webart.work`. It replaces the 14 `*-app` demo projects that used
to live in `ngx-packages` (moved on 2026-12-13, plan `../plans/ngx-packages-releases.md`).

Read first: `../../AGENTS.md` (workspace), `../../app/AGENTS.md` (App ITKP rules), `../AGENTS.md`
(ngx family). The packages themselves: `../ngx-packages/AGENTS.md` and each package's `AI.md`.

## Kind

A **site** (App ITKP rules, section 1): every page is prerendered at build time (`outputMode: static`),
so the SSR safety of the packages is tested the way consumers use them. Browser-only work stays
guarded. Never published to npm (`private: true`).

## Packages come from npm

`package.json` depends on **published** `@wawjs/ngx-*` versions, exact, never on a local path, `dist`
folder or `file:` link. That is the point of the app: it shows what an app gets from npm.

- After a release of `ngx-packages`, bump the versions here (`npm install @wawjs/ngx-<name>@<version>`)
  and check the page of each bumped package.
- To try an unreleased change, install the pkg.pr.new preview build that the `ngx-packages` pull request
  links (`npm install https://pkg.pr.new/...`), check it, then restore the published version. Never
  commit a preview URL. Say in that pull request that the change was checked here.
- `tools/package-versions.mjs` writes the installed versions to `src/data/packages/versions.json`
  before `start` and `build`; the home page shows them. Commit the file when versions change.

## Layout

```text
src/app/
  app.routes.ts              home + one route per package, built from the registry
  app.routes.server.ts       prerender rules, including every docs page (getPrerenderParams)
  app.config.ts              providers of all packages, configured once
  feature/packages/          the registry: packages.data.ts (name, label, description, docs loader)
  feature/docs/              docs.interface.ts, the shape of a docs entry
  feature/translate-firebase memory-firestore.ts, an in-memory Firestore for the demo
  layouts/topbar/            brand, package navigation, language and theme switches
  pages/home/                the package list with versions and links
  pages/<package>/           <package>.component.* (the demo) and <package>.docs.ts (API docs)
  shared/service-detail/     the API docs page of any package (/<package>/services/<slug>)
  shared/package-landing/    styles shared by the package demo pages
public/i18n/<lang>.json      translations (en, ua); public/i18n/extra/ is used by the translate-firebase demo
```

Routes: `/` home, `/<package>` demo, `/<package>/services/<slug>` docs. `translate-firebase` loads the
editor page that ships in `@wawjs/ngx-translate-firebase`.

## Adding a package

1. Add it to `package.json` (published version) and to `packages` in
   `src/app/feature/packages/packages.data.ts`.
2. Add `src/app/pages/<slug>/<slug>.component.*` (and `<slug>.docs.ts` if it has API docs), and the
   loader in `pages` in `app.routes.ts`.
3. Register its provider in `app.config.ts` if it has one.
4. `npm test`, `npm run build`, check the page at 375 px and desktop width.

## Code

App ITKP and ngx rules: standalone components, signals, `inject()`, native control flow, no explicit
`changeDetection`, tabs (`.prettierrc`, `.editorconfig`). The moved demo pages keep their own SCSS and
CSS variables (`src/styles.scss`); `--c-*` tokens there are mapped for the ngx-ui controls. Tailwind is
not used yet (the moved pages predate it); new pages may use plain SCSS with the same variables.

Workarounds for package gaps found here (2026-12-13), each with a comment where it lives; remove
them once the package is fixed and released:

- `app.component.ts`: injects `MetaService` at startup, because ngx-core applies route meta
  (`applyFromRoutes`) only once the service exists; and writes the canonical link itself, because
  `MetaService.setLink()` runs only in the browser and prerendered pages would have none.
- `styles.scss` (token block): `--c-text` and `--c-text-strong` are aliases for `@wawjs/ngx-feedback` 22.2.0,
  which reads them although ngx-ui only defines `--c-text-primary`. Without them its text fell back to dark
  gray on the dark panel (2026-12-16). Also maps `--c-on-primary`, `--c-danger`, `--ff-base`, `--sp-5`,
  `--sp-8` and `--shadow-lg`. Remove the two aliases once the package uses `--c-text-primary`.
- `pages/ui/ui.component.scss`: lets `.wmenubar` wrap; ngx-ui's menubar overflows a 375 px screen.

Feedback: `@wawjs/ngx-feedback` is live on every page (`<ngx-feedback />` in `app.component.ts`, the
Feedback button in the top bar, `Alt+Shift+F`). It writes real sessions and messages to the webart-work
Firebase project under the `ngx-app` project of the webart-work MCP (`FEEDBACK_PROJECT_ID` in
`app.config.ts`); read them with `list_feedback`. Never point it at another project id to test: use
your own Firebase project for that.

Known gaps: the map page needs the Google Maps JavaScript API script and a key, which the old demo did
not load either; ngx-http's NetworkService pings `it.webart.work/status`, which blocks cross-origin
requests from this site.

`npm run build` also writes `sitemap.xml` and `robots.txt` from the prerendered routes
(`tools/seo.mjs`).

## Checks before a commit

`npm test` (Vitest) and `npm run build` pass; the changed pages are checked in a browser at 375 px and
at desktop width, with no horizontal scroll, in light and dark mode. Every package widget that draws its
own surface (the feedback panel, modals, menus) is opened in both modes: text must be readable
(WCAG AA, 4.5:1). A package that reads a token the app does not define falls back to a light-theme
color, so grep the package CSS for `var(--` names after each bump and map the missing ones in
`styles.scss`. Local preview: `ngx-app` in `../.claude/launch.json`
(port 4345).

## Deploy

`.github/workflows/deploy.yml`: pull requests test and build; pushes to `master` deploy
`dist/app/browser` to GitHub Pages with `actions/upload-pages-artifact` and `actions/deploy-pages` (no
SSH key secret). The custom domain is set in the repository's Pages settings and in `public/CNAME`;
DNS for `ngx-app.webart.work` is a CNAME to `webartwork.github.io` (owner).

## Git

Branch `master`, conventional commit messages, no Co-Authored-By or other AI attribution. Never commit
`node_modules`, `dist`, `.angular` or `.claude/settings.local.json`.
