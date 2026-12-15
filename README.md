# Putra Dharma Prajna Adhitthana Bun (`Dharma` · `温志量 Wēn Zhì Liàng`)

Personal portfolio & printable ATS CV built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Three.js / React Three Fiber**, **GSAP ScrollTrigger**, **Framer Motion**, and **Lenis**.

Target primary domain: **`https://dharmaskuvis.is-a.dev`**

## Highlights
- **Interactive 3D Portrait Hero**: Spring-damped 3D perspective portrait with 3 real persona brush reveals (*Barista Side*, *Stage Speaker*, *Street Editorial*).
- **3D Product-Catalog Scroll Architecture**: Scroll-choreographed 3D Monolith separating into 4 layers via Three.js + GSAP ScrollTrigger + Lenis.
- **6 Live Production Projects**: `MandarinPath`, `Anitopia`, `PawCare Pluit`, `Netizen Waras`, `W-allet`, and `Break the Loop UBM` with real `1440×900` screenshots, Case Study modals, and live preview tabs.
- **Workplace Automation, Research & Certifications**: Applied CORETAX reconciliation & bulk document auto-renamer, active XSS thesis research (`OWASP ZAP + Selenium`), 2 Google for Education Gemini certifications, and 5 Dicoding Academy certifications.
- **Editorial Visual Dossier & Printable CV (`/cv`)**: Gap-free 12-column gallery of real photos, Instagram Reels showcase (`@skuvis_`), general Quick Brief Composer, and A4 print-ready `/cv` route.

## Deploy to Vercel + Free `dharmaskuvis.is-a.dev` Domain (Rp 0)

### 1. Push to GitHub & Deploy on Vercel
1. Create a new repository on GitHub (e.g., `skuvisx/dharmaskuvis-portfolio`).
2. Push this project:
   ```bash
   git remote add origin https://github.com/skuvisx/dharmaskuvis-portfolio.git
   git push -u origin main
   ```
3. Import the repo into **Vercel** (`https://vercel.com/new`) and deploy.
4. In **Vercel → Settings → Environment Variables**, set:
   - `NEXT_PUBLIC_SITE_URL` = `https://dharmaskuvis.is-a.dev`

### 2. Connect Free Domain `dharmaskuvis.is-a.dev`
1. In **Vercel → Settings → Domains**, add `dharmaskuvis.is-a.dev`.
2. Fork [is-a-dev/register](https://github.com/is-a-dev/register) on GitHub.
3. Add `domains/dharmaskuvis.json` using the ready-made template in `is-a-dev/dharmaskuvis.json`:
   ```json
   {
     "owner": {
       "username": "skuvisx",
       "email": "putradharma176@gmail.com"
     },
     "records": {
       "CNAME": "cname.vercel-dns.com"
     }
   }
   ```
4. If Vercel asks for TXT ownership verification (`_vercel`), also add `domains/_vercel.dharmaskuvis.json` with the exact `vc-domain-verify=...` value shown in your Vercel dashboard:
   ```json
   {
     "owner": {
       "username": "skuvisx",
       "email": "putradharma176@gmail.com"
     },
     "records": {
       "TXT": "vc-domain-verify=dharmaskuvis.is-a.dev,PASTE_VERCEL_TOKEN_HERE"
     }
   }
   ```
5. Open a Pull Request to `is-a-dev/register`. Once merged, click **Verify** in Vercel.

### 3. Free Google Indexing (Search Console)
1. Open [Google Search Console](https://search.google.com/search-console) and add URL prefix `https://dharmaskuvis.is-a.dev`.
2. Copy the HTML tag verification token into Vercel env `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy, and click **Verify**.
3. Submit `sitemap.xml` under **Sitemaps** and request indexing for `/` and `/cv`.

## Local Development
```bash
npm install
npm run dev
```
