// Subjects shared with the sister museums. The list of homes is the museums' own agreement; it is not a source of facts.
import { html, page, ph, knot, strand, handed, figure } from '../chrome.mjs';
import { HOME, find, quoted, leads, names, ownLine, ownPairs, things } from '../common.mjs';

// Subject, its home, who else tells it: as the five museums agreed.
const LIST = [
  ['Angkor', 'Hinduism for its founding, Buddhism for its later life', 'each its own part'],
  ['Ashoka', 'Buddhism', 'Hinduism'],
  ['Barlaam and Josaphat', 'Christianity', 'Buddhism'],
  ['Bodh Gaya', 'Buddhism', 'Hinduism'],
  ['Borobudur', 'Buddhism', 'Hinduism'],
  ['The Buddha as an avatar of Vishnu', 'Hinduism', 'Buddhism, in its own words'],
  ['Dunhuang and Turfan', 'Buddhism', 'Christianity, for the texts of the Church of the East', '/shared/dunhuang/'],
  ['Ellora', 'no single home', 'Buddhism and Hinduism'],
  ['Gandhara', 'Buddhism', 'Hinduism'],
  ['The Kathmandu valley', 'no single home', 'Buddhism and Hinduism'],
  ['Nalanda', 'Buddhism', 'Hinduism'],
  ['Prambanan', 'Hinduism', 'Buddhism'],
  ['The Silk Road', 'no single home', 'Buddhism and Christianity, each its own travellers and sites'],
];

export default function (ctx) {
  const D = find(ctx)('Dunhuang');
  const landing = () => page({ path: '/shared/', title: 'Shared with the sister museums', desc: 'Subjects that this museum shares with the museums of Hinduism and Christianity, and which of them tells what.', crumb: [HOME],
    body: html`<h1>Shared with the sister museums</h1><p class="lede">Some places and stories belong to more than one faith. No faith is told here by another. Each museum gives its own account.</p>
${things('Who tells what, in the order of the letters. The home is the home of the history, not of the belief.', ['Subject', 'Its home', 'Also told by'], LIST.map(([s, h, a, u]) => [u ? html`<a href="${u}">${s}</a>` : s, h, a]))}
<p>${ph('the other pages of this list', 'one stands here to show the pattern')}</p>
<h2 class="part">The museums</h2><ul><li>Islam: <a href="https://islam.museum/">islam.museum</a>. It tells its own subjects in its own words, and this museum does not retell them.</li><li>Christianity, Hinduism, Judaism: ${ph('links', 'these museums are not open yet')}</li></ul>` });

  const dun = () => page({ path: '/shared/dunhuang/', title: 'Dunhuang', desc: 'Dunhuang in Gansu Province, China: a subject shared with the museum of Christianity.', crumb: [HOME, ['/shared/', 'Shared']],
    body: html`<h1>Dunhuang</h1><p class="lede">A city in Gansu Province, China. The caves of Mogao lie outside it. This museum tells the history of both; the museum of Christianity tells its own part.</p>${strand(
      knot('gap', html`<b>Received from</b>`, html`<p>${ph('who brought the Buddhist teaching to Dunhuang, from where and when', 'we have no source yet')}</p>`),
      knot('here', html`<b>The city itself</b>`, html`${ownLine(D)}${quoted(D)}<p class="gives">The empty brackets stand so in our copy of the sentence.</p><p class="gives">Latitude ${D.coordinates.lat.toFixed(4)}, longitude ${D.coordinates.lon.toFixed(4)}: the city, not the caves. Wikidata names no source for this point.</p>`),
      knot('here', html`<b>The caves</b> · outside the city`, html`${figure(ctx.pictures.mogao)}<p>${ph('who cut the caves, who painted them, and who gave the money', 'we have no source yet')}</p>`),
      knot('gap', html`<b>Passed to</b> · the books of Dunhuang`, html`<p>${ph('where its manuscripts are today, how they left, and who asks for them', 'we have no source yet')}</p>`),
      knot('gap', html`<b>Told in a sister museum</b>`, html`<p>The museum of Christianity tells of the texts of the Church of the East. ${ph('a link to its page', 'that museum is not open yet')}</p>`),
      knot('translation', html`<b>In another language</b> · its names`, names(D)),
    )}${handed([['/lands/#dunhuang', 'Dunhuang in the list of places'], ['/shared/', 'All shared subjects']])}${leads}` });

  return { pages: { '/shared/': landing, '/shared/dunhuang/': dun },
    records: [{ url: '/shared/', title: 'Shared with the sister museums', kind: 'Part of the museum', desc: 'who tells what', names: [] },
      { url: '/shared/dunhuang/', title: 'Dunhuang', kind: 'Shared subject', desc: 'the city, and the caves outside it', own: ownPairs(D), names: Object.values(D.names_own) }] };
}
