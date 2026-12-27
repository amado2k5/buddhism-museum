// The page of one record as leaves on two cords: received from (above), the thing itself, passed to (below).
import { at, citeOf, editions, facing, link, readerNotes, tongue, versionHead, versionLine, type Block, type Version } from '#engine/site/design/blocks.ts';
import type { RecordPage } from '#engine/site/design/layout.ts';
import { cites, name } from '#engine/site/kit/parts.ts';
import type { RecordView } from '#engine/site/kit/views.ts';
import { h, join, type Raw } from '#engine/site/lib/html.ts';
import { langName } from '#engine/site/lib/labels.ts';
import type { Store } from '#engine/site/lib/store.ts';
import { fork, knot, missing, strand, type Rel } from './shell.ts';

const leaf = (rel: Rel, b: Block | undefined): Raw | '' => (b ? knot(rel, b.label, b.body, { id: at(b) }) : '');
export const forms = (v: Pick<RecordView, 'forms'>): Raw | '' => (v.forms.length ? h`<p class="forms">${join(v.forms.map((n) => h`${name(n.text, n.lang)} <span>${langName(n.lang)}</span>${n.latin ? h` ${name(n.latin, n.latinLang)}` : ''}${cites(n.note)}`), ' · ')}</p>` : '');

const anchor = (ref: string): string => `s-${ref.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
const short = (ref: string): string => ref.split(':').pop()!;
const upright = (e: Version): boolean => /^(lzh|zh)\b/.test(e.lang);

/** The versions that carry the same numbers stand on one leaf, segment by segment. Every other version is a parallel: it has a leaf of its own and is matched with nothing. */
export function leaves(x: NonNullable<RecordView['reader']>): Raw[] {
  const f = facing(x);
  const [first, ...more] = f.alike;
  const out: Raw[] = [];
  const reader = (body: Raw) => h`<div data-ui="reader" data-title="${x.title}" data-say-at="At {ref}" data-say-copied="Reference copied"><p class="vh" data-live aria-live="polite"></p>${body}</div>`;
  if (first) out.push(knot('here', h`<b>In ${tongue(first)}</b>${more.length ? ', with a translation' : ''}`, h`${f.alike.map((e) => h`<p class="gives" data-version="${e.id}" data-align="ref" data-cite="${citeOf(e)}"><b>${tongue(e)}</b> ${versionHead(e)}</p>`)}${
    reader(h`${f.rows.map((r) => h`<div class="seg" data-seg="${r.ref}" id="${anchor(r.ref)}"><a href="#${anchor(r.ref)}" data-ref><span class="vh">Segment </span>${short(r.ref)}</a><div>${f.alike.map((e, i) => (r.cells[i] ? h`<p${i ? h` class="en"` : ''} dir="${e.dir}"><span lang="${e.lang}">${r.cells[i]}</span></p>` : ''))}</div></div>`)}`)}`, { id: 'h-reader' }));
  for (const e of f.apart) {
    // Each line of a parallel has its own address: a found line of the search leads to it.
    const own = (ref: string): string => `p-${e.id}-${anchor(ref)}`;
    out.push(knot('parallel', h`<b>In ${tongue(e)}</b>, a parallel`, h`<p class="gives" data-version="${e.id}" data-align="none" data-cite="${citeOf(e)}">${versionLine(e)} Nothing is matched line by line.</p>${upright(e)
    ? h`<label class="across"><input type="checkbox"> Set it in lines across the page</label><div class="tate" role="region" aria-label="The text in upright columns, read from right to left" tabindex="0" dir="rtl"><div class="upright" dir="ltr">${e.lines.map(([ref, words]) => h`<p data-seg="${ref}" id="${own(ref)}" lang="${e.lang}">${words}</p>`)}</div></div>`
    : h`${e.lines.map(([ref, words]) => h`<p data-seg="${ref}" id="${own(ref)}" dir="${e.dir}"><span class="vh">${ref}</span> <span lang="${e.lang}">${words}</span></p>`)}`}`, { id: `h-p-${e.id}` }));
  }
  out.push(knot('received', 'The editions, and what each says of its rights', h`${editions([...f.alike, ...f.apart])}${readerNotes(x)}`, { id: 'h-editions' }));
  return out;
}

/** The opening words of each version, side by side: none stands before another. */
export function openings(x: NonNullable<RecordView['reader']>): Raw {
  const f = facing(x);
  const words = (e: Version): string => (e.lines.find(([, text]) => text.trim().length > (upright(e) ? 12 : 40)) ?? e.lines[0]!)[1];
  const cut = (text: string): string => (text.length > 220 ? `${text.slice(0, text.lastIndexOf(' ', 200) > 60 ? text.lastIndexOf(' ', 200) : 60)} …` : text);
  const said = (e: Version) => h`<p class="said${upright(e) ? ' upright' : ''}" dir="${e.dir}"><span lang="${e.lang}">${cut(words(e))}</span></p><p class="gives">${versionHead(e)}</p>`;
  return fork([...(f.alike.length ? [knot('parallel', h`<b>In ${tongue(f.alike[0]!)}</b>`, h`${f.alike.map(said)}`)] : []), ...f.apart.map((e) => knot('parallel', h`<b>In ${tongue(e)}</b>`, said(e)))]);
}

/** A sentence that belongs to someone. */
const KIND: Record<string, string> = { told: 'tradition', taught: 'taught', found: 'evidence', record: 'record', view: 'view', witness: 'witness' };
export const said = (store: Store, list: RecordView['said']): Raw => h`${list.map((x) => h`<div class="word" data-kind="${KIND[x.key] ?? 'record'}"><p class="who"><b>${x.kind}</b> <span>${x.by ? link(store, x.by) : ''}</span></p><p>${x.text}${cites(x.note)}</p></div>`)}`;

function gaps(cls: string, v: RecordView, by: RecordPage['parts']['by']): Raw[] {
  const out: Raw[] = [];
  const need = (gone: boolean, what: string, why: string) => { if (gone) out.push(missing(what, why)); };
  if (cls === 'tradition') need(!v.said.length && !by.account, 'what this school says of its own line', 'We have no text from inside on file yet');
  if (cls === 'tradition') need(!v.groups.length, 'from whom it was received, and to whom it was passed', 'No record of the museum says it yet');
  if (cls === 'passage') need(!v.said.length, 'who recites it today, and when', 'We have no source on file yet');
  if (cls === 'place') need(!v.groups.length, 'the schools that are alive here', 'No record of the museum says it yet');
  if (cls === 'feast') need(!v.feastDays.length, 'its days in each reckoning', 'The tables of days are not ready yet');
  if (cls === 'object') need(!by.pictures, 'a picture of it', 'None has been chosen yet');
  if (cls === 'person') need(!v.said.length && !by.account, 'their own words', 'We have no text on file yet');
  return out;
}

/** Which way a connection goes on the cords: up to those from whom a thing came, or down to those who have it from here. */
const DOWN = /(taught|student|branch|founded|author_of|wrote|influenced|contains|part_of_inv|translated)/;
export function record({ store, r, v, parts, crumbs }: RecordPage): Raw {
  const { by } = parts;
  const none = gaps(r.cls, v, by);
  const down = new Set(v.groups.filter((g) => DOWN.test(g.key)).map((g) => `g-${g.key.replace(/_/g, '-')}`));
  return h`${crumbs}
<div class="open"><p class="kind">${[v.kind, v.area?.label, v.when].filter(Boolean).join(' · ')}</p><h1>${v.title}</h1>${forms(v)}${v.desc ? h`<p class="lede">${v.desc}</p>` : ''}${v.kept ? h`<p>${v.kept}</p>` : ''}${v.tie ? h`<p>${v.tie}</p>` : ''}${parts.notices}</div>
${strand(
    ...parts.groups.filter((g) => !down.has(g.id)).map((g) => leaf('received', g)),
    ...(v.reader ? leaves(v.reader) : []),
    leaf('here', by.pictures), leaf('here', by.core), leaf('here', by.account), leaf('here', by.views), leaf('here', by.stone),
    v.said.length ? knot('here', 'Who says it', said(store, v.said), { id: 'h-said' }) : '',
    leaf('here', by.days), leaf('here', by.facts), leaf('here', by.names), leaf('here', by.stops), leaf('here', by.lines),
    ...parts.groups.filter((g) => down.has(g.id)).map((g) => leaf('passed', g)),
    leaf('passed', by.near), leaf('passed', by.library),
    none.length ? knot('gap', 'Missing on this page', h`${none}`, { id: 'h-blanks' }) : '',
    by.ways ? knot('passed', 'In time', by.ways.body, { id: 'h-ways' }) : '',
    leaf('received', by.ids), leaf('received', by.remarks), leaf('received', by.sources),
    parts.end ? knot('received', 'At the end', parts.end) : '')}`;
}
