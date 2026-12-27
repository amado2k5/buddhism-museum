// Giving and keeping: things as gifts that were handed on, with every hand that a record names.
import { html, page, ph, knot, apart, strand, handed, word, src, figure, t } from '../chrome.mjs';
import { HOME, words, things } from '../common.mjs';

const CRUMB = [HOME, ['/giving/', 'Giving and keeping']];
const CMA = 'Cleveland Museum of Art';

export default function (ctx) {
  const O = ctx.content('objects'), C = ctx.content('cleveland').records;
  const book = C['1938.301'], leaf = C['1938.301.4.a'], colophon = C['1938.301.188.a'], kam = C['1945.172'];
  const col = colophon.inscriptions[0];
  const cma = (r) => src({ title: `${CMA}, ${r.accession_number}`, where: r.url, licence: 'CC0 1.0', checked: false });
  const states = (r, body) => word('record', `${CMA}, ${r.accession_number}`, html`${body}${cma(r)}`);
  const said = (r, field = 'description') => html`<blockquote><p>${words(r[field])}</p></blockquote>`;
  const cut = (r, from, to, field = 'description') => { const s = words(r[field]), a = s.indexOf(from), b = to ? s.indexOf(to, a) : s.length; if (a < 0 || b < 0) throw new Error(`no such words: ${from}`); return html`<blockquote><p>${s.slice(a, b).trim()}</p></blockquote>`; };
  const has = (r, w, field = 'description') => { if (!words(r[field]).includes(w)) throw new Error(`not in the record: ${w}`); };
  /** The entries of the provenance, each on its own knot, exactly as the record gives them; the last is the keeper today. */
  const hands = (r) => r.provenance.map((p, i, a) => knot(i === a.length - 1 ? 'passed' : 'received', i === a.length - 1 ? html`<b>Its keeper today</b> · ${p.date}` : html`<b>In the hands of</b> · ${p.date}`, html`<p>${p.description}</p>${cma(r)}`));
  const facts = (rows) => html`<dl class="facts">${rows.map(([a, b]) => html`<dt>${a}</dt><dd>${b}</dd>`)}</dl>`;

  const leafPage = () => page({ path: '/giving/palm-leaf-1119/', title: 'A palm leaf of 1119', desc: 'One leaf of a book that a monk from Nepal gave in 1119, and the hands through which it passed.', crumb: CRUMB,
    body: html`<h1>A palm leaf of 1119</h1><p class="lede">One leaf of a book on the Perfection of Wisdom. The book names the monk who gave it. It does not name the person who wrote it.</p>${strand(
      knot('gap', html`<b>Received from</b> · the text`, html`<p>${ph('from whom the Perfection of Wisdom in Eight Thousand Lines was received, as its tradition tells it', 'we have no source yet')}</p>`),
      knot('received', html`<b>Written by</b> · a scribe whose name we do not have`, html`${states(leaf, said(leaf))}<p>The culture field of the record names the place: ${leaf.culture[0].split('. Painting')[0]}. ${ph('the name of the scribe', 'the record and the closing words of the book do not give it')}</p>`),
      knot('received', html`<b>Given by</b> · Āryaśrīmittra, a monk from Nepal`, html`<p>The last leaf of the book, folio 188, says who gave it, and for whom:</p>
${word('evidence', 'The closing words of the book', html`<p lang="sa-Latn">${col.inscription}</p><p>${col.inscription_translation}</p>${cma(colophon)}<p class="gives">The marks in the Sanskrit are the record’s own. It does not name the translator.</p>`)}`),
      knot('here', html`<b>The leaf itself</b> · folio 4, front`, html`${figure(ctx.pictures.leaf, { lazy: false })}${facts([['Date', leaf.creation_date], ['Made of', leaf.technique], ['Size', leaf.measurements]])}${states(leaf, said(leaf, 'did_you_know'))}`),
      knot('passed', html`<b>Passed to</b> · Nepal`, html`${states(book, cut(book, 'He then brought it', 'The movement of monks'))}${states(book, cut(book, 'This manuscript was an object of worship'))}<p class="gives">“He” is the monk who gave the book. This museum shows no picture of the paintings here.</p>`),
      knot('gap', html`<b>Between Nepal and New York</b>`, html`<p>${ph('how the book left Nepal, when, and with whose consent', 'the record of its owners begins later; the museum must be asked')}</p>`),
      ...hands(leaf),
    )}<h2>What it touches</h2>${handed([['/lineages/newar/', 'Newar Buddhism', 'the museum in Cleveland dates the book by the Newar Samvat, the Newar era']])}` });

  const kamPage = () => page({ path: '/giving/kammavacha/', title: 'A Kammavacha from Myanmar', desc: 'A book for the ceremonies of monks, made in Myanmar in the 1800s, and the hands through which it passed.', crumb: CRUMB,
    body: html`<h1>A Kammavacha from Myanmar</h1><p class="lede">A book for the ceremonies of monks. Its record names two keepers, and neither of them is in Myanmar.</p>${strand(
      knot('gap', html`<b>Received from</b> · those who made it and gave it`, html`${states(kam, cut(kam, 'In premodern Burma', 'Written in black'))}<p>${ph('who had this book made, for which monastery, and who made it', 'the record speaks of such books in general and names nobody')}</p>`),
      knot('here', html`<b>The book itself</b>`, html`${figure(ctx.pictures['kammavacha-cleveland'], { lazy: false })}${facts([['Date', kam.creation_date], ['Made in', kam.culture[0]], ['Made of', kam.technique], ['Size', kam.measurements]])}
${states(kam, html`${cut(kam, 'Written in black', 'The second to last')}${said(kam, 'did_you_know')}`)}<p class="note">The text belongs to the ceremonies of monks. The picture shows the closed book. ${ph('whether its pages should be shown to every visitor', 'no monastery has been asked')}</p>`),
      knot('gap', html`<b>How it left its land</b>`, html`<p>${ph('how the book came from Myanmar to Ohio, when, and with whose consent', 'the first entry of the record begins with a question mark; the museum must be asked')}</p>`),
      ...hands(kam),
    )}` });

  // ---------- the landing page: every object of the file, in words ----------
  const NAMES = { 'The Metropolitan Museum of Art': 'Metropolitan Museum of Art, New York', 'Art Institute of Chicago': 'Art Institute of Chicago', 'Cleveland Museum of Art': 'Cleveland Museum of Art', 'The Walters Art Museum': 'Walters Art Museum, Baltimore' };
  const name = (o) => { const s = (o.title || o.object_name).replace(/""/g, '"'); const [a, b] = s.split('|'); return b ? html`${b} ${t(a, 'zh')}` : a; };
  const from = (o) => (Array.isArray(o.culture_place) ? o.culture_place.join('; ') : typeof o.culture_place === 'object' ? Object.values(o.culture_place).join(', ') : o.culture_place);
  const before = (o) => (Array.isArray(o.provenance) ? o.provenance.filter((p) => !p.description.startsWith(`The ${CMA}`)).map((p) => html`<p>${p.description}${p.date ? ` · ${p.date}` : ''}</p>`)
    : o.provenance ? html`<p>${o.provenance}</p>` : html`<p>Only the credit line: ${o.credit_line.trim()}</p>`);
  const row = (o) => [html`${o.accession === '1945.172' ? html`<a href="/giving/kammavacha/">${name(o)}</a>` : name(o)} <span class="gives">${[from(o), o.date_text].filter(Boolean).join(' · ')}</span>`, html`${before(o)}`, `${NAMES[o.museum]}, ${o.accession}`];
  const table = (cap, list) => things(cap, ['The thing, its land and its date', 'Hands before, as the record states them', 'Its keeper today'], list.map(row));
  const flag = (f) => O.objects.filter((o) => (o.flags || []).includes(f)), plain = O.objects.filter((o) => !(o.flags || []).length);
  const head = O.objects.find((o) => o.accession === '1923.97'); if (!head?.needs_provenance_check) throw new Error('the head from Xiangtangshan changed');

  const landing = () => page({ path: '/giving/', title: 'Giving and keeping', desc: 'Things that were given, kept and handed on: a palm leaf, a book for monks, bells, a robe, a bowl.', crumb: [HOME],
    body: html`<h1>Giving and keeping</h1><p class="lede">A thing in a museum was once in someone’s hands. Each page follows those hands as far as a record names them.</p>${apart(
      knot('here', html`<b>A leaf</b> · given in 1119`, html`<h2><a href="/giving/palm-leaf-1119/">A palm leaf of 1119</a></h2><p>A monk from Nepal gave the book. Its last leaf says for whom.</p>`),
      knot('here', html`<b>A book for monks</b> · 1800s`, html`<h2><a href="/giving/kammavacha/">A Kammavacha from Myanmar</a></h2><p>Two keepers are known. Who had it before them is not known.</p>`),
      knot('here', html`<b>Blocks for printing</b> · Haeinsa, Korea`, html`${figure(ctx.pictures.blocks)}<p>${ph('who carved the blocks, who had them made, and who has kept them', 'only the picture is on file')}</p>`),
    )}
<h2 class="part">Things in words</h2><p>Only the Kammavacha has a picture, on its own page. No one has looked at the pictures of the others yet.</p>
${table('Things for use and for reading', plain)}
<h2 class="part">Relics</h2><div class="warn"><b>With care</b> The museums call these two things reliquaries. A relic may be a part of a person who died. So they stand here in words, and no picture is offered.</div>
${table('Two reliquaries', flag('relic'))}<p>${ph('what lies in the first one, and whether any of it is from a body', 'the record says “with contents” and names copper, bronze, gold and crystal')}</p>
<h2 class="part">Images of the Buddha and of other holy figures</h2><p>These things show holy figures. This page names them and shows no picture of them. An image of a holy figure is never an ornament here.</p>
${table('Things that show a holy figure', flag('holy-figure').filter((o) => o !== head))}<p class="note">One title says “Tantric”. Some images are kept for those who have been admitted to a practice. ${ph('whether this one may be shown', 'nobody of that tradition has been asked')}</p>
<h2 class="part" id="cut-from-a-cave">Taken, not given: a head from a cave</h2>
<p>The museum in Cleveland has a stone head of the Buddha. It comes from the caves of Xiangtangshan in northern China, where it was made in the years 550 to 577.</p>
${word('evidence', 'The Xiangtangshan Caves Project, University of Chicago', html`<p>From about 1909 on, thieves cut figures out of these caves and sold them on the art market. Nearly all heads and hands of the figures that still stand there are gone.</p>${src({ title: 'Xiangtangshan Caves Project', by: 'Center for the Art of East Asia, University of Chicago', where: 'https://xts.uchicago.edu/', licence: 'told in our own words', checked: false })}${src({ title: 'Worshipped, Plundered, and Digitized', by: 'Humanities, November/December 2010', where: 'https://www.neh.gov/humanities/2010/novemberdecember/feature/worshipped-plundered-and-digitized', licence: 'told in our own words', checked: false })}`)}
${table('The head, in words', [head])}
<p>The story of this head before 1923 is not known. ${ph('who cut it from its cave, when, and through whose hands it went', 'the museum’s record begins with C. T. Loo, who gave it; the museum must be asked')}</p>
<p class="note">Titles, dates and names of owners are the museums’ own words, copied by a program. […] stands where the name of a private giver or dealer is left out, because the records do not say that the person has died. ${Object.entries(O.licences).map(([m, l], i) => html`${i ? '; ' : ''}${m}: ${l}`)}. None of it is checked by any person.</p>
<h2 class="part" id="not-shown">What this museum does not show, and why</h2>
<ul><li>Human remains and relics carry a mark in our records. A record with that mark stands here in words.</li>
<li>We show no photographs of the dead, the wounded or the detained of modern times.</li>
<li>We make no portrait by AI of a real person or of any holy figure.</li>
<li>Some images and texts are kept for the initiated. They are to carry a mark too, and are not shown.</li>
<li>A picture of a holy figure is never put into a link preview.</li></ul>
<p>The reason is simple: these are living faiths. A record can miss such a mark, because the marks were made from words alone. So no picture is used before someone has looked at it.</p>
<p>${ph('what the communities themselves ask of a museum that keeps relics', 'none has been asked yet')}</p>` });

  has(book, 'Aryashrimittra'); has(leaf, 'a monk from Nepal');
  const objName = (o) => (o.title || o.object_name).replace(/""/g, '"').split('|').pop();
  return {
    pages: { '/giving/': landing, '/giving/palm-leaf-1119/': leafPage, '/giving/kammavacha/': kamPage },
    records: [{ url: '/giving/', title: 'Giving and keeping', kind: 'Part of the museum', desc: 'things that were given, kept and handed on', names: [] },
      { url: '/giving/palm-leaf-1119/', title: 'A palm leaf of 1119', kind: 'Thing', desc: `${CMA}, ${leaf.accession_number}`, names: [leaf.title, 'Ashtasahasrika Prajnaparamita-sutra', 'Perfection of Wisdom in Eight Thousand Lines', 'Āryaśrīmittra', 'Aryashrimittra', leaf.accession_number] },
      { url: '/giving/kammavacha/', title: 'A Kammavacha from Myanmar', kind: 'Thing', desc: `${CMA}, ${kam.accession_number}`, names: [kam.title, kam.accession_number] },
      ...O.objects.filter((o) => o.accession !== '1945.172').map((o) => ({ url: o === head ? '/giving/#cut-from-a-cave' : '/giving/', title: objName(o), kind: 'Thing, in words', desc: `${NAMES[o.museum]}, ${o.accession}`, own: /\|/.test(o.title || '') ? [[o.title.split('|')[0], 'zh', 'Chinese']] : [], names: [o.accession, ...(o.title || '').split('|')].filter(Boolean) }))],
  };
}
