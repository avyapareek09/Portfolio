# Avya Pareek — Personal Portfolio

A warm contemporary, editorial portfolio website built for **Avya Pareek** (BCA, JECRC University, Jaipur — Class of 2027) using **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

---

## 1. Quick Start (Run Locally)

Make sure [Node.js](https://nodejs.org/) (v18 or newer) is installed, then run:

```bash
npm install
npm run dev
```

Open the local URL printed in your terminal (usually `http://localhost:5173`).

To create a production build locally and preview it:

```bash
npm run build
npm run preview
```

---

## 2. How to Update Your Content & Screenshots

All portfolio copy, skills, project case studies, certification entries, and links live in one file:

- [`src/data/portfolioData.js`](src/data/portfolioData.js)

### Adding Project Screenshots
1. Save your real screenshots inside `public/images/projects/`:
   - `public/images/projects/powerbi-sales-dashboard.png`
   - `public/images/projects/mysql-student-db.png`
   - `public/images/projects/tableau-superstore-dashboard.png`
2. Open `src/data/portfolioData.js` and update `screenshot.src` for each project (for example, `src: '/images/projects/powerbi-sales-dashboard.png'`).
3. Replace every `[ADD ...]` placeholder in `projects`, `certifications`, and `contactContent.socialLinks` with your verified details.

---

## 3. Push to GitHub

1. Create a new repository on [GitHub](https://github.com/new) (for example, `avya-portfolio`).
2. In your project folder, initialize Git and push:

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/avya-portfolio.git
git push -u origin main
```

---

## 4. Deploy to Vercel

1. Sign in to [Vercel](https://vercel.com) with your GitHub account.
2. Click **Add New → Project** and import your `avya-portfolio` repository.
3. Vercel automatically detects **Vite** (`vercel.json` is already included):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.
5. Once deployed, Vercel gives you a public URL (e.g. `https://avya-portfolio.vercel.app`).

---

## 5. Set the Final Public URL & Verify in Incognito

1. Open `index.html` and add your live URL to the Open Graph metadata (and prepend your live domain to `og:image` / `twitter:image`, e.g. `https://avya-portfolio.vercel.app/images/hero-sculpture.jpg`).
2. Commit and push the update (`git add index.html && git commit -m "Set public URL metadata" && git push`). Vercel will automatically redeploy.
3. Open your live URL in a **logged-out / Incognito browser window** to confirm:
   - All images and fonts load cleanly.
   - Navigation links scroll smoothly on desktop and mobile.
   - Email (`mailto:`) and Copy Email work as expected.
   - Verified GitHub, LinkedIn, and project links open the right destinations.
