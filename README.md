# Abdullah Muhammed Portfolio

A modern AI-powered personal portfolio built with Next.js, TypeScript, Tailwind CSS, and Bun. The project is designed for a clean, production-style portfolio experience, while also supporting an AI knowledge assistant grounded in the portfolio content.

## Features

- Responsive portfolio homepage with hero, about, skills, experience, projects, and contact sections
- Reusable design system with cards, badges, buttons, and section layout primitives
- Data-driven content management via `src/content/site.ts` and `src/content/portfolio.ts`
- Project detail pages with static generation for individual case studies
- SEO metadata, robots.txt, and sitemap generation
- Gemini-powered AI assistant with controlled portfolio context
- Email generation flow connected to Gemini for outreach message drafting
- Client-side contact form preview with copy/open-in-Gmail actions
- RAG-style retrieval support using local in-memory knowledge indexing for faster, more relevant AI answers

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Bun
- Google Gemini API
- Zod validation

## Project structure

```bash
app/
  api/
    chat/route.ts
    email/route.ts
  globals.css
  layout.tsx
  page.tsx
  projects/
    [slug]/page.tsx
    page.tsx
src/
  ai/
    knowledge/
    prompts/
    providers/
    services/
    embeddings/
    vector-store/
  components/
    chat/
    email/
    layout/
    ui/
  content/
    portfolio.ts
    site.ts
```

## Local development

```bash
cd /Users/abdullahmohammed/Developer/portfolio
bun install
bun run dev
```

Open http://localhost:3000

## Environment variables

Create a local `.env.local` file in the project root with these values:

```bash
GEMINI_API_KEY=your_gemini_key_here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Notes:
- GEMINI_API_KEY is required for the AI chat and email generation flow.
- GEMINI_MODEL is optional and defaults to `gemini-3.6-flash`.
- Keep `.env.local` private and do not commit it.

## Resume sync (private, not in GitHub)

The site can read your resume PDF and use it for the About text, Skills, and Experience.
The PDF and the extracted data stay outside the repository, so they never reach GitHub.

1. Save your resume as `~/resume.pdf` (your home folder).
2. Add `GEMINI_API_KEY` to `.env.local`.
3. Run:

```bash
bun run resume:sync
```

To read a PDF from another place:

```bash
bun run resume:sync ~/Desktop/cv.pdf
```

The script sends the PDF to Gemini, gets back JSON with summary, skills, experience, and education, and writes it to `~/.portfolio_data.json`. The AI chat reads the same file.

- The site uses this data when the file exists. When it is missing or empty, the site uses `src/content/portfolio.ts`.
- `NEXT_PRIVATE_PORTFOLIO_PATH` changes the JSON path. `RESUME_PDF_PATH` changes the PDF path.
- `*.pdf` and the `private/`, `resume/`, `resumes/` folders are ignored by git.
- After a change, reload the page in development. A production build reads the file once, at build time.

## Production build

```bash
bun run build
bun run start
```

## Testing checklist

1. Start the app with `bun run dev`
2. Open the homepage and verify each section renders correctly
3. Visit `/projects` and open a project detail page
4. Test `/api/chat` with curl or browser tools
5. Test `/api/email` with a sample payload
6. Run `bun run build` and `bun run lint`

Example chat test:

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"question":"What skills does Abdullah have?"}'
```

Example email test:

```bash
curl -X POST http://localhost:3000/api/email \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","senderEmail":"jane@example.com","company":"Acme","role":"PM","reason":"I would like to discuss a collaboration on your portfolio project","additional":"Short note"}'
```

## Issues solved during development

### 1) App Router routes were in the wrong directory
The API endpoints were originally under `src/app/api/...`, which does not register correctly in this project. The routes were moved to the root `app/api/...` directory so Next.js could pick them up.

### 2) Gemini model was outdated
The original model name (`gemini-1.5-flash`) no longer worked due to Google API changes. It was updated to a valid active model (`gemini-3.6-flash`) so the assistant and email generator can successfully query Gemini.

### 3) Duplicate React keys from template data
The portfolio initially contained repeated placeholder values like `TODO: Add company` and `TODO: Add role`, which caused React key collisions. These were replaced with real unique values so the page renders cleanly without console warnings.

### 4) Background/section visual issue
The page originally had abrupt per-section gradient transitions. The solution was a unified dark background with subtle layered radial gradients and restrained panel surfaces, which makes the design feel cohesive and premium.

### 5) Runtime and lint cleanup
Several TypeScript lint issues were cleaned up, including explicit `any` typing problems, route registration issues, and initialization logic in the RAG service to ensure a stable build and clean validation.

## Deployment notes

- Push the repo to GitHub
- Connect the repo to Vercel
- Add the environment variables in the Vercel dashboard
- Set `NEXT_PUBLIC_SITE_URL` to the production domain
- Confirm `GEMINI_API_KEY` is configured in production
- Deploy and verify the homepage, projects, sitemap, chatbot, and email API

## Maintenance

The content is intentionally centralized to make updates easy:

- `src/content/site.ts` — profile, navigation, social links
- `src/content/portfolio.ts` — skills, experience, projects
- `src/ai/knowledge/` — AI assistant knowledge base

This separation keeps the portfolio content flexible while preserving a clean, maintainable architecture.
