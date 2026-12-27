// The lists: one leaf for each kind, the lands on a map, and every page by name.
import { landCredit, placeMap } from '#engine/site/design/map.ts';
import { rows, type ListSheet, type NamesSheet } from '#engine/site/design/layout.ts';
import { name } from '#engine/site/kit/parts.ts';
import type { Row } from '#engine/site/kit/views.ts';
import { langName } from '#engine/site/lib/labels.ts';
import { h, type Raw } from '#engine/site/lib/html.ts';
import { apart, knot } from './shell.ts';

const entry = (x: Row, map: boolean): Raw => h`<li${map ? h` data-place="${x.r.slug}"` : ''}><h3>${x.url ? h`<a href="${x.url}">${x.label}</a>` : x.label}</h3>${x.names.map((n) => h`<span class="own">${name(n.text, n.lang)} <small>${langName(n.lang)}</small></span>`)}<p class="gives">${[x.kind, x.when].filter(Boolean).join(' · ')}</p>${x.desc ? h`<p>${x.desc}</p>` : ''}</li>`;

export function list(p: ListSheet): Raw {
  const { store, cls, page } = p;
  const first = h`<div class="open"><p class="kind">${p.count}</p><h1>${p.list.title}</h1><p class="lede">${p.list.lede}</p></div>`;
  const map = cls === 'place' && page.n === 1 ? placeMap(store, p.items, { projection: 'naturalEarth', lon0: 100, bounds: [64, -11, 150, 52], tol: 0.4, label: 'Map with the places of the museum. The list below holds the same places.', words: { closer: '+', farther: '−', whole: 'Whole map' } }) : '';
  const groups = p.kinds.length > 1 ? p.kinds.map((k) => ({ label: k.label, rows: k.rows })) : [{ label: 'A to Z', rows: page.rows }];
  const body = h`${apart(groups.map((g) => knot('received', g.label, h`<ul class="roll">${g.rows.map((x) => entry(x, cls === 'place'))}</ul>`, { id: `h-${g.rows[0]!.r.kind}` })))}${p.pager}`;
  return h`${p.crumbs}${first}${map ? h`<div data-ui="map"><section aria-labelledby="h-map"><h2 class="vh" id="h-map">The map</h2><figure class="lands map">${map}</figure><p class="note">Choose a mark to open its page. With scripts you can come closer, and drag the map. ${landCredit}</p></section>${body}</div>` : body}`;
}

export const names = (p: NamesSheet): Raw => h`${p.crumbs}
<div class="open"><p class="kind">${p.count}</p><h1>${p.title}</h1><p class="lede">${p.lede}</p>${p.letters}</div>
${apart(p.parts.map((x) => knot('received', x.letter, rows(p.store, x.rows), { id: `h-l-${x.letter.toLowerCase()}` })))}${p.pager}`;
