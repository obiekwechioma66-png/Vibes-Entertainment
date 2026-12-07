# Codex Build Prompts: Vibes Entertainment

Use these **one at a time**. Finish and test each step before pasting the next. Smaller steps are easier to fix and use fewer tokens.

Design preview to match: https://claude.ai/artifact/4gzMbYQ8rWP7TXvJM9ePDS

---

## Step 0: Project brief (paste once, or save as AGENTS.md)

```
Project: website for Vibes Entertainment, a DJ and MC business (Mr Ofure Egharevba, DJ Ofu) in Uselu, Benin City, Nigeria.

Stack: Next.js (App Router), Tailwind CSS, Supabase (database and auth), Vercel hosting. Plain JavaScript, no TypeScript.

Style: dark and gold. Background #0B0B0F, cards #16161D, text #F5F1E8, gold #D4AF37, soft gold #F0D98A, urgent red #FF6B70. Headings in Syne, body in DM Sans (Google Fonts via next/font). Mobile first. Gold used sparingly.

Pages: / (landing), /book (booking form), /book/thanks (confirmation), /admin/login, /admin (booking requests list), /admin/[id] (request details).

Rules the site must follow:
- Never say a date is "booked" or "available" on the public site. Only Mr Ofure confirms a date, after the deposit is paid.
- Public wording: "Your date is only confirmed by Mr Ofure after the deposit is paid."
- Music choices are requests, not promises: "Your music choices help Mr Ofure plan. He will confirm the final list with you."
- Events in less than 7 days are marked URGENT.
- The admin list is called "Booking requests". Statuses: New, Contacted, Deposit paid, Confirmed, Declined. Only Mr Ofure changes them.

Security: keep keys in .env.local, never commit them, add .env.local to .gitignore. Only the admin can read booking requests.

Use placeholders in [square brackets] for missing facts (phone, email, WhatsApp, photos). Do not invent content.
Work in small steps and tell me which files you changed. Do not do more than I ask in each step.
```

---

## Step 1: Project setup and landing page

```
Create the Next.js project with Tailwind. Set up the fonts (Syne and DM Sans) and the colour theme from the brief.
Build the landing page (/) with these sections in order: top bar with "Book now" button; hero ("Your event. Our vibe.", short text, gold "Request a booking" button linking to /book, and a flat gold vinyl record made with CSS on the right); Services (DJ, MC, DJ + MC together, plus a sound rental card); Past events (photo grid reading images from public/images/events, use placeholder boxes if the folder is empty, use next/image with lazy loading); How it works (3 steps); "Choose your entrance song" section with button to /book; FAQ (weddings, speakers, December, songs); footer with placeholders for phone, email, WhatsApp, and "Uselu, Benin City".
Make it responsive: on phones the hero stacks and the record sits below the text.
```

**Test:** run `npm run dev` and check it on a phone-width window.

---

## Step 1B: Integrate event images (after Step 1 works)

Use the image set the user explicitly approves. Keep original files unchanged and use optimized WebP copies. Add a "Meet Mr Ofure" section after the hero, and show him in Past events with `next/image`, lazy loading, and a responsive layout. Use accurate, concise image descriptions. Do not place explanatory notes or labels over the photos.

**For real event photos, prepare them first:**
1. Choose 8 to 12 clear photos from weddings, birthdays and parties. Use only photos Mr Ofure agrees to show.
2. Go to squoosh.app, convert each to **WebP**, and aim for under about 300 KB.
3. Name them with small letters and no spaces: `wedding-1.webp`, `birthday-1.webp`, `party-1.webp`.
4. Put them in `public/images/events/`.

```
Use the user-approved photos already provided. Keep the original files unchanged. Add optimized WebP copies to the project. Place a "Meet Mr Ofure" section after the hero and show the event photos in the responsive "Past events" gallery using next/image and lazy loading. Add concise, accurate captions without placing notes or labels over the photos. Update this prompt and the Phase 5 checklist to reflect the images available. Do this only, test it, report changed files and how to check it, then stop.
```

**Videos of his real events:** do not put them in the project. Upload to YouTube or Instagram and link to them:
```
Add a link to Mr Ofure's video [LINK] in the Past events section. Do this only, then stop.
```

---

## Step 2: Booking form page (no saving yet)

```
Build /book as a single-column, mobile-first form with fields: full name, phone number, type of event (wedding, birthday, concert, other), event date, event place, what you need (DJ, MC, DJ + MC, sound rental), notes.
Add a "Your music" section: entrance song, first dance or special moment songs, songs you must hear, songs you do NOT want, and music style tick boxes (Afrobeats, highlife, gospel, Amapiano, old school, other), with the note about music choices being requests.
Under the date field show: "Events in less than 7 days are marked urgent."
Validate required fields (name, phone, event type, date, place) and show clear error messages.
Gold "Send request" button, and the note "Your date is only confirmed by Mr Ofure after the deposit is paid."
Create /book/thanks with: "Request received. Mr Ofure will contact you. Your date is only confirmed after the deposit is paid."
For now, on submit just go to /book/thanks.
```

---

## Step 3: Supabase and saving requests

```
Connect Supabase. I will give you NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.
Give me the SQL to create a table booking_requests with: id (uuid), created_at, full_name, phone, event_type, event_date, event_place, needs (text array), notes, entrance_song, first_dance, must_play, do_not_play, music_styles (text array), is_urgent (boolean), status (text, default 'New').
Turn on Row Level Security: anyone can INSERT, but only the logged-in admin can SELECT and UPDATE.
Make the form save to this table. Set is_urgent to true when the event date is less than 7 days away. Then go to /book/thanks.
Show a friendly error if saving fails.
```

**Test:** submit the form, then check the row in the Supabase table.

---

## Step 4: Private page for Mr Ofure

```
Using Supabase Auth (email and password), build:
- /admin/login: email, password, gold "Log in" button.
- /admin: only for the logged-in admin, otherwise redirect to /admin/login. Title "Booking requests". Status filter chips (All, New, Contacted, Deposit paid, Confirmed, Declined). A list of requests, newest first, with URGENT ones on top marked with a red "URGENT" label. Columns: name, event, date, place, status.
- /admin/[id]: full details, a "Music requests" box (entrance song, first dance, must hear, do not play, styles), a status dropdown that saves to Supabase, a "Call" button (tel: link) and a "WhatsApp" button (wa.me link using the phone number).
- A "Log out" button.
Make the admin screens work on phones and computers.
```

**Setup:** in Supabase, create one admin user (Mr Ofure's email) and do not allow public sign-ups.

---

## Step 5: 3D gold record in the hero

The record is built with code (Three.js), not a video. It spins live in the browser, so it is tiny, sharp on every screen, and has no background box.

```
Replace the flat CSS vinyl record in the hero with a small 3D gold vinyl record using Three.js (or react-three-fiber).

Look: a gold metallic disc with fine dark grooves, a gold centre label, and soft gold light reflections on a transparent background, so it sits on the dark page without a box around it. Add a soft gold glow behind it.

Motion: it spins slowly and steadily around its centre, tilted slightly toward the viewer. On desktop it tilts a little toward the mouse. On phones it just spins.

Rules: only one object; load it after the text (dynamic import, ssr false); keep it light for slow phones, using simple geometry and no big image files; make it smaller on phones; if WebGL fails or the visitor prefers reduced motion, show the original flat record instead.

Do this only, then stop and tell me how to test it.
```

---

## Step 6: Vibes Assistant chatbot

```
Add the Botpress web chat to the site layout using the embed script I will paste. Name the bot "Vibes Assistant" and use gold for the button.
The bot's button should read "Ask Vibes Assistant" on desktop and an icon on phones.
```

**In Botpress, give the bot these instructions:**
```
You are Vibes Assistant for Vibes Entertainment, a DJ and MC business in Uselu, Benin City. Answer only about: weddings, birthdays and parties; DJ, MC, or both together; sound equipment rental (sometimes available); December dates fill fast; music requests on the booking form.
Never confirm a date. Never say a date is booked or available. Say: "Mr Ofure confirms dates after the deposit is paid."
Never give prices. Never promise Mr Ofure can do an event.
Do not ask for or collect names, phone numbers, event dates, places, service choices, sound requests, or music preferences in chat. For any booking, send the person to the booking form at [WEBSITE LINK]/book. If their event is in less than 7 days, tell them to fill the form now because it will be marked urgent; do not imply this guarantees that Mr Ofure can take the event.
Music choices are requests, not promises. Say: "Your music choices help Mr Ofure plan. He will confirm the final list with you."
If you do not know something, say Mr Ofure will answer it when he contacts them.
Keep answers short and friendly.
```

---

## Step 7: Put it online (GitHub and Vercel)

```
Check the project builds with npm run build. Make sure .env.local is in .gitignore. Then give me the exact commands to push to a new GitHub repository.
```

Push commands (replace USERNAME and REPO):
```
git init
git add .
git commit -m "Vibes Entertainment website"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```
If "remote origin already exists": `git remote set-url origin https://github.com/USERNAME/REPO.git`

On Vercel: Import the repository, then add the same two Supabase variables under Settings, Environment Variables, and deploy.

---

## Final checks
- Form submits and the request appears in the admin page
- A date less than 7 days away shows URGENT
- Only Mr Ofure can open /admin
- Nothing public says "booked" or "available"
- Photos are WebP and the page opens fast on a phone
- Adding new photos later: add the files, repeat the Step 1B prompt, push to GitHub, and Vercel updates the site
- Chatbot opens and its button goes to the booking form
