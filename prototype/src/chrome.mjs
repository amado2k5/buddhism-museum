// The page shell of "Handed On". A page is a set of long leaves tied by two cords, as a palm-leaf book is: received from, the thing itself, passed to.
import { html, raw, esc, str, t, ph, src, head, setGapWord, gapReasons } from '../../../religions-engine/prototype-kit/kit.mjs';
export { html, raw, esc, str, t, ph, src };
setGapWord('Missing:');

export const SITE = 'Handed On: a museum of Buddhism';
export const NAV = [
  ['/thread/', 'Texts along the thread'], ['/lineages/', 'Lineages'], ['/lands/', 'Where it lives'],
  ['/persons/', 'Persons'], ['/giving/', 'Giving and keeping'], ['/reckonings/', 'Days and reckonings'],
];

/** One leaf. rel: here | received | passed | translation | parallel | told | gap. told: a line of teachers as a school tells it, not a transmission with evidence. The word is always written. */
export const knot = (rel, label, body, attrs = '') => html`<section class="knot" data-rel="${rel}"${raw(attrs)}><p class="rel">${label}</p><div class="leaf">${body}</div></section>`;
export const strand = (...knots) => html`<div class="strand">${knots}</div>`;
/** Leaves that were never tied to each other: a list, not a line. */
export const apart = (...knots) => html`<div class="apart">${knots}</div>`;
/** Where the line parts: leaves side by side, none before another. */
export const fork = (...knots) => html`<div class="fork" data-n="${knots.length}">${knots}</div>`;
/** Received from / Passed to: lists of [href, words, note]; an empty href shows the words alone. */
export const handed = (list) => html`<ul class="hand">${list.map(([href, words, note]) => html`<li>${href ? html`<a href="${href}">${words}</a>` : words}${note ? html` <span class="gives">${note}</span>` : ''}</li>`)}</ul>`;

/** A sentence with its kind. tradition: what a tradition tells; taught: what a school or teacher teaches;
 *  evidence: what inscriptions, objects or research show; view: one side's view; record: what a record states; witness: what a person who lived through it says;
 *  court: what a court has established as a fact. */
const KIND = { tradition: 'The tradition tells', taught: 'Taught', evidence: 'Evidence', view: 'One view', record: 'Record', witness: 'Witness', court: 'A court found' };
export const word = (kind, who, body) => html`<div class="word" data-kind="${kind}"><p class="who"><b>${KIND[kind]}</b> <span>${who}</span></p>${body}</div>`;

export function figure(p, { lazy = true } = {}) {
  return html`<figure><img src="/pictures/${p.file}" width="${p.w}" height="${p.h}" alt="${p.alt}"${raw(lazy ? ' loading="lazy" decoding="async"' : '')}>
<figcaption><b>${p.title}</b> ${p.kept ? html` · Its keeper today: ${p.kept}` : ''} · Picture: ${p.by}, ${p.licence}${p.note ? html` · ${p.note}` : ''}</figcaption></figure>`;
}

export function page({ path, title, desc, body, crumb = [] }) {
  const cur = NAV.find(([u]) => path.startsWith(u)); const main = html`${body}`, gaps = gapReasons(main);
  const parts = () => NAV.map(([u, w]) => html`<li><a href="${u}"${raw(cur && cur[0] === u ? ' aria-current="true"' : '')}>${w}</a></li>`);
  return html`${head({ title, site: SITE, desc, css: ['/assets/fonts/fonts.css', '/assets/site.css'], path })}<body>
<a class="skip" href="#main">Skip to the page</a>
<header class="rail">
<a class="name" href="/"${raw(path === '/' ? ' aria-current="page"' : '')}><b>Handed On</b> <span>a museum of Buddhism</span></a>
<p class="jump"><a href="#parts">Parts</a> <a href="/search/">Look</a></p>
<nav aria-label="Parts of the museum"><ul>${parts()}</ul></nav>
<form class="find" role="search" action="/search/" data-ui="search" data-index="/search-index.json"><label for="q">Look for a text, a teacher, a land</label> <input id="q" name="q" type="search" autocomplete="off"><button type="submit">Look</button></form>
<button class="theme" type="button" data-ui="theme" hidden>Theme</button>
</header>
<main id="main">
${crumb.length ? html`<p class="crumb">${crumb.map(([u, w], i) => html`${i ? ' › ' : ''}<a href="${u}">${w}</a>`)}</p>` : ''}
${main}
${gaps.all ? html`<details class="gaps"><summary>${gaps.all === 1 ? 'One thing is' : `${gaps.all} things are`} missing on this page. Why?</summary><ul>${gaps.reasons}</ul></details>` : ''}
</main>
<footer class="foot">
<nav id="parts" class="parts" aria-label="Parts of the museum, again" tabindex="-1"><ul>${parts()}</ul></nav>
<p>AI agents wrote and built this page, and no person has checked it. <a href="/about/method/">What was done, and what was not</a>. <a href="/finding-list/">All names, from A to Z</a>.</p>
<p><a href="/sounds/">Sounds library</a> · <a href="/about/support/">Support the museum</a> · <a href="mailto:buddhism@islam.museum">buddhism@islam.museum</a></p>
<p>Five museums stand side by side: Buddhism, Christianity, Hinduism, <a href="https://islam.museum/">Islam</a>, Judaism.</p>
</footer>
<script type="module" src="/ui/boot.js"></script>
</body></html>`;
}
