// Persons: from whom each received, and to whom each passed it on. Every date shows the source that our source names, or that it names none.
import { html, page, ph, knot, strand, handed, word, t } from '../chrome.mjs';
import { HOME, find, quoted, leads, names, ownLine, ownPairs, facts, wikiSrc, az } from '../common.mjs';

const P = [
  { name: 'B. R. Ambedkar', url: '/persons/ambedkar/', title: 'B. R. Ambedkar', langs: {}, also: [['Bhimrao Ramji Ambedkar', 'en', '']] },
  { name: 'Dharmachari Guruma', url: '/persons/dharmachari-guruma/', title: 'Dharmachari Guruma', langs: { Deva: 'ne' }, also: [['धर्मचारी गुरुमाँ', 'ne', 'Nepali'], ['Dharmachāri Gurumā', 'en', ''], ['Laxmi Nāni Tulādhar', 'en', '']] },
  { name: 'Kim Il-yeop', url: '/persons/kim-iryeop/', title: 'Kim Iryeop', langs: { Hang: 'ko', Hani: 'ko-Hani' }, also: [['金一葉', 'ko-Hani', 'Korean, in Chinese characters'], ['김원주', 'ko', 'Korean, her given name'], ['金元周', 'ko-Hani', 'Korean, in Chinese characters, her given name'], ['Kim Il-yeop', 'en', ''], ['Kim Iryŏp', 'en', ''], ['Kim Wonju', 'en', '']] },
  { name: 'Ōtagaki Rengetsu', url: '/persons/rengetsu/', title: 'Ōtagaki Rengetsu', langs: { Hani: 'ja' }, also: [] },
];

export default function (ctx) {
  const R = find(ctx), by = Object.fromEntries(P.map((p) => [p.url, { ...p, r: R(p.name) }]));
  for (const p of Object.values(by)) for (const [n] of p.also) if (n !== p.name && !p.r.statement.text.includes(n)) throw new Error(`not in the file: ${n}`);
  const make = (url, desc, lede, knots) => () => { const p = by[url]; return page({ path: url, title: p.title, desc, crumb: [HOME, ['/persons/', 'Persons']],
    body: html`<h1>${p.title}</h1><p class="lede">${lede}</p>${strand(...knots(p, p.r))}${leads}` }); };
  const gap = (label, what, why) => knot('gap', html`<b>${label}</b>`, html`<p>${ph(what, why)}</p>`);
  const more = (p, keep) => p.also.filter(([, l]) => keep.includes(l)).map(([n, l, w]) => html`<li><span class="own">${t(n, l)}</span> <span class="gives">${w} · in the sentence of Wikipedia above</span></li>`);

  const landing = () => page({ path: '/persons/', title: 'Persons', desc: 'Four persons, from whom each received and to whom each passed it on.', crumb: [HOME],
    body: html`<h1>Persons</h1><p class="lede">Nobody here stands alone. Each page asks from whom a person received, and to whom they passed it on.</p>
<p class="note">Four persons stand here in the order of the letters.</p>
<ul class="roll">${Object.values(by).sort(az((p) => p.title.replace(/^B\. R\. /, ''))).map((p) => html`<li><h2><a href="${p.url}">${p.title}</a></h2>${ownLine(p.r)}${p.name === 'Dharmachari Guruma' ? html`<span class="own">${t(p.also[0][0], 'ne')}</span>` : ''}</li>`)}</ul>
<p>${ph('more persons, of every land and school', 'four stand here to show the pattern')}</p>${leads}` });

  const ren = make('/persons/rengetsu/', 'A Buddhist nun of Japan, poet and potter.', 'A Buddhist nun of Japan. Our source also calls her a poet, a potter, a painter and a calligrapher.', (p, r) => [
    gap('Received from', 'who ordained her, and who taught her to write and to work clay', 'our source does not say'),
    knot('here', html`<b>Her life</b>`, html`${ownLine(r)}${quoted(r, p.langs)}${facts(r)}`),
    gap('Passed to', 'her poems and her pots, who holds them, and who learned from her', 'we have no source yet'),
    knot('translation', html`<b>In another language</b> · her name`, names(r)),
  ]);

  const dha = make('/persons/dharmachari-guruma/', 'A Nepalese anagarika who was expelled from Kathmandu by the government for her religious activities.', 'The government expelled her from Kathmandu for her religious activities. Our source says so in one sentence, and this page adds nothing to it.', (p, r) => [
    gap('Received from', 'who taught her, and where and from whom she took her vows', 'our source does not say'),
    knot('here', html`<b>Her life</b>`, html`<span class="own">${t(p.also[0][0], 'ne')}</span> ${quoted(r, p.langs)}${facts(r)}`),
    knot('gap', html`<b>Sent out of Kathmandu</b> · each step needs a source`, html`${word('record', 'What our source states', html`<p>She was expelled from Kathmandu. The government did it. The reason given is her religious activities.</p>${wikiSrc(r)}`)}
<ul class="hand"><li>${ph('the year', 'our source names none')}</li><li>${ph('who gave the order, and under which law', 'our source does not say')}</li><li>${ph('who was sent out with her', 'our source does not say whether anyone was')}</li><li>${ph('where she went, and whether she came back', 'our source does not say')}</li><li>${ph('her own words about it', 'our source calls her a poet and a writer; we have no text of hers yet')}</li></ul>`),
    gap('Passed to', 'whom she taught, and the houses of nuns that remember her', 'our source says only that she was “an influential figure in the revival of Theravada Buddhism in Nepal”'),
    knot('translation', html`<b>In another language</b> · her name`, names({ ...r, names_missing: ['new'] }, more(p, ['ne']))),
  ]);

  const amb = make('/persons/ambedkar/', 'Indian jurist and social reformer, founder of the Navayana school of Buddhism.', 'Jurist and social reformer in India, and founder of the Navayana school of Buddhism.', (p, r) => [
    gap('Received from', 'from which teachers and texts Ambedkar learned of Buddhism', 'our source does not say'),
    knot('here', html`<b>The life</b>`, html`${ownLine(r)}${quoted(r, p.langs)}${facts(r)}<p>${ph('Ambedkar’s own words on Buddhism', 'we have only the beginning of one book')}</p>`),
    knot('passed', html`<b>Passed to</b> · a school of Buddhism`, html`${handed([['/lineages/navayana/', 'Navayana', 'Our source says that Ambedkar founded and developed it.']])}${wikiSrc(R('Navayana'))}`),
    knot('gap', html`<b>Told in a sister museum</b> · caste and untouchability`, html`<p>The museum of Hinduism tells of caste and untouchability. Its address is to be https://hinduism.islam.museum/. ${ph('a link to its page', 'that page does not exist yet')}</p>`),
    knot('translation', html`<b>In another language</b> · the name`, names(r)),
  ]);

  const kim = make('/persons/kim-iryeop/', 'A Korean writer, journalist and Buddhist nun.', 'Writer, journalist, feminist activist and Buddhist nun, in the words of our source.', (p, r) => [
    gap('Received from', 'who ordained her, and who taught her', 'our source does not say'),
    knot('here', html`<b>Her life</b>`, html`${ownLine(r)}${quoted(r, p.langs)}${facts(r)}
<p><b>Two dates of death.</b> The sentence of Wikipedia gives 28 May 1971. Wikidata gives 28 January 1971. The museum has not yet found out which is right.</p>`),
    gap('Passed to', 'her writings, and who reads them today', 'we have no source yet'),
    knot('translation', html`<b>In another language</b> · her names`, html`${names(r, more(p, ['ko', 'ko-Hani']))}<p class="gives">In Latin letters the files spell her name in three ways: Kim Iryeop, Kim Iryŏp, Kim Il-yeop.</p>`),
  ]);

  return {
    pages: { '/persons/': landing, '/persons/rengetsu/': ren, '/persons/dharmachari-guruma/': dha, '/persons/ambedkar/': amb, '/persons/kim-iryeop/': kim },
    records: [{ url: '/persons/', title: 'Persons', kind: 'Part of the museum', desc: 'four persons', names: [] },
      ...Object.values(by).map((p) => ({ url: p.url, title: p.title, kind: 'Person', desc: '', own: [...ownPairs(p.r), ...p.also.filter(([, l]) => l !== 'en')], names: [...new Set([...Object.values(p.r.names_own), ...p.also.map(([n]) => n)])] }))],
  };
}
