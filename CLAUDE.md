# Personality Development site

Static site, no build. See README.md for the layout.

When asked to add a topic from a transcript:
- Make `<slug>/learn/index.html` (stages, techniques, quizzes, XP like calm/learn) and
  `<slug>/practice/index.html` (practice cards with done + notes like calm/practice),
  each a single self-contained HTML file built from the transcript's content.
- Give each page its own localStorage key: `<slug>-learn-v1`, `<slug>-practice-v1`.
- Add `<script src="../../assets/topic-nav.js" data-section="learn|practice"></script>` before `</body>`.
- Add a topic card to `index.html` (copy the Calm `<article>`), linking `<slug>/learn/index.html` and `<slug>/practice/index.html`, plus a `<a class="listen">` link to the podcast episode Kishor gives with the transcript.
- Keep every link relative (no leading `/`), so the site works opened from disk too.
- Keep the Calm pages unchanged unless asked.
