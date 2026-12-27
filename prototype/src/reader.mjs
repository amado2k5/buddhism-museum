// The reader of "Handed On": the versions stand one under the other, each on its own node of the thread, marked
// "translation" or "parallel". A translation is set verse by verse with its original; a parallel never is.
import { html, raw } from './chrome.mjs';
const short = (ref) => ref.split(':').pop();
/** An original and its translation, segment by segment. */
export function pair(P, E, { from = 3, book = 'SN 56.11' } = {}) {
  const en = new Map(E.lines);
  return html`<div data-ui="reader" data-title="${book}" data-say-at="At ${book} {ref}"><p class="vh" data-live aria-live="polite"></p>${P.lines.slice(from).map(([ref, text]) => html`<div class="seg" data-seg="${short(ref)}" id="s${short(ref).replace('.', '-')}"><a href="#at=${short(ref)}" data-ref aria-label="${book}, segment ${short(ref)}">${short(ref)}</a><div><p lang="pi-Latn">${text}</p>${en.has(ref) ? html`<p class="en" lang="en">${en.get(ref)}</p>` : ''}</div></div>`)}</div>`;
}
/** Chinese in upright columns, read from the right; a box sets it in lines across. */
export const upright = (V) => html`<label class="across"><input type="checkbox"> Set it in lines across the page</label>
<div class="tate" role="region" aria-label="The Chinese text in upright columns, read from right to left" tabindex="0" dir="rtl"><div class="upright" dir="ltr" lang="lzh">${V.lines.map(([, x]) => html`<p>${x}</p>`)}</div></div>`;
export const plain = (V, lang) => html`<div lang="${lang}">${V.lines.map(([ref, x]) => html`<p><span class="vh" lang="en">${ref}</span> ${x}</p>`)}</div>`;
export const about = (v) => html`<p class="gives">${v.edition}${v.translator && v.translator !== 'None' ? html` · translated by ${v.translator}` : ''} · ${v.licence}</p>`;
