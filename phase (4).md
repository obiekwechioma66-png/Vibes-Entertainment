# Vibes Entertainment Website + Chatbot: Project Phases

Capstone, Card 37 (DJ & MC Services). Client: Mr Ofure Egharevba (DJ Ofu), Uselu, Benin City.

**The problem:** People call for weddings and parties but don't say the date, place or what they want.
**The solution:** A website with his services, past events and a booking form with music requests, a chatbot that answers common questions and sends people to the form, and a private page where he manages the requests.

---

## Phase 1: Understand the client
**Goal:** Know the problem and the rules before building anything.
- Read Card 37 and list what the client wants
- Prepare interview questions (date, place, DJ/MC/both, sound rental, December rush)
- Note the rules: never confirm a date (only after deposit), events under 7 days need a person

**Done when:** You can explain the problem and the rules in your own words.

## Phase 2: Client brief (website + chatbot)
**Goal:** Get the client to say "approved".
- Write the brief in plain words, with no tech words
- Include the chatbot section: what it does and what it never does
- Send it to the client (your teammate playing him)
- Fix what he asks, then get "approved"

**Done when:** The client has replied "approved".

## Phase 3: Plan the website and the chatbot
**Goal:** Decide every page, form field and chatbot answer.
- Pages: Home, Services, Past Events, Book/Enquire, FAQ, Contact
- Booking form fields: name, phone, event type, date, place, DJ/MC/both, sound rental, music requests (see Music requests plan below)
- Enquiry reaches him by email (free) and is also saved in Supabase so it shows in the admin side
- Private page (admin side): a login for Mr Ofure and a list of booking requests (see Admin plan below)
- Look: dark background, a touch of gold, mini 3D visuals on the landing page
- Chatbot plan (see the chatbot brief below): it answers common questions and sends people to the booking form

**Done when:** There is a written list of pages, form fields and chatbot questions.

## Phase 4: Design
**Goal:** Know how each page looks before coding.
- Style: dark background with a touch of gold, fonts that suit a DJ/MC brand
- Landing page: a mini 3D visual (for example a spinning gold vinyl record or speaker), light enough for phones
- Sketch the admin login and the bookings list
- Sketch the music section of the booking form (easy to fill on a phone)
- Sketch Home, Services and the Booking page
- Decide where the chatbot button sits (usually bottom right)
- Check it works on a phone, because most clients will use phones

**Done when:** You have a design for each main page.

## Phase 5: Build the website
**Goal:** Make the real website.
**Tools:** Built with Codex. Stack: Next.js + Tailwind CSS, Supabase (saving and login), Vercel (hosting), Three.js (3D record), Botpress (chatbot). Use the step-by-step prompts in `codex-prompts.md`, one step at a time.
**Photos:** Mr Ofure's event photos go in `public/images/events/` as WebP, each under about 300 KB. Link to videos instead of uploading them.
- Build the pages
- Build the booking form
- Connect the form so the enquiry arrives in his email and is saved
- Build the admin side: login, list of requests, status buttons
- Build the music requests part of the form and show it on the admin page
- Add the "URGENT" label for events under 7 days
- Add the "date is only confirmed after deposit" message

**Done when:** You can submit the form with music requests, the email arrives, and the request shows in the admin side.

## Phase 6: Build the chatbot
**Goal:** A chatbot that answers common questions and guides visitors to the booking form, where their details are collected.
- Create the bot in Botpress (check the free plan limit on botpress.com/pricing)
- Write its instructions from the chatbot brief
- Add the knowledge: services, weddings and parties, December fills fast
- Build the questions flow: answer the common questions, then send people to the booking form (the chatbot does not collect the details itself)
- Add the urgent rule for events under 7 days
- Embed it on the website

**Done when:** The chatbot appears on the site and its button takes people to the booking form.

## Phase 7: Put it online
**Goal:** Anyone can open the site with a link.
- Push the code to GitHub
- Deploy it (for example on Vercel)
- Open the link on a phone and a computer, and check the chatbot loads

**Done when:** The live link works with the chatbot on it.

## Phase 8: Test and present
**Goal:** Show it works and hand it over.
- [x] Test the form with a normal enquiry and an urgent one; submissions save (passed)
- [x] Test the admin side: login, saved requests and status changes work (passed)
- [x] Test music requests save and show on the admin page (passed)
- [x] Test contact messages save and appear in the admin Messages tab (passed)
- [ ] Verify booking and contact notification emails arrive at the configured address, including music request details in the booking email
- [x] Test the chatbot: common questions, a December question, an event under 7 days (passed)
- [x] Check the chatbot never says a date is available, booked, or confirmed, or promises Mr Ofure can take an event (passed)
- [x] Check the chatbot never quotes or invents a price, collects booking details in chat, or promises equipment or songs (passed)
- [x] Check it directs enquiries to the booking form, marks urgent events as urgent without promising acceptance, and leaves date decisions to Mr Ofure after the deposit (passed)
- Show the client and collect feedback
- Prepare your submission

**Done when:** The client is happy and the project is submitted.

---

## Website preview (Phase 4 result)

**Preview link (design canvas):** https://claude.ai/artifact/4gzMbYQ8rWP7TXvJM9ePDS

**Status:** Design approved by Chioma. The preview is still pictures only. Nothing moves or works yet.

**Screens in the preview**
| Screen | Size | What it shows |
|---|---|---|
| Landing page | Computer | Hero with flat gold vinyl record, services, past events, how it works, entrance song section, FAQ, footer, "Ask Vibes Assistant" button |
| Booking page | Phone | Booking form with the "Your music" section |
| Request received | Phone | Confirmation message after sending |
| Private page login | Phone | Email, password, "Log in" |
| Vibes Assistant chatbot | Phone | Greeting, quick questions, December example, "Open the booking form" button |
| Admin: booking requests | Computer | Status filters, URGENT label, list of requests |
| Admin: request details | Computer | Event details, status dropdown, Call and WhatsApp buttons, music requests box |

**Placeholders still to fill:** photos of past events, phone number, email address, WhatsApp link, and all names and dates in the admin screens (these are sample text only).

**3D motion:** Goes in the hero, replacing the flat gold vinyl record with a slowly spinning 3D gold record. It loads after the text, and the flat image stays as the backup. Added in Phase 5.

---

## Design spec (Phase 4)

**Mood:** Premium night-out. Dark, clean, with gold used sparingly.

**Colours**
| Use | Colour |
|---|---|
| Background | Near-black `#0B0B0F` |
| Cards and sections | Dark grey `#16161D` |
| Main text | Off-white `#F5F1E8` |
| Gold accent (buttons, headings, lines) | `#D4AF37` |
| Soft gold (hover, small details) | `#F0D98A` |
| Urgent label (admin only) | Red `#E5484D` |

**Fonts:** Syne for headings (bold, modern, music feel) and DM Sans for text (clean on phones). Both are free on Google Fonts.

**Landing page (top to bottom)**
1. **Hero:** Name "Vibes Entertainment", short line ("DJ and MC for weddings, birthdays and parties"), gold "Request a booking" button. Beside or behind the text: one mini 3D object, a slowly spinning gold vinyl record or speaker.
2. **Services:** Three cards: DJ, MC, DJ + MC together. A smaller card for sound rental.
3. **Past Events:** A photo grid.
4. **How it works:** Three steps: send a request, Mr Ofure contacts you, date confirmed after deposit.
5. **Music requests teaser:** "Choose your entrance song" with a button to the form.
6. **FAQ:** Weddings, speakers, December, songs.
7. **Footer:** Phone, email, WhatsApp link, Uselu, Benin City.
8. **Chatbot button:** Floating, bottom right, gold.

**3D object rules:** One object only. Loads after the text so the page opens fast. If the phone is slow or the 3D fails, show a flat gold image instead.

**Booking page**
- One column, big fields, easy on a phone
- Order: name, phone, event type, date, place, what you need, music requests, notes
- Date picker warns "Events in less than 7 days are marked urgent"
- Gold "Send request" button
- After sending: "Request received. Mr Ofure will contact you. Your date is only confirmed after the deposit."

**Private page (admin)**
- Login screen: email, password, gold button
- Dashboard: a table of booking requests, newest first, with URGENT at the top in red
- Click a row to see the full details and music requests
- Status dropdown: New, Contacted, Deposit paid, Confirmed, Declined
- Simple filter by status

**Phone first:** Design for phone width first, then widen for desktop.

---

## Admin plan (for Mr Ofure)

**Purpose:** He sees every booking request in one place instead of searching WhatsApp.

**Login:** Only Mr Ofure can open it (email and password).

**The list shows:** name, phone, event type, date, place, DJ/MC/both, sound rental, music requests, notes, and when the request came in. URGENT requests (under 7 days) are marked and shown first.

**Status, changed only by Mr Ofure:** New, Contacted, Deposit paid, Confirmed, Declined.

**Important wording:** The list is called "Booking requests". A request only becomes "Confirmed" when Mr Ofure changes it after the deposit. The public website never says "booked".

**Handy extras (if time allows):** filter by date, search by name, a clash warning when two requests are for the same Saturday.

---

## Music requests plan

**Purpose:** Clients tell Mr Ofure the music they want, especially for weddings and birthdays, so he can plan before the event.

**On the booking form:**
- Entrance song
- First dance or special moment songs
- Songs they must hear
- Songs they do NOT want
- Music style (tick boxes: Afrobeats, highlife, gospel, Amapiano, old school, other)

**Where it goes:** Saved with the request, included in the email, and shown on the admin page.

**Important wording:** These are requests, not promises. The website says: "Your music choices help Mr Ofure plan. He will confirm the final list with you."

**Later idea (only if time allows):** A "Music" section on the site where visitors can hear short samples of his mixes.

---

## Chatbot brief

**Purpose:** Answer common questions and guide visitors to the booking form. The form collects booking details so Mr Ofure can follow up with people who are ready.

**It answers:**
- Do you do weddings? Yes: weddings, parties and other events, with DJ, MC, or both.
- Can I choose my songs? Yes, there is a music section on the booking form. Mr Ofure confirms the final list.
- Do you bring speakers? Sound equipment is sometimes available to rent, so include it in the request.
- Are you free in December? It cannot say yes or no or ask for event details in chat. It says December fills fast, directs the visitor to the form, and explains Mr Ofure confirms after a deposit.

**It sends people to the booking form** to enter the details (event type, date, place, DJ/MC/both, sound rental, name, phone). The assistant does not collect those details in chat.

**It never:**
- confirms a date or says "booked" or "available"
- gives, guesses, or estimates prices (no approved price list is provided)
- promises Mr Ofure can do an event

**Urgent events:** If someone says their event is in less than 7 days, the bot tells them to fill the form now, and the form marks it URGENT for Mr Ofure.

**Closing message:** "Thanks. Mr Ofure will contact you. Your date is only confirmed by him after the deposit is paid."

**If the client asks "what worries you about AI?" or "what must a person decide?":** The assistant answers basic questions and guides visitors to the form; Mr Ofure reviews requests, decides dates, and confirms after the deposit.

---

## Photos plan

**Event gallery images**
- Use the pictures the user approves for the website
- Convert copies to WebP under about 300 KB each; leave originals unchanged
- Introduce Mr Ofure in a dedicated section after the hero, then show his event photos in the responsive Past events grid
- Use lazy loading and concise, accurate captions. Do not place explanatory notes or labels over the photos
- Videos of real events: link to YouTube or Instagram, do not upload them to the project
- The two user-provided photos of Mr Ofure are integrated in the introduction and Past events gallery
- More real event photos can be added later by repeating the Step 1B prompt and pushing to GitHub

**Prompts:** see Step 1B in `codex-prompts.md`.

**Decision:** No landing page video. The hero keeps the 3D gold record, and Past events shows Mr Ofure's real photos.

---

## Build checklist (Codex ticks these)

Change `[ ]` to `[x]` when a step is finished and tested.

- [ ] Step 0: AGENTS.md added to the project folder
- [x] Step 1: Project setup and landing page
- [x] Step 1B: User-approved photos added to the introduction and Past events gallery
- [x] Step 2: Booking form with music section
- [x] Step 3: Supabase saving requests, URGENT flag
- [x] Step 4: Private page for Mr Ofure (login, list, details, status; create the admin user using `supabase/ADMIN_SETUP.md`)
- [x] Step 5: 3D gold record in the hero
- [x] Step 6: Vibes Assistant chatbot (Botpress published; booking link behavior and escalation configured; chatbot testing passed)
- [x] Step 7: GitHub and Vercel, website online
- [ ] Final checks passed

---

## Progress tracker

| Phase | Status |
|---|---|
| 1. Understand the client | Done |
| 2. Client brief | Done (approved 30-11-2026) |
| 3. Plan website and chatbot | Done |
| 4. Design | Done (approved) |
| 5. Build the website | In progress (notification email delivery is untested) |
| 6. Build the chatbot | Done (testing passed) |
| 7. Put it online | Done |
| 8. Test and present | In progress (email delivery, client feedback and submission remain) |
