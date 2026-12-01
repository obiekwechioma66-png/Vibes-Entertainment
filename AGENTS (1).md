# Project: Vibes Entertainment website

Website for Vibes Entertainment, a DJ and MC business (Mr Ofure Egharevba, DJ Ofu) in Uselu, Benin City, Nigeria.

Design preview to match: https://claude.ai/artifact/4gzMbYQ8rWP7TXvJM9ePDS
Plan: see phase.md. Build instructions: see codex-prompts.md.

## Stack
Next.js (App Router), Tailwind CSS, Supabase (database and auth), Vercel hosting, Three.js for the 3D record, Botpress for the chatbot. Plain JavaScript, no TypeScript.

## Style
Dark and gold. Background #0B0B0F, cards #16161D, text #F5F1E8, gold #D4AF37, soft gold #F0D98A, urgent red #FF6B70. Headings in Syne, body in DM Sans (Google Fonts via next/font). Mobile first. Gold used sparingly.

## Pages
/ (landing), /book (booking form), /book/thanks (confirmation), /admin/login, /admin (booking requests list), /admin/[id] (request details).

## Rules the site must follow
- Never say a date is "booked" or "available" on the public site. Only Mr Ofure confirms a date, after the deposit is paid.
- Public wording: "Your date is only confirmed by Mr Ofure after the deposit is paid."
- Music choices are requests, not promises: "Your music choices help Mr Ofure plan. He will confirm the final list with you."
- Events in less than 7 days are marked URGENT.
- The admin list is called "Booking requests". Statuses: New, Contacted, Deposit paid, Confirmed, Declined. Only Mr Ofure changes them.

## Security
Keep keys in .env.local, never commit them, and add .env.local to .gitignore. Only the admin can read booking requests.

## How to work
- Use placeholders in [square brackets] for missing facts (phone, email, WhatsApp, photos). Do not invent content.
- Do ONE step at a time from codex-prompts.md. When a step is done, stop, list the files you changed and how to test it, and wait for me to say "next step".
- Do not start the next step on your own. Do not do more than I ask in each step.
- After each finished and tested step, tick it in the Build checklist in phase.md (change [ ] to [x]), then make a git commit named after the step (for example "Step 1: landing page").
- Media: photos go in public/images/events/ as WebP (under about 300 KB). There is no landing page video. Do not upload videos of real events to the project; link to them instead.
