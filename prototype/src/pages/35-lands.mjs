// Lands: a map of Asia, the same places as a list, and two places in full.
import { html, page, ph, knot, strand, handed, word, src, t, figure } from '../chrome.mjs';
import { mapper, landPath } from '../../../../religions-engine/prototype-kit/map.mjs';
import { HOME, find, quoted, leads, names, ownLine, ownPairs, wikiSrc, wdSrc, az, slug, LANG } from '../common.mjs';

const LAND = new URL('../../content/land-110m.json', import.meta.url); // Natural Earth, public domain
const CRUMB = [HOME, ['/lands/', 'Where it lives']];
// Where each name stands beside its mark, and the thin line that leads to it when the name stands farther off.
const AT = { lumbini: [-6, -40, 'end'], kushinagar: [22, -26, 'start'], sarnath: [0, 52, 'end'], pataliputra: [26, -3, 'start'], 'bodh-gaya': [24, 24, 'start'], sanchi: [-18, 36, 'end'],
  ujjain: [-10, 5, 'end'], mathura: [-10, 5, 'end'], taxila: [10, 5, 'start'], bamiyan: [10, -4, 'start'], dunhuang: [-10, 5, 'end'], kanchipuram: [10, 5, 'start'], madurai: [-10, 5, 'end'], anuradhapura: [10, 5, 'start'] };
const LINK = { sarnath: '/lands/sarnath/', lumbini: '/lands/lumbini/', dunhuang: '/shared/dunhuang/' };

export default function (ctx) {
  const R = find(ctx), ple = ctx.content('places'), five = ['Sarnath', 'Kushinagar', 'Lumbini', 'Sanchi Stupa', 'Dunhuang'].map(R);
  const S = Object.fromEntries(five.map((r) => [r.name_en, r]));
  const [PALI, EN, ZH] = ctx.content('sn-56-11').versions;
  const line = (v, k) => v.lines.find(([x]) => x === k)[1];
  const places = [
    ...five.map((r) => ({ id: slug(r.name_en.replace(' Stupa', '')), name: r.name_en.replace(' Stupa', ''), lat: r.coordinates.lat, lon: r.coordinates.lon, r })),
    // Bamiyan has two records: the town stands on the map, the second is named in its entry.
    ...ple.places.filter((p) => p.pleiades_id !== '122728089').map((p) => ({ id: slug(p.sought), name: p.sought, lat: p.latitude, lon: p.longitude, p })),
  ].sort(az((x) => x.name));
  const pleSrc = (p) => src({ title: `Pleiades ${p.pleiades_id}, “${p.title}”`, where: p.uri, licence: ple.licence, checked: false });
  const deg = (x) => html`<p class="gives">Latitude ${x.lat.toFixed(2)}, longitude ${x.lon.toFixed(2)}${x.r ? '. Wikidata names no source for this point.' : ''}</p>`;
  const written = (p) => p.names.filter((n) => n.nameAttested && LANG[n.nameLanguage] && n.nameAttested !== p.sought);

  const m = mapper({ projection: 'naturalEarth', lon0: 100, bounds: [64, -11, 150, 52], width: 1000 });
  const land = landPath(LAND, m, 0.6);
  const mark = (x) => { const [cx, cy] = m.pt(x), [dx, dy, side] = AT[x.id], far = Math.hypot(dx, dy) > 14;
    return html`<a class="pl" data-place="${x.id}" href="${LINK[x.id] || '#' + x.id}" aria-label="${x.name}"><g transform="translate(${cx} ${cy})"><g class="still">${far ? html`<line x1="0" y1="0" x2="${dx}" y2="${dy}"/>` : ''}<circle r="4"/><text x="${dx + (far ? (side === 'end' ? -3 : 3) : 0)}" y="${dy + (far ? 4 : 0)}" text-anchor="${side}" aria-hidden="true">${x.name}</text></g></g></a>`; };

  const entry = (x) => html`<li id="${x.id}" data-place="${x.id}"><h3>${LINK[x.id] ? html`<a href="${LINK[x.id]}">${x.name}</a>` : x.name}</h3>
${x.r ? html`${ownLine(x.r)}${x.id === 'kushinagar' ? word('tradition', 'As our source tells it', html`<p>Kushinagar is held to be the place where the Buddha died.</p>${wikiSrc(x.r)}`) : ''}
${x.id === 'dunhuang' ? html`<p>The mark is the city. The Mogao caves lie outside it.</p>` : ''}${x.id === 'sanchi' ? quoted(x.r) : ''}${deg(x)}${wdSrc(x.r)}`
    : html`${written(x.p).length ? written(x.p).map((n) => html`<p>${t(n.nameAttested, n.nameLanguage)} <span class="gives">${LANG[n.nameLanguage]}</span></p>`) : html`<p>${ph('its name in its own script', 'our source gives Latin letters only')}</p>`}
${x.id === 'bamiyan' ? html`<p>${ph('which record is the town', 'two entries fit, and we have not settled it yet')}</p><p>A second record, “Buddhas of Bamyan”, gives a point close by. ${ph('the Buddhas of Bamiyan, and what was done to them', 'we have no source yet')}</p>` : ''}${deg(x)}${pleSrc(x.p)}`}</li>`;

  const landing = () => page({ path: '/lands/', title: 'Where it lives', desc: 'Old sites on a map of Asia and in a list, and the places that are still missing.', crumb: [HOME],
    body: html`<h1>Where it lives</h1><p class="lede">${places.length} places, on a map and in a list. The map draws no borders and no arrows.</p>
<p>These are old sites, most of them in India and its neighbours. The map does not show where most Buddhists live today. These places are still to come:</p>
<ul>${[['Patan, in the valley of Kathmandu', 'we have no point for it yet'], ['Nagpur, where Ambedkar became a Buddhist in 1956', 'we have no point for it yet'], ['Kyoto, and other places in Japan', 'we have no points for them yet'], ['places in Korea, Vietnam, Thailand, Cambodia, Laos, Myanmar, Mongolia and Tibet', 'we have no points for them yet'], ['places outside Asia', 'we have no points for them yet']].map(([a, b]) => html`<li>${ph(a, b)}</li>`)}</ul>
<div class="lands" data-ui="map" data-say-shown="{n} places shown">
<div class="frame" role="region" aria-label="Map of Asia. It can be wider than the screen." tabindex="0"><svg viewBox="0 0 ${m.width} ${m.height}" role="group" aria-label="Map of Asia with ${places.length} places. The list below holds the same places."><path class="land" d="${land}"/>${places.map(mark)}</svg></div>
<div class="tools" data-map-tools hidden><button type="button" data-zoom="in">Closer</button><button type="button" data-zoom="out">Farther</button><button type="button" data-zoom="reset">Whole map</button></div>
<p class="note">Natural Earth projection, centred on 100 degrees east. The east and the south-east are empty: we have no place there with a point yet. That is our gap. It says nothing about those lands.</p>${src({ title: 'Land: Natural Earth, 1:110 million', licence: 'public domain' })}
<h2 class="part">The same places, by name</h2>
<ul class="roll">${places.map(entry)}</ul>
<p>${ph('why each of these places belongs in this museum', 'our sources give little more than a name and a point')}</p></div>
<h2 class="part">Lands and the language of the canon</h2>
<p>The text page of this museum shows a discourse in three old languages: <a href="/thread/first-discourse/#pi">Pali</a>, <a href="/thread/first-discourse/#lzh">Chinese</a> and <a href="/thread/first-discourse/#bo">Tibetan</a>. They are here only the languages of those three versions.</p>
<p>${ph('which lands keep the canon in Pali, in Chinese or in Tibetan, and which in none of the three', 'no source for this grouping is on file')}</p>
<h2 class="part">One more place</h2>${figure({ ...ctx.pictures.taktsang, kept: '', note: 'Paro valley, Bhutan' })}<p>${ph('who built Taktsang, and who keeps it', 'only the picture is on file')}</p>
<h2 class="part">Follow a land further</h2>
${handed([['/shared/dunhuang/', 'Dunhuang', 'a subject shared with a sister museum'], ['/histories/', 'Hard histories', 'Myanmar and others']])}${leads}` });

  const sar = S.Sarnath, lum = S.Lumbini;
  if (!line(ZH, 'SA 379, paragraph 2').includes(sar.names_own.zh) || !sar.statement.text.includes('Isipatana')) throw new Error('the names of Sarnath do not stand where the page says');
  const sarnath = () => page({ path: '/lands/sarnath/', title: 'Sarnath', desc: 'Sarnath in Uttar Pradesh, India: held to be the place of the Buddha’s first discourse.', crumb: CRUMB,
    body: html`<h1>Sarnath</h1><p class="lede">A town in Uttar Pradesh, India. It is held to be the place where the Buddha first taught.</p>${strand(
      knot('received', html`<b>Received from</b> · a discourse in Pali`, html`${word('tradition', 'The discourse SN 56.11', html`<p lang="pi-Latn">${line(PALI, 'sn56.11:1.1')}</p><p>${line(EN, 'sn56.11:1.1')}</p>${src({ title: PALI.edition, licence: PALI.licence })}${src({ title: EN.edition, by: `translated by ${EN.translator}`, licence: EN.licence })}`)}<p>Wikipedia gives Isipatana Deer Park as another name for Sarnath.</p>`),
      knot('parallel', html`<b>In Chinese</b> · a parallel, not a translation of the Pali`, html`${word('tradition', 'The discourse SA 379', html`<p lang="lzh">${line(ZH, 'SA 379, paragraph 2')}</p>${src({ title: ZH.edition, licence: ZH.licence })}`)}<p>The Chinese name of the town in Wikidata, ${t(sar.names_own.zh, 'zh')}, stands in this line.</p>`),
      knot('here', html`<b>The town itself</b>`, html`${ownLine(sar)}${quoted(sar)}<p class="note">The second sentence states a tradition as if it were a finding. This page keeps the two apart.</p><p class="gives">Latitude ${sar.coordinates.lat.toFixed(4)}, longitude ${sar.coordinates.lon.toFixed(4)}. Wikidata names no source for this point.</p>`),
      knot('gap', html`<b>What the ground shows</b>`, word('evidence', 'Inscriptions and excavations', html`<p>${ph('what was found at Sarnath, how old it is, and who says so', 'we have no report yet')}</p>`)),
      knot('passed', html`<b>Passed to</b>`, html`${handed([['/thread/first-discourse/', 'The discourse in four versions']])}<p>${ph('who comes to Sarnath today, and from which lands', 'we have no source yet')}</p>`),
      knot('translation', html`<b>In another language</b> · its names`, html`${names(sar)}<p class="gives">The sentence above gives more names in Latin letters: Deer Park, Sarangnath, Isipatana Deer Park, Rishipattana, Migadaya, Mrigadava.</p>`),
    )}<p><a href="/lands/#sarnath">Sarnath in the list of places</a></p>${leads}` });

  const lumbini = () => page({ path: '/lands/lumbini/', title: 'Lumbini', desc: 'Lumbini in Nepal: held to be the place where the Buddha was born.', crumb: CRUMB,
    body: html`<h1>Lumbini</h1><p class="lede">A place of pilgrimage in Nepal. It is held to be the place where the Buddha was born.</p>${strand(
      knot('received', html`<b>Received from</b> · sacred texts and commentaries`, html`${word('tradition', 'Buddhist texts, as our source sums them up', html`<p>Queen Maya is held to have given birth to Siddhartha Gautama, the Buddha, in Lumbini.</p>${wikiSrc(lum)}`)}<p>${ph('the texts themselves, by name and in their own words', 'we have none of them yet')}</p>`),
      knot('here', html`<b>The place itself</b>`, html`${ownLine(lum)}${quoted(lum)}<p>Our source gives one date for the birth. ${ph('the other dates that traditions and scholars give', 'we have no source yet')}</p><p class="gives">Latitude ${lum.coordinates.lat.toFixed(4)}, longitude ${lum.coordinates.lon.toFixed(4)}. Wikidata names no source for this point.</p>`),
      knot('gap', html`<b>What the ground shows</b>`, word('evidence', 'Inscriptions and excavations', html`<p>${ph('what the old inscriptions at this place say, how old they are, and who read them', 'we have no source yet')}</p>`)),
      knot('gap', html`<b>Passed to</b>`, html`<p>${ph('who keeps Lumbini, and who comes there today', 'we have no source yet')}</p>`),
      knot('translation', html`<b>In another language</b> · its names`, names(lum)),
    )}<p><a href="/lands/#lumbini">Lumbini in the list of places</a></p>${leads}` });

  return {
    pages: { '/lands/': landing, '/lands/sarnath/': sarnath, '/lands/lumbini/': lumbini },
    records: [{ url: '/lands/', title: 'Where it lives', kind: 'Part of the museum', desc: `${places.length} places on a map and in a list`, names: [] },
      ...places.filter((x) => x.id !== 'dunhuang').map((x) => ({ url: LINK[x.id] || `/lands/#${x.id}`, title: x.name, kind: 'Place', desc: LINK[x.id] ? '' : 'an entry in the list of places',
        own: x.r ? ownPairs(x.r) : written(x.p).map((n) => [n.nameAttested, n.nameLanguage, LANG[n.nameLanguage]]),
        names: x.r ? [x.r.name_en, ...Object.values(x.r.names_own), ...(x.id === 'sarnath' ? ['Deer Park', 'Sarangnath', 'Isipatana Deer Park', 'Rishipattana', 'Migadaya', 'Mrigadava'] : x.id === 'kushinagar' ? ['Kusinārā', 'Kuśinagara'] : [])]
          : [...new Set(x.p.names.flatMap((n) => [n.nameAttested, n.nameTransliterated]).filter(Boolean))] }))],
  };
}
