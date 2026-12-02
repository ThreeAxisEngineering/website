# Three Axis Engineering website

Plain HTML/CSS/JS. GitHub Pages builds the extra pages (projects and blog) with Jekyll automatically, so there's still nothing to install.

## Files
- `index.html` – the page itself: layout, 3D model, bio and workshop list. It loads Three.js (the 3D library) from a free CDN, so there's nothing to install.
- `projects.js` – brand name, the two giant hero words, your name, links and form address.
- `_projects/` – one Markdown file per project. Each gets its own page and appears on the home page log and the Projects page, tagged by area (Mech / Aero / EEE) and aspects.
- `_posts/` – one Markdown file per blog post. The newest show on the home page timeline.
- `_templates/` – copy-and-fill starting points for a project and a post.
- `_data/areas.yml` – the three areas, their colours and one-line descriptions.
- `.pages.yml` – settings for the admin editor (section 3c).
- `assets/uploads/` – photos for posts and projects.
- `_layouts/`, `_includes/`, `assets/css/site.css`, `assets/js/site.js` – the look of the inner pages.

## 1. Put the site online with GitHub Pages (free)
Your GitHub account is **ThreeAxisEngineering**, so the site's free address is `https://threeaxisengineering.github.io`.
1. Sign in to github.com. Click **+** (top right) → **New repository**.
2. Name it exactly `threeaxisengineering.github.io`, set it to **Public**, tick "Add a README file", click **Create repository**.
3. In the new repo: **Add file → Upload files**. Drag in `index.html`, `projects.js` and this README. Click **Commit changes**.
4. Go to **Settings → Pages**. Under "Build and deployment", Source = **Deploy from a branch**, Branch = **main**, folder **/ (root)**, then **Save**.
5. Wait 1–2 minutes and open `https://threeaxisengineering.github.io`.

To change anything later: open `projects.js` on GitHub, click the pencil icon, edit, **Commit changes**. The site updates in about a minute.

## 2. Connect the project suggestion form (free)
GitHub Pages can't receive form messages by itself, so the form uses Formspree (free plan: 50 submissions a month, sent to your email).
1. Sign up at formspree.io with `threeaxisengineering@gmail.com` and click **New form**.
2. Copy the form's endpoint, which looks like `https://formspree.io/f/abcdwxyz`.
3. Paste it into `projects.js`: `formEndpoint: "https://formspree.io/f/abcdwxyz",` and commit.
4. Send yourself a test suggestion from the live site. The first one asks you to confirm by email.

## 3. Add a project
1. Copy `_templates/project.md` into `_projects/` with a new name, e.g. `sallen-key-filter.md` (GitHub: **Add file → Create new file**, paste).
2. Fill in the top: title, `areas: [eee]` (one or more of mech, aero, eee), `aspects: [Analog, PCB design]` (any words; they become filter buttons), status, date, summary. Write it up underneath in Markdown.
3. Commit. A minute later it has its own page at `/projects/sallen-key-filter/`, shows on the Projects page and in the home page log.

## 3b. Write a blog post
1. Copy `_templates/post.md` into `_posts/` named with the date first: `2026-12-02-new-3d-printer.md`.
2. Fill in title, author, summary, an optional cover photo and links, then write the post.
3. Upload photos to `assets/uploads/`. Commit. It appears at the top of the home page timeline and on `/blog/`.

## 3c. Admin editor (no files to edit)
[Pages CMS](https://pagescms.org) gives you forms for posts and projects, with a photo uploader. It's free and uses your GitHub login.
1. Go to **app.pagescms.org**, sign in with GitHub (the ThreeAxisEngineering account) and allow access to the `website` repository.
2. Open the repository. You'll see **Blog posts** and **Projects** (set up by `.pages.yml`).
3. Click **Add an entry**, fill in the form, drop in photos, **Save**. Saving commits to GitHub and the site updates about a minute later.
4. To let a teammate post: add them as a collaborator on the repository (GitHub → Settings → Collaborators). They then sign in to Pages CMS with their own GitHub account, so each post records who wrote it.

## 4. Use your own domain: threeaxisengineering.com
**Buying it.** A .com costs about £8–10 a year. Use a registrar that charges a flat renewal price and gives free WHOIS privacy:
- **Cloudflare Registrar** (cheapest: sells at cost, same price every year), or
- **Porkbun** (simple, also cheap).
Avoid add-ons: you don't need their hosting, email, SSL or "protection" bundles, because GitHub Pages hosts the site and gives you HTTPS for free. Turn on **auto-renew** so you don't lose the name. Buy with `threeaxisengineering@gmail.com` as the account email.

**Pointing it at the site** (do this after step 1 works):
1. On GitHub: repo → **Settings → Pages → Custom domain**, type `threeaxisengineering.com`, **Save**.
2. At your registrar, open the domain's **DNS** settings and add these records:

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | threeaxisengineering.github.io |

   Delete any "parking page" A or CNAME records the registrar added. On Cloudflare, set each record to **DNS only** (grey cloud).
3. Wait (minutes to a few hours). When GitHub's Pages page shows "DNS check successful", tick **Enforce HTTPS**.
4. Recommended: GitHub → your profile picture → **Settings → Pages → Add a domain** to verify `threeaxisengineering.com`. This stops anyone else pointing a GitHub site at your domain.

The old `threeaxisengineering.github.io` address keeps working and redirects to the new domain.

## Getting found on Google

The site already has what search engines need: a descriptive title and description, social share image (`assets/og-image.png`), structured data naming the channel, `robots.txt` and `sitemap.xml`. Google still has to be told the site exists:

1. Go to **search.google.com/search-console** and sign in with `threeaxisengineering@gmail.com`.
2. **Add property → Domain**, type `threeaxisengineering.com`, **Continue**.
3. Google shows a TXT record. Because the domain is on Cloudflare, click **Start verification** and let Google add it to Cloudflare automatically (or copy it into Cloudflare → DNS → **Add record**, Type `TXT`, Name `@`). Click **Verify**.
4. In the left menu open **Sitemaps**, enter `sitemap.xml`, **Submit**.
5. Open **URL inspection**, paste `https://threeaxisengineering.com/`, then **Request indexing**.

It usually shows up in results within a few days. Searching `site:threeaxisengineering.com` tells you when it's in. Linking the site from the YouTube channel (About → Links), GitHub profile and LinkedIn helps it rank for "Three Axis Engineering". Optional: do the same at **bing.com/webmasters** (it can import straight from Search Console).

When you add new pages later, add each one to `sitemap.xml`.
