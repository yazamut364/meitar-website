# Article file format

One file per article: `src/content/articles/<slug>.mjs`, an ES module with a default export:

```js
export default {
  slug: "land-investment-guide",            // same as file name, English, kebab-case
  title: "…",                               // Hebrew H1, natural search phrasing, <= 70 chars
  seoTitle: "…",                            // <title>, <= 60 chars, ends with " | קבוצת מיתר"
  description: "…",                         // meta description, 140-160 chars, Hebrew
  category: "השקעה בקרקע",                  // one of: "השקעה בקרקע" | "תכנון ובנייה" | "מיסוי, משפט ושמאות" | "נדל״ן בחו״ל" | "ליזמים"
  date: "2026-12-21",
  image: "/assets/img/markets/israel.jpg",  // pick from the list in the brief
  imageAlt: "…",
  lead: "…",                                // 2-3 sentence intro shown under the title (plain text)
  body: `…`,                                // HTML (see rules)
  faq: [ { q: "…", a: "…" } ],              // 4-5 Q&A, plain text answers 2-4 sentences
  related: ["other-slug", "other-slug", "other-slug"], // 3 slugs from the full list
};
```

Body HTML rules:
- Only: <h2>, <h3>, <p>, <ul>/<ol>/<li>, <strong>, <table class="data-table"> (thead/tbody), <blockquote>, <aside class="note"><strong>…</strong> …</aside>, and internal links <a href="/articles/<slug>/">…</a> or <a href="/faq/">, <a href="/contact/">, <a href="/projects/">.
- No <h1> (the title is the H1). No inline styles, no classes other than data-table and note. No images.
- Start with a short <p> or straight with an <h2>. 5-8 <h2> sections. 900-1400 words.
- Include 2-4 internal links to other articles in the list, with descriptive anchor text.
- End with a final <h2> section that sums up, and a short closing paragraph inviting the reader to talk to קבוצת מיתר (link /contact/) — understated, not salesy.
- Use backticks for the template string; escape any backtick or ${ inside the text.
