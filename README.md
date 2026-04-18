<div align="center">

# 💼 Job Tracker

**A web dashboard to track job applications, statuses, response rates, and follow-ups.**

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-Postgres-3ECF8E?logo=supabase)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/license-MIT-green)

[Features](#-features) • [Stack](#-tech-stack) • [Getting Started](#-getting-started) • [Roadmap](#-roadmap) • [Troubleshooting](#-troubleshooting)

</div>

---

## 📖 About

Job Tracker is a local web application for job seekers who want full control over their search process. Register applied positions, track what stage each application is in, view response stats, and prepare follow-ups — all in a single dashboard.

Built as a learning project using **Next.js 15 App Router + Supabase + shadcn/ui**, following modern practices around React Server Components, Server Actions, and type-safe data access.

---

## ✨ Features

### MVP
- Full **CRUD** for applications
- **Rich fields**: company, role, link, stack, estimated salary, applied date, notes
- **Status pipeline**: Applied → Screening → Interview → Offer → Rejected
- **Filters and search** by status
- **Stats dashboard**: totals per status, response rate
- **Persistence** in Postgres (Supabase)

### Post-MVP
- Multi-user with authentication
- AI-powered CV Tailor
- Follow-up notifications
- Job scraping from URL
- Advanced analytics
- CSV/PDF export

---

## 🛠 Tech Stack

| Layer | Technology |
|--------|-----------|
| **Framework** | [Next.js 15](https://nextjs.org) (App Router) |
| **Language** | [TypeScript](https://www.typescriptlang.org) |
| **Database** | [Supabase](https://supabase.com) (Postgres) |
| **DB Client** | [@supabase/ssr](https://supabase.com/docs/guides/auth/server-side/nextjs) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com) |
| **UI Components** | [shadcn/ui](https://ui.shadcn.com) |
| **Validation** | [Zod](https://zod.dev) |
| **Forms** | [React Hook Form](https://react-hook-form.com) |
| **Deploy** | [Vercel](https://vercel.com) (optional) |

### Why this stack?

- **Next.js 15 App Router** — Server Components + Server Actions, frontend and backend in one project
- **Supabase** — managed Postgres with a visual dashboard and a generous free tier
- **shadcn/ui** — copy-paste, customizable components with no lock-in
- **TypeScript + Zod** — end-to-end type safety, especially powerful with Supabase-generated types

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20+ (`node --version`)
- **npm**, **yarn**, or **pnpm**
- **Git**
- A [Supabase](https://supabase.com) account (free)
- A [Vercel](https://vercel.com) account (optional, for deploy)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/amik9294/job-tracker.git
   cd job-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a project at [supabase.com/dashboard](https://supabase.com/dashboard)
   - Go to **Settings → API** and copy `Project URL` and `anon public key`
   - Run the SQL schema (see [Database Schema section](#-database-schema)) in the SQL Editor

4. **Configure environment variables**

   Create a `.env.local` file at the project root:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxxxxxx...
   ```

   > ⚠️ **Never commit `.env.local`.** It's already in `.gitignore`.

5. **Start the dev server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 📁 Project Structure

```
job-tracker/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Main dashboard
│   │   ├── applications/
│   │   │   ├── new/page.tsx            # Create new application
│   │   │   └── [id]/edit/page.tsx      # Edit application
│   │   ├── actions/
│   │   │   ├── create-application.ts   # Server action: create
│   │   │   ├── update-application.ts   # Server action: update
│   │   │   ├── delete-application.ts   # Server action: delete
│   │   │   └── schemas.ts              # Shared Zod schemas
│   │   └── components/
│   │       ├── application-form.tsx    # Reusable form
│   │       ├── applications-table.tsx  # Table with filters
│   │       ├── status-badge.tsx        # Status badge
│   │       ├── stats-cards.tsx         # Metrics cards
│   │       └── status-filter.tsx       # Status filter
│   └── lib/
│       ├── supabase/
│       │   ├── server.ts               # Server-side client
│       │   ├── client.ts               # Browser client
│       │   ├── middleware.ts           # Token refresh
│       │   └── queries.ts              # Typed query helpers
│       └── types/
│           └── database.types.ts       # Supabase-generated types
├── .env.local                          # Env vars (not committed)
├── middleware.ts                       # Next.js middleware
└── package.json
```

---

## 🗄 Database Schema

Run this SQL in the **Supabase SQL Editor** to create the `applications` table:

```sql
-- Applications table
create table applications (
  id uuid default gen_random_uuid() primary key,
  company text not null,
  role text not null,
  link text,
  stack text[],
  salary_estimated integer,
  status text not null default 'applied'
    check (status in ('applied', 'screening', 'interview', 'offer', 'rejected', 'withdrawn')),
  applied_at timestamp with time zone default now(),
  notes text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Indexes for performance
create index applications_status_idx on applications(status);
create index applications_applied_at_idx on applications(applied_at desc);

-- Trigger to keep updated_at fresh
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_applications_updated_at
  before update on applications
  for each row
  execute function update_updated_at_column();

-- Row Level Security (permissive for dev)
alter table applications enable row level security;

create policy "Allow all operations for now"
  on applications for all
  using (true)
  with check (true);
```

Then generate the TypeScript types:

```bash
npx supabase gen types typescript --project-id xxxxx > src/lib/types/database.types.ts
```

---

## 📜 Available Scripts

```bash
npm run dev      # Dev server at localhost:3000
npm run build    # Production build
npm run start    # Run the production build locally
npm run lint     # Run lint checks
```

### shadcn/ui

Add new components:

```bash
npx shadcn@latest add [component]
# Example: npx shadcn@latest add dropdown-menu
```

Full list: [ui.shadcn.com/docs/components](https://ui.shadcn.com/docs/components)

---

## 🚢 Deploy

### Vercel (recommended)

```bash
npm install -g vercel
vercel login
vercel
```

When prompted, add the environment variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Public URL in ~2 minutes.

---

## 🗺 Roadmap

### Level 1 — Quality of Life
- [ ] Auth with Supabase (email/password or GitHub)
- [ ] Dark mode toggle
- [ ] Keyboard shortcuts (e.g., `N` for new application)
- [ ] Drag-and-drop to change status (kanban view)
- [ ] Markdown notes with preview

### Level 2 — Advanced features
- [ ] Paste job URL → auto-scrape details
- [ ] Follow-up reminders
- [ ] Interview calendar
- [ ] Visual timeline per application
- [ ] Custom tags
- [ ] CSV/JSON export

### Level 3 — AI-powered
- [ ] CV Tailor (job description → tailored CV)
- [ ] Interview prep (likely questions)
- [ ] Offer analysis (market benchmarks)
- [ ] Email templates by stage
- [ ] ATS score

### Level 4 — Product
- [ ] Multi-user with workspaces
- [ ] Paid subscription (Stripe)
- [ ] Chrome extension
- [ ] Mobile app (PWA or React Native)
- [ ] LinkedIn integration

---

## 🐛 Troubleshooting

<details>
<summary><strong>"Cannot find module '@/lib/supabase/server'"</strong></summary>

- Check that `tsconfig.json` contains `"paths": { "@/*": ["./src/*"] }`
- Restart the TS server: `Ctrl+Shift+P` → "TypeScript: Restart TS Server"
</details>

<details>
<summary><strong>"Failed to fetch" from Supabase</strong></summary>

- Confirm `.env.local` exists and contains the correct variables
- Restart the dev server (`npm run dev`)
- Verify `URL` and `ANON_KEY` in the Supabase dashboard
</details>

<details>
<summary><strong>"Row Level Security violation"</strong></summary>

- Confirm the `"Allow all operations for now"` policy was created
- Alternatively, disable RLS temporarily:
  ```sql
  alter table applications disable row level security;
  ```
</details>

<details>
<summary><strong>Types out of date after a schema change</strong></summary>

Regenerate the types:
```bash
npx supabase gen types typescript --project-id xxxxx > src/lib/types/database.types.ts
```
</details>

---

## 📚 Resources

### Official docs
- [Next.js Docs](https://nextjs.org/docs)
- [Supabase + Next.js Guide](https://supabase.com/docs/guides/auth/server-side/nextjs)
- [shadcn/ui](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Best practices
- [Next.js App Router patterns](https://nextjs.org/docs/app/building-your-application)
- [Supabase Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)

---

## 🤝 Contributing

Contributions are welcome! Please open an issue to discuss larger changes before submitting a PR.

1. Fork the project
2. Create your branch (`git checkout -b feat/my-feature`)
3. Commit your changes (`git commit -m 'feat: add my feature'`)
4. Push to the branch (`git push origin feat/my-feature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.

---

## 👤 Author

**Henrique Borges da Silva**

- GitHub: [@amik9294](https://github.com/amik9294)

---

<div align="center">

If this project helped you, please leave a ⭐️!

</div>
