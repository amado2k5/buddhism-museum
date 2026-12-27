// Lineages: communities, each followed from whom it was received to whom it passed.
import { html, raw, page, ph, src, knot, strand, handed, word } from '../chrome.mjs';
import { HOME, find, quoted, leads, names, ownLine, ownPairs, wikiSrc, az } from '../common.mjs';

const CRUMB = [HOME, ['/lineages/', 'Lineages']];
const own = (title, by, where) => src({ title, by, where, licence: 'told in our own words', checked: false });
const tannisho = () => own('Tannishō, “A Record in Lament of Divergences”, part 6', 'The Collected Works of Shinran', 'https://shinranworks.com/related-works-by-other-authors/a-record-in-lament-of-divergences/');
const mensikova = () => own('Reviving Buddhism in Western India', 'Tereza Menšíková, Religio 33, 2025', 'https://digilib.phil.muni.cz/sites/default/files/pdf/Religio_33_2025_2_08.pdf');
const SHINRAN = 'Shinran said that he had not one disciple. If people say the nembutsu, it is because Amida works in them, and not because a teacher does.';
const SCRIPT = { 'Navayana': { Deva: 'mr' }, 'Jōdo Shinshū': { Hani: 'ja' }, 'Jogye Order': { Hang: 'ko' }, 'Drukpa Lineage': { Tibt: 'dz' } };
const URL_OF = { 'Siam Nikaya': '/lineages/siam-nikaya/', 'Navayana': '/lineages/navayana/', 'Newar Buddhism': '/lineages/newar/', 'Jōdo Shinshū': '/lineages/jodo-shinshu/', 'Drukpa Lineage': '/lineages/drukpa/' };
// Other spellings and names that the sentences of the files give, for the search only.
const ALSO = { 'Siam Nikaya': [], 'Navayana': ['Navayāna', 'Navayāna Buddhism', 'Neo-Buddhism', 'Ambedkarite Buddhism', 'New Vehicle'], 'Newar Buddhism': [], 'Jōdo Shinshū': ['Shin Buddhism', 'True Pure Land Buddhism', 'Monto-shū', 'Ikkō-shū'], 'Drukpa Lineage': ['Drukpa', 'Drukpa Kagyu', 'Dugpa'], 'Jogye Order': ['Jogye Order of Korean Buddhism', '조계종'] };

export default function (ctx) {
  const R = find(ctx), q = (r) => quoted(r, SCRIPT[r.name_en]);
  const all = Object.keys(ALSO).map(R).sort(az((r) => r.name_en));
  const make = (path, title, desc, lede, knots, after = '') => () => page({ path, title, desc, crumb: CRUMB,
    body: html`<h1>${title}</h1><p class="lede">${lede}</p>${strand(...knots())}${after}${leads}` });
  const today = (what) => knot('gap', html`<b>Passed to</b> · those who carry it today`, html`<p>${ph(what, 'we have no source from the community yet')}</p>`);
  const other = (r, more) => knot('translation', html`<b>In another language</b> · its names`, names(r, more));

  const landing = () => page({ path: '/lineages/', title: 'Lineages', desc: 'Six Buddhist communities, each with its own name, and what each says of where its teaching came from.', crumb: [HOME],
    body: html`<h1>Lineages</h1><p class="lede">Each page asks from whom a community received its teaching, and to whom it passes it on. The answers are not all of one kind.</p>
<p>Some orders trace a line of ordinations from teacher to teacher. Others see themselves in another way, and lack nothing by it. Here are two of them.</p>
${word('taught', 'Shinran, in the Tannishō', html`<p>${SHINRAN}</p>${tannisho()}`)}
${word('evidence', 'The Buddhists who follow Ambedkar', html`<p>They begin with a choice. In October 1956, in Nagpur, B. R. Ambedkar became a Buddhist, and several hundred thousand people with him.</p>${mensikova()}`)}
<p class="note">Six communities stand here in the order of the letters. The order says nothing about age, size or rank. None of them is “the” Buddhism.</p>
<ul class="roll">${all.map((r) => html`<li${raw(r.name_en === 'Jogye Order' ? ' id="jogye"' : '')}><h2>${URL_OF[r.name_en] ? html`<a href="${URL_OF[r.name_en]}">${r.name_en}</a>` : r.name_en}</h2>
${Object.keys(r.names_own).length ? ownLine(r) : html`<p>${ph('its own name, in Newar and in Nepali', 'our source has none')}</p>`}
${URL_OF[r.name_en] ? '' : html`${q(r)}<p>${ph('its page, with the line of its teachers', 'this prototype has five pages of this kind')}</p>`}</li>`)}</ul>
<p>${ph('all the other communities', 'six stand here to show the pattern')}</p>${leads}` });

  const siam = R('Siam Nikaya');
  const siamPage = make('/lineages/siam-nikaya/', 'Siam Nikaya', 'A monastic order of Sri Lanka, received from Upali Thera of Siam, and who was admitted to it.', 'A monastic order of Sri Lanka. Our source names a teacher of Siam as its founder, and a teacher of Lanka on whose initiative it began.', () => [
    knot('gap', html`<b>Before that</b>`, html`<p>${ph('from whom Upali Thera had received ordination', 'our source does not say')}</p>`),
    knot('received', html`<b>Received from</b> · Siam`, html`<h2>Upali Thera of Siam</h2><p>Our source names Upali Thera as the founder of the order.</p>${wikiSrc(siam)}`),
    knot('received', html`<b>On the initiative of</b> · a teacher of Lanka`, html`<h2>Weliwita Sri Saranankara Thera</h2><p>Our source says that the order was founded on the initiatives of this teacher, in the mid-18th century.</p>${wikiSrc(siam)}`),
    knot('here', html`<b>The order itself</b>`, html`${ownLine(siam)}${q(siam)}<p>${ph('the order in its own words', 'we have no text of the order yet')}</p>`),
    knot('passed', html`<b>Passed to</b> · from Kandy to other parts of the country`, html`<p>Our source says that the order was at first mainly around the city of Kandy, and that it has since spread to other parts of the country.</p>${wikiSrc(siam)}`),
    knot('here', html`<b>Who was admitted</b> · and who was not`, html`${word('evidence', 'Histories of the order', html`<p>King Kirti Sri Rajasinha ordered that only people of one caste, the Govigama, be admitted to the order. The first monks from Siam had ordained people of other castes too.</p>${own('The Siyam Nikaya', 'an article on the history of the order', 'https://res.cloudinary.com/di4urm47y/image/upload/v1472200379/articles/The-Siyam-Nikaya.pdf')}
<p>So people of other castes went to Burma for ordination, the first of them in 1799. From this came two more orders, the Amarapura and the Ramanna.</p>${own('The rise of Amarapura', 'Daily Mirror, Sri Lanka', 'https://www.dailymirror.lk/News-Features/The-rise-of-Amarapura/131-153377')}`)}<p>${ph('what the order says about caste today', 'we have no source from the order yet')}</p>`),
    today('the order today, in its own words'),
    other(siam),
  ]);

  const nav = R('Navayana');
  const navPage = make('/lineages/navayana/', 'Navayana', 'The Buddhists who follow B. R. Ambedkar: how they began, what he asked, and which names they use.', 'The Buddhists who follow B. R. Ambedkar. “Navayana” is a name that books often use for them.', () => [
    knot('gap', html`<b>Received from</b>`, html`<p>${ph('which texts and teachings it took up from older schools, and which it set aside', 'we have read only the beginning of Ambedkar’s own book')}</p>`),
    knot('received', html`<b>Begun by</b>`, html`<h2><a href="/persons/ambedkar/">B. R. Ambedkar</a></h2>${word('evidence', 'Tereza Menšíková, scholar of religion', html`<p>In October 1956 he became a Buddhist in Nagpur, with several hundred thousand people. Most came from castes that others called untouchable. It was also a protest against caste.</p>${mensikova()}`)}
${word('taught', 'Ambedkar, in “The Buddha and His Dhamma”', html`<p>He asks whether the four noble truths belong to the first teaching of the Buddha, or whether monks added them later. Taken as they stand, he writes, they leave people without hope.</p>${own('The Buddha and His Dhamma, introduction', 'B. R. Ambedkar', 'https://franpritchett.com/00ambedkar/ambedkar_buddha/00_intro.html')}`)}`),
    knot('here', html`<b>The community itself</b>`, html`<h2>Its names</h2><p>Its largest body is called The Buddhist Society of India, or Bharatiya Bauddha Mahasabha. “Bauddha” means Buddhist. Ambedkar founded it in 1955. In the census of India they are counted as Buddhists.</p>${mensikova()}
<p>${ph('which names they use for themselves and which they refuse, such as “Neo-Buddhist”, in their own words', 'we have no source from the community yet')}</p>${ownLine(nav)}${q(nav)}
<h2>Where Buddhists differ</h2><p>Not all Buddhists agree with what Ambedkar taught, on the four noble truths for example. Both sides have a place here. The museum gives no verdict.</p>
${word('view', 'Followers of Ambedkar', html`<p>Wikipedia gives one phrase of theirs: “application of Buddhist principles for the welfare of the many.”</p><p>${ph('what they hold, in their own words', 'we have no text of the community yet')}</p>`)}
${word('view', 'Other Buddhists', html`<p>${ph('which parts they do not accept, and why, in their own words', 'we have no text yet')}</p>`)}`),
    today('the communities that follow it, and what they do and keep'),
    other(nav),
  ]);

  const newar = R('Newar Buddhism');
  const newarPage = make('/lineages/newar/', 'Newar Buddhism', 'The Buddhism of the Newar people of the Kathmandu Valley in Nepal.', 'The Buddhism of the Newar people of the Kathmandu Valley, in Nepal.', () => [
    knot('gap', html`<b>Received from</b>`, html`<p>${ph('from which teachers and which lands it came to the valley', 'our source does not say')}</p>`),
    knot('here', html`<b>The community itself</b>`, html`<p>${ph('its own name, in the Newar language and script', 'our source has none, and the museum does not make one up')}</p>${q(newar)}<p class="note">The words about caste are Wikipedia’s, not the museum’s. Caste has played a part in other Buddhist communities too, as in the <a href="/lineages/siam-nikaya/">Siam Nikaya</a>. ${ph('how Newar Buddhists describe their own society', 'we have no source from the community yet')}</p>`),
    knot('gap', html`<b>Passed to</b>`, html`<p>${ph('who carries it today, women and men, and how it is handed on', 'we have no source yet')}</p>`),
    knot('gap', html`<b>Beside it</b> · a book of 1119`, html`${handed([['/giving/palm-leaf-1119/', 'A palm leaf dated in the Newar era', 'A monk from Nepal gave the book. The museum that keeps it does not say whether the giver was Newar.']])}`),
    other(newar),
  ]);

  const jodo = R('Jōdo Shinshū');
  const jodoPage = make('/lineages/jodo-shinshu/', 'Jōdo Shinshū', 'A Japanese tradition of Pure Land Buddhism, founded by Shinran.', 'A Japanese tradition of Pure Land Buddhism. Our source names Shinran as its founder.', () => [
    knot('gap', html`<b>Received from</b>`, html`<p>${ph('the teacher of Shinran, and the earlier teachers whom the tradition names', 'our source does not name them')}</p>`),
    knot('received', html`<b>Founded by</b>`, html`<h2>Shinran</h2><p>Our source gives the years 1173–1263.</p>${wikiSrc(jodo)}${word('taught', 'Shinran, in the Tannishō', html`<p>${SHINRAN}</p>${tannisho()}`)}`),
    knot('here', html`<b>The tradition itself</b>`, html`${ownLine(jodo)}${q(jodo)}<p>One of these names came from outside. “Ikkō-shū” is what others called this tradition. It was first the name of another group, founded by Ikkō Shunjō. Rennyo, a leader of Jōdo Shinshū in the 15th century, tried to keep the two apart.</p>${own('Honganji in the Muromachi-Sengoku Period', 'Shigeki Sugiyama, Pacific World, new series 10, 1994', 'http://www.shin-ibs.edu/documents/pwj-new/new10/02Sugiyama.pdf')}<p>${ph('the tradition in its own words', 'we have no text of it yet')}</p>`),
    today('its temples and its followers today'),
    other(jodo),
  ]);

  const druk = R('Drukpa Lineage');
  const drukPage = make('/lineages/drukpa/', 'Drukpa Lineage', 'A branch of the Kagyu school of Tibetan Buddhism.', 'A branch of the Kagyu school of Tibetan Buddhism. This page is still short.', () => [
    knot('received', html`<b>Received from</b> · the Kagyu school`, html`<p>Our source calls the lineage a branch of the Kagyu school.</p>${wikiSrc(druk)}<p>${ph('the teachers who handed it on, by name', 'our source names none')}</p>`),
    knot('here', html`<b>The lineage itself</b>`, html`${ownLine(druk)}${q(druk)}`),
    today('its branches and its teachers'),
    other(druk),
  ]);

  return {
    pages: { '/lineages/': landing, '/lineages/siam-nikaya/': siamPage, '/lineages/navayana/': navPage, '/lineages/newar/': newarPage, '/lineages/jodo-shinshu/': jodoPage, '/lineages/drukpa/': drukPage },
    records: [{ url: '/lineages/', title: 'Lineages', kind: 'Part of the museum', desc: 'six communities', names: [] },
      ...all.map((r) => ({ url: URL_OF[r.name_en] || '/lineages/#jogye', title: r.name_en, kind: 'Lineage', desc: r.countries.join(', '), own: ownPairs(r), names: [...new Set([...Object.values(r.names_own), ...ALSO[r.name_en]])] }))],
  };
}
