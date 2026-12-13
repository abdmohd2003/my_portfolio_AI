# Managing portfolio content

The site keeps project content in plain files inside this repository. There is no database.

## Where content lives

| What | Where |
| --- | --- |
| Projects | `content/projects/<slug>.json` (one file per project) |
| Project images | `public/images/projects/` |
| Profile, links | `src/content/site.ts` |
| Skills, experience | `src/content/portfolio.ts` (or the private resume file) |
| AI knowledge (profile, skills, experience) | `src/ai/knowledge/*.ts` |

The AI project knowledge is built from `content/projects/*.json`, so projects never drift between
the site and the chatbot. Skills and experience still live in two places: update both if you change
them.

## Project file fields

| Field | Meaning |
| --- | --- |
| `title`, `slug` | Name and URL (`/projects/<slug>`) |
| `category` | Optional label, for example `Full stack` |
| `shortDescription` | One line for project cards |
| `description` | Long paragraph on the case study page |
| `role` | Your role, shown when filled |
| `contributions` | List of what you did, shown when filled |
| `problem`, `solution` | The two case study columns |
| `highlights` | Technical challenge, shown when filled |
| `features` | "What it includes" list |
| `tags` | Tech stack chips |
| `coverImage`, `images` | Public paths such as `/images/projects/x.png` |
| `githubUrl`, `liveUrl` | Links on the card and the case study |
| `githubRepo` | `owner/repo`, needed for sync |
| `draft` | `true` hides the project from the site |
| `featured` | Shows the Featured badge |
| `order` | Sort number, smaller first |

Drafts are removed from the home page, `/projects`, the case study pages, the sitemap and the AI
knowledge. Their pages are not built at all, so `/projects/<draft-slug>` returns 404.

> Warning: this repository is public. A draft file and its images are still readable on GitHub,
> even when the site does not show them. Do not put private data in a draft.

## The admin dashboard

Open `/admin` after deploying. It is the open-source [Sveltia CMS](https://sveltiacms.app)
(no account, no fee, no database).

1. Click **Sign in with Token**.
2. Paste a GitHub fine-grained token for this repository with **Contents: Read and write** and
   **Metadata: Read**. The token stays in your browser and is used for the Git commits.
3. Pick **Projects**, then add, edit, delete, publish, unpublish, feature, reorder or upload images.

Saved changes are committed to `main` as one commit per save. The hosting provider (for example
Vercel) sees the commit and rebuilds the static site. On Vercel this needs no extra setup.

The dashboard files are:

- `public/admin/index.html` - page shell that loads Sveltia CMS from the unpkg CDN
- `public/admin/config.yml` - collection, fields and media folder

`next.config.ts` maps `/admin` to that HTML file.

## Importing a GitHub repository

Open `/admin/import`. This page is separate from the CMS and has its own password login, because
GitHub login for the CMS does not protect server routes.

Setup:

1. Create a fine-grained token with **Contents: Read and write** and **Metadata: Read** on this
   repository. Add it as `GITHUB_TOKEN` in the server environment.
2. Set `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` (`openssl rand -base64 32`).

Then:

1. Sign in with the admin password.
2. Pick a repository from the list, or filter it.
3. Click **Import draft**. The server reads name, description, homepage, topics, language and the
   repository identifier, and writes `content/projects/<slug>.json` with `"draft": true`.
4. Open `/admin` to review the text, add images, set the order, then switch **Draft** off and save.

READ ME files are not read, and nothing is published automatically.

One token is enough for both jobs. If you prefer not to keep a write token on the server, skip
`GITHUB_TOKEN` and import by hand in the CMS.

### What a manual sync changes

Use **Sync** on `/admin/import` for a project that has `githubRepo` set. Sync updates only:

- `githubUrl` from the repository URL
- `githubRepo` from the repository name
- `liveUrl`, and only when it is empty
- `tags` from repository topics, and only when you tick the box

Your description, problem, solution, features, role, contributions, images, featured flag, order
and draft status are never touched.

## Publishing a change

1. Save in the CMS (or import a draft and publish it).
2. The CMS commits to `main`.
3. The host rebuilds. Vercel rebuilds automatically on push to the connected branch; other hosts
   need the same "build on push" hook.
4. The new HTML appears when the build finishes (about one to two minutes on Vercel).

A rebuild is always required, because pages are static. There is no webhook and no scheduled sync.

### If GitHub is unavailable

The public site keeps serving the last build. Only the CMS and the import page stop working. The
import page shows the GitHub error message, including rate limit messages. Retry later.

## Environment variables

| Name | Secret | Used by |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | no | sitemap, robots, metadata |
| `GEMINI_API_KEY` | yes | chat and email drafting |
| `ADMIN_PASSWORD` | yes | `/admin/import` login |
| `ADMIN_SESSION_SECRET` | yes | signs the admin cookie |
| `GITHUB_TOKEN` | yes | repository list, import, sync, commits |
| `GITHUB_CONTENT_REPO` | no | optional, defaults to `abdmohd2003/my_portfolio_AI` |
| `GITHUB_CONTENT_BRANCH` | no | optional, defaults to `main` |

The API routes read the admin password, the session secret and the GitHub token from the server
environment only. None of them are exposed to the browser, and `.env*` files are ignored by git.

## Local development

```bash
bun run dev
```

- Public site: http://localhost:3000
- Admin dashboard: http://localhost:3000/admin
- Import page: http://localhost:3000/admin/import

Without `GITHUB_TOKEN`, the import and sync routes answer with a clear message. With a token,
import commits to GitHub even when you run the site locally.

## Costs and limits

- Sveltia CMS, this code and GitHub are free for a public repository. No credit card is needed.
- The CMS script loads from the unpkg CDN at runtime. If you want no CDN dependency, download
  `sveltia-cms.js` into `public/admin/` and change the script tag.
- GitHub allows 5,000 API requests per hour per token. Importing a repository uses two or three.
- The project list on `/admin/import` is read from the deployed build. A project committed after
  the last build shows up there after the next build.
- One-click "Sign in with GitHub" instead of a pasted token needs an OAuth client. The built-in
  default is Netlify's, so it only works when the site is hosted on Netlify. Anywhere else, use the
  token login, or deploy a small OAuth client (for example `sveltia-cms-auth`) and add
  `base_url` to `public/admin/config.yml`.
