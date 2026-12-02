# Three Axis Engineering website

Plain HTML/CSS/JS. GitHub Pages builds the extra pages (projects, blog, MECH / AERO / EEE) with Jekyll automatically, so there's still nothing to install.

## Files
- `index.html` – the page itself: layout, 3D model, bio and workshop list. It loads Three.js (the 3D library) from a free CDN, so there's nothing to install.
- `projects.js` – brand name, the two giant hero words, your name, links and form address.
- `_projects/` – one Markdown file per project. Each gets its own page and appears on the home page log, the Projects page and its discipline pages.
- `_posts/` – one Markdown file per blog post.
- `_templates/` – copy-and-fill starting points for a project and a post.
- `_data/disciplines.yml` – the text on the MECH, AERO and EEE pages.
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
1. On GitHub open `_templates/project.md` and copy its contents.
2. Go to the `_projects` folder, **Add file → Create new file**, name it e.g. `sallen-key-filter.md` and paste.
3. Fill in the lines at the top (title, `disciplines: [eee]`, status, date, summary) and write the project up underneath in Markdown.
4. Photos: **Add file → Upload files** into `assets/projects/sallen-key-filter/`, then use `![caption](/assets/projects/sallen-key-filter/photo.jpg)`.
5. CAD and code: put them in the project's own GitHub repository and paste its link as `repo:`. For single downloads list them under `files:`. GitHub's limit is 100 MB per file.
6. **Commit changes.** About a minute later the project has its own page at `/projects/sallen-key-filter/` and shows up everywhere it should.

## 3b. Write a blog post
1. Copy `_templates/post.md`.
2. In `_posts`, create a file named with the date first: `2026-12-02-new-3d-printer.md`, and paste.
3. Upload photos to `assets/blog/` and reference them as in the template. Phone photos are large, so shrink them to about 2000 px wide first if you can.
4. Commit. It appears on `/blog/` about a minute later.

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
