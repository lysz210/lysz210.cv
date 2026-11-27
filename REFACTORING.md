replace all the pages into a single vertical cv page to expose as federation module

create a second component with the

Here is the complete refactoring blueprint and bill of materials to migrate **`lysz210.cv`** from Nuxt + Vuetify + Lambda into a standalone, composable **Vite + Vue 3 + `shadcn-vue` + Module Federation** remote deployed on AWS S3 and CloudFront.

---

### 1. Refactoring Summary: Before vs. After

| Layer                 | Before (`lysz210.cv` on Nuxt)                                                 | After (`lysz210.cv` on Vite MFE)                                                                                         |
| --------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **Runtime & Bundler** | Nuxt 3/4 SSR/SSG + Nitro server directory (`server/`)                         | Plain **Vite + Vue 3 SPA** (`index.html` + `src/main.ts`) with `@module-federation/vite`                                 |
| **Host Integration**  | `<iframe>` inside `lysz210.me`                                                | Native runtime Module Federation (`remoteEntry.js`) sharing `vue` & `pinia` singletons                                   |
| **UI & Styling**      | Vuetify 3 (`app/plugins/vuetify.ts`) — Material Design                        | **`shadcn-vue` + Tailwind CSS v4** — clean, flat VitePress-like aesthetic; zero runtime UI library lock-in               |
| **Data & Backend**    | Nuxt `useFetch` + separate **AWS Lambda** for social links & CV download URLs | Standard browser `fetch()` inside Pinia (`useMeStore`) + **headless `./profileService` export** (retires the AWS Lambda) |
| **Exposed Surface**   | Whole app via URL                                                             | Two granular federated modules:<br>                                                                                      |

<br>1. `./CvPage` (UI component accepting `:locale` prop)<br>

<br>2. `./profileService` (data functions `getSocialLinks()` & `getCvDownloadUrl(locale)`) |
| **i18n** | `@nuxtjs/i18n` with `i18n/lang/en.yaml` & `it.yaml` | `vue-i18n` + `@intlify/unplugin-vue-i18n` loading the exact same `.yaml` files, synced via Host prop |

---

### 2. Code Migration Checklist (`lysz210.cv`)

1. **Flatten Directory Structure:**

- Move `app/pages/*`, `app/components/*`, `app/stores/*`, and `i18n/*` under `src/`.
- Delete `nuxt.config.ts`, `vue-i18n.config.ts`, `app/plugins/vuetify.ts`, and `server/` (unless `server/` only held the Lambda handlers you are retiring).

2. **Replace Nuxt Auto-Imports with Explicit Imports:**

- In `src/stores/me.ts`, add explicit `import { ref, type Ref } from 'vue'`, `import { defineStore } from 'pinia'`, and replace `useFetch(path, { baseURL: profileURL })` with `fetch(`${profileURL}${path}`).then(r => r.json())`.

3. **Create the Two Federated Entry Modules (`src/exports/`):**

- **`src/exports/CvPageEntry.vue`**: Accepts `defineProps<{ locale?: 'en' | 'it' }>()`, ensures `vue-i18n` is initialized, watches `props.locale` to switch `en.yaml` / `it.yaml`, triggers `meStore.fetchAll()`, and renders your `shadcn-vue`-styled CV layout.
- **`src/exports/profile-service.ts`**: Exports `getSocialLinks()` (fetching from `[https://lysz210.github.io/profile/](https://lysz210.github.io/profile/)...`) and `getCvDownloadUrl(locale)` so the Host can render its own navbar icons and download button without an AWS Lambda.

4. **Keep Standalone Mode Working (`src/main.ts`):**

- Keep `index.html` + `src/main.ts` mounting `App.vue` with `vue-router` so `cv.lysz210.me` still works as an independent standalone website.

---

### 3. Bill of Materials (BOM)

#### A. NPM Packages (`lysz210.cv` — `pnpm`)

- **Core Runtime (`dependencies`):**
- `vue` (`^3.5.x`) — Core UI framework (shared singleton)
- `vue-router` (`^4.x`) — Standalone & sub-route navigation
- `pinia` (`^3.x`) — State management for `useMeStore` (shared singleton)
- `vue-i18n` (`^11.x`) — Runtime localization (`en` / `it`)
- `lucide-vue-next` — Clean icon set used by `shadcn-vue`
- `clsx` + `tailwind-merge` + `class-variance-authority` — Installed automatically by `shadcn-vue` CLI

- **Build, Styling & MFE Tooling (`devDependencies`):**
- `vite` (`^6.x` or `^8.x`) + `@vitejs/plugin-vue` — SPA bundler
- `@module-federation/vite` (`^1.23.11`) — Emits `remoteEntry.js` and negotiates shared singletons
- `@module-federation/enhanced` (`^2.9.3`) — Runtime `registerRemotes` / `loadRemote` (needed in Host; useful in Child if consuming remotes)
- `tailwindcss` (`^4.x`) + `@tailwindcss/vite` — Zero-PostCSS Tailwind v4 integration
- `@intlify/unplugin-vue-i18n` — Compiles your existing `en.yaml` and `it.yaml` files at build time
- `typescript` + `vue-tsc` + `@types/node` — Type checking and Vite path alias resolution (`@/*`)

- **CLI Tools (run via `pnpm dlx`, not installed as permanent deps):**
- `pnpm dlx shadcn-vue@latest init` & `add button card badge separator tabs` — Copies component source files directly into `src/components/ui/`

#### B. Packages to Remove from `lysz210.cv`

- `nuxt`, `@nuxt/content`, `@nuxtjs/i18n`, `vuetify`, `vite-plugin-vuetify`, `@mdi/font`

#### C. AWS Infrastructure Bill of Materials (S3 + CloudFront)

- **1× S3 Bucket** (`lysz210-platform-bucket`, private with Origin Access Control):
- `/host/*` — Host shell build output
- `/remotes/cv/*` — `lysz210.cv` build output (`remoteEntry.js`, `mf-manifest.json`, hashed JS/CSS chunks)

- **1× CloudFront Distribution** (`lysz210.me`):
- **Behavior 1 (`/remotes/cv/*`):** Points to S3 `/remotes/cv` prefix.
- **Behavior 2 (`Default *`):** Points to S3 `/host` prefix with SPA fallback (`403`/`404` -> `/index.html` with HTTP `200`).
- **Cache Policies:**
- `remoteEntry.js` & `mf-manifest.json`: `Cache-Control: no-cache, must-revalidate` (instant remote updates without CloudFront invalidations).
- Hashed assets (`/assets/*`): `Cache-Control: public, max-age=31536000, immutable`.

- **Retired AWS Resources (Cost Savings):**
- **0× AWS Lambda functions** & **0× API Gateway / Function URLs** (replaced entirely by the federated `./profileService` module).
