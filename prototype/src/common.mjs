// Small helpers that several pages share: names in their scripts, sentences of Wikipedia, dates with their source.
import { html, t, src, ph, word } from './chrome.mjs';

export const LANG = { pi: 'Pali', si: 'Sinhala', th: 'Thai', my: 'Burmese', km: 'Khmer', lo: 'Lao', zh: 'Chinese', ja: 'Japanese', ko: 'Korean', vi: 'Vietnamese', id: 'Indonesian',
  mr: 'Marathi', hi: 'Hindi', ne: 'Nepali', new: 'Newar', dz: 'Dzongkha', bo: 'Tibetan', sa: 'Sanskrit', ta: 'Tamil', grc: 'Ancient Greek', la: 'Latin', en: 'English', fa: 'Persian' };
/** The Pali names of the file stand in Brahmi and in Devanagari: the tag says so. No web font is here for Brahmi. */
export const tag = (text, lang) => (lang !== 'pi' ? lang : /[\u{11000}-\u{1107F}]/u.test(text) ? 'pi-Brah' : /[\u0900-\u097F]/.test(text) ? 'pi-Deva' : 'pi-Latn');
export const say = (text, lang) => { const g = tag(text, lang); return `${LANG[lang] || lang}${g === 'pi-Brah' ? ', in Brahmi script' : g === 'pi-Deva' ? ', in Devanagari script' : ''}`; };
export const az = (f) => (a, b) => f(a).localeCompare(f(b), 'en');
export const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/** The words of a museum's record, without its HTML marks. */
export const words = (s) => String(s).replace(/<br>\s*<br>/g, ' ').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

const SCRIPTS = [['Deva', /\p{Script=Devanagari}[\p{Script=Devanagari}\s]*\p{Script=Devanagari}/gu], ['Hang', /\p{Script=Hangul}+/gu], ['Hani', /\p{Script=Han}[\p{Script=Han}\s]*\p{Script=Han}/gu], ['Tibt', /\p{Script=Tibetan}+/gu]];
/** A sentence as it stands, with each run of another script marked with its language. Nothing is changed. */
export function marked(text, langs = {}) {
  const runs = [];
  for (const [sc, re] of SCRIPTS) if (langs[sc]) for (const m of text.matchAll(re)) runs.push([m.index, m[0], langs[sc]]);
  runs.sort((a, b) => a[0] - b[0]);
  const out = []; let at = 0;
  for (const [i, s, l] of runs) { out.push(text.slice(at, i), t(s, l)); at = i + s.length; }
  out.push(text.slice(at));
  return out;
}
const article = (r) => r.statement.source.split(', ')[1];
export const wikiSrc = (r) => src({ title: r.statement.source, where: r.statement.url, licence: r.statement.licence, checked: false });
export const wdSrc = (r) => src({ title: `Wikidata ${r.wikidata}, revision ${r.wikidata_revision}`, licence: 'CC0', checked: false });
/** The sentence of Wikipedia, exactly, as the record it is. */
export const quoted = (r, langs) => word('record', `English Wikipedia, “${article(r)}”`, html`<blockquote><p>${marked(r.statement.text, langs)}</p></blockquote>${wikiSrc(r)}`);
export const leads = html`<p class="note">The sentences from Wikipedia and the names from Wikidata are a first step. Anyone can edit both. The museum itself is to rest on better sources.</p>`;

/** Names of a record, each in its script; a missing one is a placeholder. */
export const names = (r, more = []) => html`<ul class="roll names">${Object.entries(r.names_own).map(([l, n]) => html`<li><span class="own">${t(n, tag(n, l))}</span> <span class="gives">${say(n, l)}</span></li>`)}${more}
${(r.names_missing || []).map((l) => html`<li><span>${ph(`the name in ${LANG[l]}`, 'Wikidata has none')}</span></li>`)}</ul>${wdSrc(r)}`;
export const ownLine = (r) => Object.entries(r.names_own).filter(([, n], i, a) => a.findIndex(([, m]) => m === n) === i).map(([l, n]) => html`<span class="own">${t(n, tag(n, l))}</span>`);
/** For the search and the finding list: [text, language]. */
export const ownPairs = (r) => Object.entries(r.names_own).map(([l, n]) => [n, tag(n, l), LANG[l]]);

const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const day = (v) => { const [y, m, d] = v.time.slice(1, 11).split('-').map(Number); return `${d} ${MONTH[m - 1]} ${y}`; };
const host = (s) => (/^https?:/.test(s) ? new URL(s).hostname.replace(/^www\./, '') : s);
const stated = (x, what) => html`<span class="gives">${x.stated_in.length ? `the record names as its source: ${[...new Set(x.stated_in.map(host))].join('; ')}` : `the record names no source for this ${what}`}</span>`;
/** The dated facts of a person, each with the source that the record names, or the plain word that it names none. */
export function facts(r) {
  const rows = [['Born', r.born, 'date', day], ['Died', r.died, 'date', day], ['Place of birth', r.place_of_birth, 'place', String], ['Place of death', r.place_of_death, 'place', String]];
  const named = (r.occupation || []).filter((o) => o.stated_in.length), bare = (r.occupation || []).filter((o) => !o.stated_in.length);
  const list = (a) => a.map((o) => o.value).join(', ');
  return html`<dl class="facts">${rows.filter(([, v]) => v && v.length).map(([w, v, what, f]) => html`<dt>${w}</dt><dd>${v.map((x) => html`${f(x.value)}${stated(x, what)}`)}</dd>`)}
<dt>Named as</dt><dd>${named.map((o) => html`${o.value}${stated(o, 'word')}`)}${bare.length ? html`${list(bare)} <span class="gives">the record names no source for ${bare.length === 1 ? 'this word' : 'these words'}</span>` : ''}</dd></dl>${wdSrc(r)}`;
}
/** A table that becomes a list of entries on a phone: each cell then says its column. The roles keep it a table for a screen reader. */
export const things = (caption, heads, rows) => html`<table class="things" role="table"><caption>${caption}</caption><thead role="rowgroup"><tr role="row">${heads.map((h) => html`<th scope="col" role="columnheader">${h}</th>`)}</tr></thead>
<tbody role="rowgroup">${rows.map(([first, ...rest]) => html`<tr role="row"><th scope="row" role="rowheader">${first}</th>${rest.map((c, i) => html`<td role="cell">${c && c !== '' ? html`<span class="lab" aria-hidden="true">${heads[i + 1]}</span> ${c}` : ''}</td>`)}</tr>`)}</tbody></table>`;
export const HOME = ['/', 'One text, handed on'];
export const find = (ctx) => { const all = ctx.content('records').records; return (name) => { const r = all.find((x) => x.name_en === name); if (!r) throw new Error(`no record: ${name}`); return r; }; };
