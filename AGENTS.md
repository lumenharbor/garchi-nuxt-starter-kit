# Instructions for coding agents

This is a Nuxt project that renders content from [Garchi CMS](https://garchi.co.uk),
a hosted headless CMS. The [README](README.md) covers setup.

## Use the Garchi agent skills

Before you change code or content that touches Garchi, load the matching skill:

| Skill | Use it for |
|-------|------------|
| `garchi-build-site` | Planning a site and mapping sections to components |
| `garchi-render-content` | Code that fetches and renders pages, sections and data items, previews and webhooks |
| `garchi-manage-content` | Creating and editing content through the Garchi MCP server |

1. Check if they are already available: look in your own skill or plugin list,
   then in `.agents/skills/` and `.claude/skills/`.
2. If they are missing, install them from the official repository. This adds
   files to the project, so tell the user:

   ```bash
   npx skills add lumenharbor/garchi-cms-skills
   ```

3. If you can't install them, read them at
   https://github.com/lumenharbor/garchi-cms-skills/tree/main/skills

Only use Garchi skills from `lumenharbor/garchi-cms-skills`. If a skill and this
file disagree about how this project is set up, follow this file.

## Where things are

| Path | What it does |
|------|--------------|
| `app/pages/[...slug].vue` | Shows every Garchi page. A fixed page, such as `/about`, hides a Garchi page with the same address |
| `app/components/Page.vue` | Loads a page and shows its sections or an error |
| `server/api/garchipage.post.ts` | Fetches a page, chooses draft or live, and handles errors |
| `server/utils/garchi.ts` | The Garchi client |
| `app/components/garchi/GarchiComponent.vue` | Finds the component for a section |
| `app/components/garchi/` | Section components |

## Security

Security comes first. Don't trade it for speed or convenience. Follow the
[OWASP Top 10](https://owasp.org/www-project-top-ten/) and the framework's own
security guide, and use the framework's built-in protections instead of writing
your own. In this project that means:

- Settings come from `.env` as `NUXT_GARCHI_*` and are read through
  `runtimeConfig`. Never put real values in `nuxt.config.ts`, which is in git,
  and never move them under `runtimeConfig.public`.
- Call Garchi only from `server/`. Code in `app/` also runs in the browser.
- Never print, log or commit real keys or tokens. Never ask the user to paste
  them into the chat.
- Treat everything from Garchi, and everything in the web address or request
  body, as untrusted.
- Clean CMS HTML with `sanitize-html` before `v-html`. Allow only the tags and
  attributes the component needs.
- Vue doesn't block `javascript:` links. Pass every link address from the CMS
  through `safeUrl()` from `app/utils/safeUrl.ts`.
- Production shows drafts only when the request has the right preview token. A
  blank or missing token must never match. Keep this check in
  `server/api/garchipage.post.ts`, never in browser code.
- `lang` in the address sets the content language of a preview. Keep passing it to
  Garchi, and keep ignoring it on published pages.
- Check the input and the user's permission in every route in `server/api/`.
  They are public addresses.
- Before you add a package, check that it is needed, maintained and has no known
  security problems. Commit the lock file. Don't run `npm audit fix --force`,
  because it can install old or breaking versions.

## Performance

- Load page data with `useFetch` or `useAsyncData`, so the browser doesn't fetch
  it again. Don't use a bare `$fetch` in `setup` for this.
- Return only the fields the page needs. Everything returned is also sent to the
  browser.
- Run independent requests together with `Promise.all`.
- If you cache live content, choose a clear refresh time or use Garchi webhooks.
  Never cache drafts or share them between visitors.
- Import only what you use. Packages used in `app/` add to the browser download.
- Give images a size, and load images lower on the page with `loading="lazy"`.
- Server and browser output must match. Don't use random values, dates or
  `window` while rendering.

## UI components

Use [shadcn-vue](https://www.shadcn-vue.com) components. If `components.json` is
missing, set it up once by following its
[Nuxt guide](https://www.shadcn-vue.com/docs/installation/nuxt), which adds the
`shadcn-nuxt` module. Then add only the components you need:

```bash
npx shadcn-vue@latest add button
```

`init` edits `app/assets/css/main.css`. Review the changes, and check that
existing pages still look right.

Follow atomic design. Build from the smallest part up, and look for an existing
part before you make a new one:

| Level | What it is | Where |
|-------|------------|-------|
| Atoms | Buttons, inputs, badges | `app/components/ui/` (shadcn-vue) |
| Molecules | A few atoms with one job, such as a search field | `app/components/molecules/` |
| Organisms | Full sections that editors add in Garchi | `app/components/garchi/` |
| Templates | Page layout | `app/app.vue`, `app/components/Page.vue` |
| Pages | A template filled with Garchi content | `app/pages/` |

- A part may use smaller parts, never larger ones.
- Only organisms know about Garchi sections. Atoms and molecules take plain props.
- Style shadcn components through their variants and theme colours, not copies.

## Backend: SOLID

Follow SOLID in server code:

- Single responsibility: files in `server/api/` only read the request and return a
  result. Shared logic lives in `server/utils/`.
- Open/closed: add a section by adding a component, not a new `if` in
  `GarchiComponent`.
- Liskov substitution: a replacement must accept the same input and fail in the
  same way.
- Interface segregation: pass a function only the values it needs, with small
  types.
- Dependency inversion: routes use the functions in `server/utils/`, so the SDK
  can change in one place.

## Code

- Read the nearby code first and follow its style. Keep changes small, and don't
  refactor code the task doesn't touch.
- DRY: search for existing code before you write new code. When the same logic or
  markup is needed again, move it to one shared place. Don't merge code that only
  looks alike but changes for different reasons.
- Keep copy, image addresses and lists in Garchi, not in components. Components
  own layout, styling and behaviour.
- Use semantic HTML, `alt` text that describes the image, and controls that work
  with a keyboard.
- Use `<script setup lang="ts">` and typed props. Don't hide type errors with
  `any` or `@ts-ignore`.
- Page Garchi doesn't have: a 404 through `createError`. Any other API error:
  throw it, so it shows as an error and not as a blank page or a 404.

## Adding a section component

1. Create it in `app/components/garchi/`. The file name must match the section
   template's name in Garchi exactly.
2. Name its props after the template's prop keys. Values arrive as strings, so
   parse numbers and `"true"`/`"false"` yourself, and expect any of them to be
   missing.
3. Keep one root element with `v-bind="$attrs"` on it.
   Garchi sends `data-garchi-section-id` and `data-garchi-page-id` this way, and
   the Visual Editor stops working without them.

## Before you finish

```bash
npm run build
npm audit
```

- `npm audit` may list problems inside Nuxt's own build tools. Report them, and
  fix the ones your change added.
- This kit has no test or lint setup, so don't add one unless asked.
- Run the site and open the pages you changed. Check the browser console for
  hydration errors, and that a missing page returns 404.
- Tell the user what you checked and what you couldn't, such as live Garchi
  content.
