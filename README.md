# The Theatre of Retail
### An interactive slide deck on the evolution of Visual Merchandising

This is a self-contained, click-through website built for classroom use — no build step, no dependencies to install. It's based on:

- *A Chronological Study of History of Visual Merchandising Practices* (Dr. Aditya Upadhyay, IJNRD, Vol. 8, Issue 6, 2023)
- The accompanying "History of Visual Merchandising" course notes

37 slides, organised as **six "Acts"** (Pre-17th century → 21st century), with 24 images pulled directly from the source paper.

---

## 1. View it right now (no setup)

Just double-click **`index.html`** — it opens in any browser, no server required.

## 2. Put it on GitHub Pages (free hosting, shareable link)

1. Create a new repository on GitHub (e.g. `vm-history-deck`).
2. Upload every file in this folder — keep the folder structure exactly as-is:
   ```
   index.html
   assets/
     css/style.css
     js/slides.js
     img/  (24 .jpg files)
   README.md
   ```
   Easiest way: on the repo page, click **Add file → Upload files**, drag the whole `site` folder contents in, and commit.
3. Go to **Settings → Pages**.
4. Under "Build and deployment", set **Source: Deploy from a branch**, **Branch: main**, folder **/(root)**. Save.
5. GitHub gives you a live link within a minute or two, usually:
   `https://<your-username>.github.io/<repo-name>/`
6. Share that link with your students — it works on any laptop, tablet or phone.

### Alternative: GitHub Desktop / git command line
```bash
git init
git add .
git commit -m "Visual Merchandising lecture deck"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```
Then enable Pages as in step 3–5 above.

---

## 3. How students navigate it

| Action | How |
|---|---|
| Next / previous slide | Click the ‹ › arrows, press **←/→**, swipe on mobile, or click the left/right edge of the screen |
| Jump to any slide | Click a dot in the bottom "marquee" rail (larger dots = start of a new Act) |
| See every slide at once | Press **Esc** to open the grid overview, click any card to jump there |
| Start the deck | Click anywhere on the opening curtain, or press Space/Enter |

## 4. Editing content

All slide text and image references live in one place: **`assets/js/slides.js`**, inside the `SLIDES` array. Each slide is a plain JavaScript object — edit titles, body copy, captions or image filenames directly, save, and refresh the browser. No rebuild step needed.

Design tokens (colours, fonts, spacing) live in **`assets/css/style.css`** under `:root` at the top of the file.

## 5. Image credits

All images are reproduced from the source research paper (IJNRD 2306355), which credits: Author's own photographs (haat bazaar, Banaras, D.C. Khanna & Sons, Lifestyle store, ALDO store), Gizmodo.com.au's "stunning shopping malls from the dawn of consumerism" feature (arcades, Selfridges, Altman, French Bazaar, Marshall Field's), Chicagology.com (Fraser window display), Wikimedia Commons / Samuel Bourne (Chandni Chowk, Bon Marché), Pinterest (Show Window magazine), and BBC News (1920s mannequins). For any public redistribution beyond classroom use, verify licensing on the original sources.
