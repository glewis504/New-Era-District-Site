# New Era District — Rebuilt Website

A modern, static rebuild of neweramissionarybda.com, ready to launch on a new **.org** domain —
with a built-in visual content editor so a non-technical volunteer can update announcements,
officers, churches, scholarships, and blog posts without touching any code.

## How the visual editor works (for your volunteer)

Once this is deployed (see "One-time setup" below), your volunteer will:
1. Go to `yoursite.org/admin`
2. Log in with an email + password (you'll invite them — no GitHub account needed)
3. Pick a content type from the sidebar: **Announcements & Events**, **Officers, Board & Trustees**,
   **Member Churches**, **Scholarships**, **Blog Posts**, or **Site Settings**
4. Click into the list, edit or add an entry using plain form fields, and click **Publish**
5. The live site updates automatically within about a minute — no code, no HTML, no FTP

This is powered by [Decap CMS](https://decapcms.org) (free, open-source, used by thousands of
small-organization websites) sitting on top of the same plain files described below — the CMS
just gives your volunteer a form instead of a text file to edit.

## One-time setup (for whoever deploys this — takes about 15 minutes)

1. **Put this folder in a GitHub repository.** (Free GitHub account; if you're not sure how,
   any developer or tech-savvy member can do this in a few minutes with GitHub Desktop.)
2. **Deploy to Netlify** (free tier is plenty for a site this size):
   - Sign up at netlify.com, "Add new site" → "Import an existing project" → connect the GitHub repo.
   - Build command: leave blank. Publish directory: `.` (this repo's root). Deploy.
3. **Turn on the editor:**
   - In the Netlify dashboard for your new site, go to **Site configuration → Identity** → Enable Identity.
   - Under Identity → Registration, set it to **Invite only** (so strangers can't sign up).
   - Under Identity → Services, enable **Git Gateway**.
   - Go to the **Identity** tab → **Invite users** → enter your volunteer's email. They'll get an
     email to set a password.
4. **Point your `.org` domain** at the Netlify site (Site configuration → Domain management →
   Add a domain) — see the domain move steps further down.

That's it — from here on, no developer is needed for day-to-day content updates.

## What lives where (for reference)
- `/data/*.json` — the actual content (events, officers, churches, scholarships, blog posts,
  site-wide settings like phone/email). The visual editor edits these files for you.
- `/admin/` — the visual editor itself (Decap CMS + its configuration in `config.yml`).
- `/assets/js/content-loader.js` — pulls the JSON data into each page at load time.
- Everything else (`/about/`, `/beliefs/`, `/ministries/`, etc.) is content that rarely changes,
  so it's still plain HTML. If you want any of those made editable too, that's a quick follow-up.

## What's here
- 13 pages (Home, Moderator's Page, About, Officers, What We Believe, C.U.T. Ministry, Churches,
  Donate, Ministries, Announcements, Scholarships, Resources, Media/Gallery/Blog) — covering every
  destination from the old site's navigation, including former sub-pages that are now organized as
  sections on their parent page (e.g. all 4 scholarships live on one page, at anchors like
  `/scholarships/#louis-b-parker`).
- Plain HTML/CSS/JS — no site builder lock-in, fast to load, easy for any developer to maintain.
- Mobile-responsive nav, a warm/traditional design system (see `assets/css/style.css`), and an
  "arched window" motif used throughout as a nod to sanctuary architecture.
- Real content pulled from the current site: the full 30-church directory, the officer/board/trustee
  roster, the 18 Articles of Faith, ministry descriptions, and scholarship funds.

## What's placeholder and needs your input before launch
1. **Photos** — every image is a styled placeholder (`placehold.co`). Swap in real photos of the
   Moderator, congregations, C.U.T. Ministry outreach, and events. Search `placehold.co` in each
   HTML file to find every spot.
2. **Calendar** — `/announcements/` has a marked placeholder block. Embed a live calendar (Google
   Calendar embed, or a church-management tool like Church Community Builder/Realm) in its place.
3. **Donate form** — `/donate/` has a working front-end form but no live payment processor. Wire it
   to Tithe.ly, Givelify, PayPal Giving Fund, or your bank's giving page.
4. **Contact form** — `/resources/#contact` needs a backend (e.g. Formspree, Netlify Forms, or a
   simple mail script) to actually deliver messages — right now it just shows a confirmation message.
5. **Business Directory** — currently empty; add listings as members submit them.
6. **Bible College link, Convention links** — a couple of "#" placeholder links need real URLs.

## Domain move (.com → .org)
1. Register `neweramissionarybda.org` (or your preferred `.org` name) with a registrar (e.g.
   Namecheap, Google Domains successor Squarespace Domains, GoDaddy).
2. Host these files anywhere that serves static sites — Netlify, Vercel, GitHub Pages, or basic
   shared hosting all work well and are typically free or low-cost.
3. Point the new domain's DNS to your host, and set up an HTTPS certificate (most hosts above do
   this automatically).
4. On the old `.com`, set up a 301 redirect to the new `.org` (many hosts let you park a domain and
   forward it) so old links and search results still find you.
5. Update the Facebook page (facebook.com/nembda) and any printed materials with the new address.

## Local preview
Any static server works, e.g.:
```
python3 -m http.server 8000
```
then open `http://localhost:8000/`.
