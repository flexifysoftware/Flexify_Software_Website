# Flexify Software Website — Backend API Contract

This document lists every request the website sends to the backend. Build these endpoints, then set
`VITE_USE_MOCK_API=false` and `VITE_API_BASE_URL` in `.env`. The website works with them without any page changes.

Until then, the website uses the built-in mock in `src/api/mock/mockServer.js`. It returns exactly the shapes
described below.

---

## 1. Basics

| Item     | Value                                                                                                                         |
| -------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Base URL | Value of `VITE_API_BASE_URL`, e.g. `https://api.flexifysoftware.com/api`                                                      |
| Format   | JSON (`Content-Type: application/json`), except job applications (`multipart/form-data`)                                      |
| Timeout  | The website gives up after **15 seconds**                                                                                     |
| CORS     | Allow the website's origin (and `http://localhost:5173` for development), methods `GET, POST`, headers `Content-Type, Accept` |

### Response format (all endpoints)

**Success** (HTTP 200 / 201)

```json
{
  "success": true,
  "message": "Human-readable text shown to the visitor (for form submissions)",
  "data": {}
}
```

**Error** (HTTP 4xx / 5xx)

```json
{
  "success": false,
  "message": "Please fix the highlighted fields.",
  "errors": {
    "email": "Enter a valid email address."
  }
}
```

- `message` is shown to the visitor, so keep it friendly.
- `errors` is optional. Its keys must match the form field names. Each message appears under that field.
- Suggested status codes: `400`/`422` validation, `404` not found, `413` file too large, `429` too many requests, `500` server error.

### Summary

| Method | Path                    | Used by                        | Frontend function (`src/api/`)         |
| ------ | ----------------------- | ------------------------------ | -------------------------------------- |
| POST   | `/contact`              | Contact page form              | `submitContactForm` (contactApi.js)    |
| POST   | `/chat`                 | "AI Assist" pop-up             | `sendChatMessage` (chatApi.js)         |
| GET    | `/careers/jobs`         | Careers page, open positions   | `getJobOpenings` (careersApi.js)       |
| POST   | `/careers/applications` | Careers page, application form | `submitJobApplication` (careersApi.js) |
| GET    | `/insights`             | Insights page                  | `getInsights` (contentApi.js)          |
| GET    | `/insights/:slug`       | One article (optional)         | `getInsightBySlug` (contentApi.js)     |
| GET    | `/portfolio`            | Portfolio page                 | `getProjects` (contentApi.js)          |

---

## 2. `POST /contact`: project inquiry

**Request body (JSON)**

| Field      | Type   | Required | Notes                                                                                                                                                                                                      |
| ---------- | ------ | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fullName` | string | yes      |                                                                                                                                                                                                            |
| `email`    | string | yes      | Valid email                                                                                                                                                                                                |
| `phone`    | string | no       | Empty string when not given                                                                                                                                                                                |
| `company`  | string | no       | Empty string when not given                                                                                                                                                                                |
| `service`  | string | yes      | One of: `AI Engineering`, `Product Engineering`, `Enterprise Engineering`, `Cloud & Data Engineering`, `Technology Partnerships`, `General Inquiry` (the form always sends one; the first is pre-selected) |
| `message`  | string | yes      | Project description, at least 10 characters                                                                                                                                                                |

```json
{
  "fullName": "Priya Sharma",
  "email": "priya@company.com",
  "phone": "+91 98765 43210",
  "company": "Acme Pvt. Ltd.",
  "service": "AI Engineering",
  "message": "We want to add an AI support assistant to our customer portal."
}
```

**Response**

```json
{
  "success": true,
  "message": "Thank you, Priya Sharma! Your project inquiry has been received. Our engineering team will contact you within 1 business day.",
  "data": { "id": "INQ-2026-000123" }
}
```

The website shows `message` in the green success box.

**Backend suggestions:** validate again on the server, save to the database, email the sales team, and add rate
limiting plus spam protection (a honeypot field or CAPTCHA).

---

## 3. `POST /chat`: AI Assist

**Request body (JSON)**

| Field     | Type   | Notes                                                                              |
| --------- | ------ | ---------------------------------------------------------------------------------- |
| `message` | string | The visitor's question (max 500 characters)                                        |
| `history` | array  | Earlier messages in this chat: `{ "role": "user" \| "assistant", "text": string }` |

```json
{
  "message": "Do you build AI agents?",
  "history": [{ "role": "assistant", "text": "Hi! Ask about Flexify Software's AI Engineering..." }]
}
```

**Response**

```json
{
  "success": true,
  "message": "OK",
  "data": { "reply": "Yes — we build autonomous agents with tool-calling, guardrails and human approval steps." }
}
```

**Backend suggestions:** answer with an LLM API from the server, using a system prompt that describes Flexify
Software's services and contact details. **Never put an LLM API key in the website code.** Limit how much
`history` you send, and rate-limit by IP.

---

## 4. `GET /careers/jobs`: open positions

Returns `data: Job[]`. **An empty array is normal.** The Careers page then shows its "no published openings"
message and the general application form.

| Field        | Type   | Required | Notes                                                             |
| ------------ | ------ | -------- | ----------------------------------------------------------------- |
| `id`         | string | yes      | Unique id. Sent back as `jobId` when someone applies              |
| `title`      | string | yes      | e.g. `Senior React Engineer`                                      |
| `department` | string | yes      | Usually one of the career areas (also added to the form dropdown) |
| `location`   | string | yes      | e.g. `Pune, India · Hybrid`                                       |
| `type`       | string | yes      | `Full-time`, `Part-time`, `Contract` or `Internship`              |
| `experience` | string | yes      | e.g. `3–5 years`                                                  |
| `summary`    | string | yes      | One or two sentences                                              |
| `postedAt`   | string | no       | ISO date, e.g. `2026-12-01`                                       |

```json
{
  "success": true,
  "message": "OK",
  "data": [
    {
      "id": "senior-react-engineer",
      "title": "Senior React Engineer",
      "department": "Full-Stack Web Engineering",
      "location": "Pune, India · Hybrid",
      "type": "Full-time",
      "experience": "3–5 years",
      "summary": "Build and scale React and Next.js products for enterprise clients.",
      "postedAt": "2026-12-01"
    }
  ]
}
```

---

## 5. `POST /careers/applications`: job application with résumé

**Request:** `multipart/form-data`, because it can include a file. Empty optional fields are **not sent**.

| Field          | Type | Required | Notes                                                            |
| -------------- | ---- | -------- | ---------------------------------------------------------------- |
| `fullName`     | text | yes      |                                                                  |
| `email`        | text | yes      | Valid email                                                      |
| `phone`        | text | yes      |                                                                  |
| `introduction` | text | yes      | At least 20 characters                                           |
| `position`     | text | no       | A career area, e.g. `Full-Stack Web Engineering`, or a job title |
| `experience`   | text | no       | e.g. `3 years` / `Fresher`                                       |
| `skills`       | text | no       | Comma-separated                                                  |
| `linkedinUrl`  | text | no       | Starts with `http://` or `https://`                              |
| `portfolioUrl` | text | no       | Starts with `http://` or `https://`                              |
| `resume`       | file | no       | `.pdf`, `.doc` or `.docx`, max **5 MB**                          |
| `jobId`        | text | no       | Only sent when the person clicked "Apply" on a listed job        |

**Response**

```json
{
  "success": true,
  "message": "Thank you! Your application has been received. Our hiring team will review it and contact you if there is a suitable match.",
  "data": { "id": "APP-2026-000045" }
}
```

**Backend suggestions:** check the file type and size again on the server (return `413` if it is too large),
store résumés in private storage (never a public folder), and email the hiring team.

---

## 6. `GET /insights` and `GET /insights/:slug`: articles

`GET /insights` returns `data: Article[]`. `GET /insights/:slug` returns `data: Article`, or `404` when the
slug doesn't exist.

| Field      | Type     | Notes                                                                                                             |
| ---------- | -------- | ----------------------------------------------------------------------------------------------------------------- |
| `slug`     | string   | Unique, URL-friendly id                                                                                           |
| `category` | string   | One of `ai`, `cloud`, `architecture`, `enterprise`, `mobile` (the filter tabs, defined in `src/data/insights.js`) |
| `type`     | string   | e.g. `Guide`. Shown in the card label and the "Read Guide" button                                                 |
| `title`    | string   |                                                                                                                   |
| `excerpt`  | string   | Short summary on the card                                                                                         |
| `body`     | string[] | Article paragraphs (plain text, no HTML)                                                                          |
| `author`   | string   | Shown at the bottom of the article                                                                                |

```json
{
  "success": true,
  "message": "OK",
  "data": [
    {
      "slug": "deterministic-guardrails-for-ai-agents",
      "category": "ai",
      "type": "Guide",
      "title": "Deterministic Guardrails for Production AI Agents",
      "excerpt": "How to structure tool-calling schemas, fallback states, and evaluation harnesses before shipping LLM workflows to enterprise users.",
      "body": ["Enterprise AI workflows fail when...", "In our implementations, we separate..."],
      "author": "Flexify Software Engineering Team"
    }
  ]
}
```

---

## 7. `GET /portfolio`: projects

Returns `data: Project[]`.

| Field           | Type     | Required | Where it shows                                                         |
| --------------- | -------- | -------- | ---------------------------------------------------------------------- |
| `slug`          | string   | yes      | Unique id                                                              |
| `title`         | string   | yes      | Home page card title                                                   |
| `showcaseTitle` | string   | no       | Portfolio page title (falls back to `title`)                           |
| `category`      | string   | yes      | e.g. `AI`, `FinTech`, `Mobile`                                         |
| `label`         | string   | yes      | Home card label, e.g. `CAPABILITY DEMO · AI`                           |
| `labelAccent`   | string   | no       | `primary`, `secondary` or `tertiary` (label color; default `tertiary`) |
| `image`         | string   | yes      | **Absolute image URL**                                                 |
| `imageAlt`      | string   | yes      | Image description for screen readers                                   |
| `featured`      | boolean  | yes      | `true` = also shown on the home page                                   |
| `domain`        | string   | yes      | e.g. `AI & Automation`                                                 |
| `summary`       | string   | yes      | Card description                                                       |
| `tags`          | string[] | yes      | Card technology chips                                                  |
| `overview`      | string   | yes      | Detail pop-up text                                                     |
| `features`      | string[] | yes      | Detail pop-up bullet list                                              |
| `stack`         | string[] | yes      | Detail pop-up technology list                                          |

```json
{
  "success": true,
  "message": "OK",
  "data": [
    {
      "slug": "enterprise-ai-orchestrator",
      "title": "Enterprise AI Orchestrator",
      "showcaseTitle": "AI Workflow Orchestrator",
      "category": "AI",
      "label": "CAPABILITY DEMO · AI",
      "image": "https://cdn.flexifysoftware.com/portfolio/ai-orchestrator.webp",
      "imageAlt": "Enterprise AI Workflow Orchestrator",
      "featured": true,
      "domain": "AI & Automation",
      "summary": "Multi-agent LLM orchestration layer with deterministic tool-calling guardrails, document ingestion, and audit logging.",
      "tags": ["Python", "FastAPI", "pgvector"],
      "overview": "A production-ready reference architecture for connecting enterprise knowledge bases to LLM agents...",
      "features": ["Retrieval-Augmented Generation (RAG) with pgvector semantic indexing", "..."],
      "stack": ["Python", "FastAPI", "LangChain", "pgvector", "Docker"]
    }
  ]
}
```

> The home page "Featured Showcases" section reads `src/data/portfolio.js` directly, so it shows
> instantly. Only the Portfolio page uses this endpoint.

---

## 8. Content that is NOT served by the API

These live in `src/data/` and change with the website code:

| File                                | Content                                   |
| ----------------------------------- | ----------------------------------------- |
| `company.js`                        | Phone numbers, WhatsApp, website, tagline |
| `services.js`                       | The five services and their detail pages  |
| `technologies.js`                   | Technology categories                     |
| `industries.js`                     | Industries                                |
| `testimonials.js`                   | Client quotes                             |
| `insights.js` → `insightCategories` | Insights filter tabs                      |

---

## 9. Testing your backend with the website

1. Start your backend, e.g. on `http://localhost:5000`.
2. In `.env`:
   ```
   VITE_API_BASE_URL=http://localhost:5000/api
   VITE_USE_MOCK_API=false
   ```
3. Restart `npm run dev`, then submit the forms and open the Portfolio, Insights and Careers pages.

Quick checks with `curl`:

```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"fullName":"Test User","email":"test@example.com","message":"Hello"}'

curl http://localhost:5000/api/portfolio
```
