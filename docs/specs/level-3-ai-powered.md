# Roadmap Level 3 — AI-Powered

## Theme

Level 3 introduces AI features that sit on top of the structured data in the tracker. The user's applications, CV, and job descriptions become context for tailored outputs: tailored CVs, interview prep, offer analysis, and drafting help.

## Features

### CV Tailor
Upload or paste a base CV; select an application; an AI model produces a tailored version that emphasizes relevant stack and role keywords. Output is Markdown, editable before export. **Dependencies:** Level 2 scraping (to have rich job context).

### Interview prep
For a given application, the model produces likely interview questions grouped by category (behavioral, technical, system design) based on the stack and role. **Dependencies:** Level 2 scraping.

### Offer analysis
When an application reaches the Offer stage, show benchmark ranges for the stack/role/location based on a reference dataset (e.g., `levels.fyi` scraped or manually curated). The AI component is a natural-language summary of where the offer sits. **Dependencies:** MVP 02.

### Email templates per stage
AI drafts a follow-up email tailored to the application's current stage, role, and stack. Templates are editable and savable for reuse. **Dependencies:** Level 2 reminders (nice integration point).

### ATS score
Given the user's CV and a job description, estimate how well the CV would pass a naive keyword-based ATS filter. Implemented without AI (TF-IDF or similar), but labeled under AI because the explanation text is AI-generated. **Dependencies:** Level 2 scraping.

## Open questions

- **Model provider:** Anthropic (Claude), OpenAI, or pluggable? User-supplied API key vs. server-held?
- **Cost control:** cache results per application + CV hash; expose a monthly budget?
- **CV storage:** stored as plain text in Postgres, or as a file in Supabase Storage?
- **Privacy:** CVs and job descriptions are sensitive; ensure no training opt-in, no third-party telemetry.
