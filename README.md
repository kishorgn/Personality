# Personality Development

A static site of personality topics. Each topic has two pages:

- **Learn**: the ideas, stages and techniques, with quizzes.
- **Practice**: daily exercises you mark done and add notes to.

No build step: plain HTML, CSS and JavaScript, deployed on Vercel.
All links are relative, so the site also works when you double-click index.html.

## Layout

```
index.html                 Home page: one card per topic (plain HTML)
assets/topic-nav.js        Floating "← Topics · Learn · Practice" bar on topic pages
calm/learn/index.html      Calm: Learn
calm/practice/index.html   Calm: Practice
vercel.json                Vercel settings (clean URLs)
```

## Add a new topic (for example "Confidence")

1. Create `confidence/learn/index.html` and `confidence/practice/index.html`.
   Each is a single self-contained page. Use the Calm pages as the pattern.
2. Use a unique `localStorage` key in each page (for example `confidence-learn-v1`),
   so progress does not clash with other topics.
3. Just before `</body>` in each page, add the nav bar:
   ```html
   <script src="../../assets/topic-nav.js" data-section="learn"></script>
   ```
   (use `data-section="practice"` on the practice page).
4. In `index.html`, copy the Calm `<article class="topic">` block and change the
   name, text, colour and links (`confidence/learn/index.html`, `confidence/practice/index.html`),
   and the podcast episode URL in its `<a class="listen">` link.
5. Commit and push. Vercel deploys automatically.

## Run locally

```bash
npx serve .
```

Then open http://localhost:3000.
