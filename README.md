# Garchi CMS — Nuxt Starter Kit

A Nuxt starter kit for [Garchi CMS](https://garchi.co.uk), a cloud-based
headless CMS with a full-write MCP server. Clone it, add an API key, and you
have a Nuxt app rendering content from Garchi — with the option of letting
an AI agent author that content for you.

Use it as the base for a new project, or as a reference for wiring Garchi into
an existing one.

## Requirements

- Node.js 22.22.3+, 24.15+ or 26+
- A free Garchi account — [sign up](https://garchi.co.uk)

## Quick start

```bash
git clone https://github.com/lumenharbor/garchi-nuxt-starter-kit.git
cd garchi-nuxt-starter-kit
npm install
```

Copy the example env file and add your Garchi credentials to `.env`:

```bash
cp .env.example .env
```

```env
NUXT_GARCHI_API_KEY=your_api_key
NUXT_GARCHI_PREVIEW_TOKEN=
NUXT_GARCHI_SPACE_UID=your_space_uid
```

| Key | Where to find it |
|-----|------------------|
| `NUXT_GARCHI_API_KEY` | Dashboard → Settings → API Keys |
| `NUXT_GARCHI_SPACE_UID` | Dashboard → your space |
| `NUXT_GARCHI_PREVIEW_TOKEN` | Dashboard → Space Settings — lets you preview drafts in production |

Nuxt reads these into the top level of `runtimeConfig` in `nuxt.config.ts`, so
they're server-only and never reach the browser. Don't put real keys in
`nuxt.config.ts`, because that file is committed to git.

To preview drafts on a production site, set `NUXT_GARCHI_PREVIEW_TOKEN` and add
`?preview_token=YOUR_TOKEN` to the page address. With no token set, production
only shows published content. `npm run dev` always shows drafts.

The Garchi live editor also adds `lang`, the content language you chose there,
and the preview shows the page in that language. `lang` is ignored on published
pages.

```bash
npm run dev
```

Visit `http://localhost:3000` to see your home page from Garchi, or `/about` for
the example page in this kit.

To run it in production:

```bash
npm run build
npm run preview
```

`npm run preview` reads `.env`. When you run `node .output/server/index.mjs`
yourself, or deploy to a host, set the same variables there.

## Licence

[MIT](LICENSE)
