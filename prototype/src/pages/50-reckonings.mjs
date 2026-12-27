// Days and reckonings: a day under its names, today in several calendars, and one sound.
import { html, page, ph, knot, apart, strand, handed, src } from '../chrome.mjs';
import { HOME, find, quoted, leads, names, ownPairs, LANG } from '../common.mjs';

const CRUMB = [HOME, ['/reckonings/', 'Days and reckonings']];
const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen'];
// Each calendar has a plain name. The words under the list say that the browser computes them.
const CALS = { gregorian: 'Civil calendar (Gregorian)', buddhist: 'Calendar with the Buddhist year', japanese: 'Japanese calendar, with the year of the era', indian: 'Indian national calendar' };

export default function (ctx) {
  const V = find(ctx)('Vesak'), snd = ctx.content('sound');
  const n = Object.keys(V.names_own).length, count = NUM[n];
  const eastern = ['zh', 'ja', 'ko'].filter((l) => V.names_own[l]).map((l) => LANG[l]);
  const today = () => html`<div data-ui="calendars" data-as="dl" data-cals="${Object.keys(CALS).join(',')}" data-names="${JSON.stringify(CALS)}" data-say-none="this browser cannot work it out"><p>${ph('today in several calendars', 'the page works this out in your browser, and scripts are off')}</p></div>
<p class="note">Your own browser computes these dates. No person has checked them against a printed calendar of any Buddhist community. They do not say on which day a land keeps Vesak.</p>`;

  const landing = () => page({ path: '/reckonings/', title: 'Days and reckonings', desc: 'A day under its many names, today in several calendars, and a recording of chanting.', crumb: [HOME],
    body: html`<h1>Days and reckonings</h1><p class="lede">A day is handed on too. It goes by one name here and by another there.</p>${apart(
      knot('here', html`<b>A day</b>`, html`<h2><a href="/reckonings/vesak/">Vesak</a></h2><p>A festival with names in ${count} languages. It is not one day everywhere: in Japan the birthday of the Buddha is kept on 8 April.</p>`),
      knot('gap', html`<b>Other days</b>`, html`<p>${ph('other days of the year, land by land', 'we have no calendar of a Buddhist community yet')}</p>`),
    )}
<h2 class="part">Today in several calendars</h2>${today()}
<h2 class="part">Sound</h2>
<figure class="sound" data-ui="sound"><audio controls preload="none" src="/pictures/${snd.file}"></audio><p data-sound-away hidden>The recording cannot be played here just now. The words below still say what it is.</p>
<figcaption><b>${snd.title}</b> · ${snd.seconds} seconds · Recording: ${snd.by}, ${snd.licence}</figcaption></figure>
<p>Nobody of the museum has listened to this recording. The monks are not named. No word says whether they agreed to be recorded.</p>
<p>${ph('what is chanted, by whom and on what day', 'the file does not say')}</p>${src({ title: 'Wikimedia Commons', where: snd.source, licence: snd.licence, checked: false })}${leads}` });

  const vesak = () => page({ path: '/reckonings/vesak/', title: 'Vesak', desc: `Vesak under its names in ${count} languages, and today in several calendars.`, crumb: CRUMB,
    body: html`<h1>Vesak</h1><p class="lede">A Buddhist festival with names in ${count} languages. It is not one day for all Buddhists.</p>${strand(
      knot('gap', html`<b>Received from</b>`, html`<p>${ph('what the day recalls, as each tradition tells it, and from whom it was received', 'the sentence on file does not say')}</p>`),
      knot('here', html`<b>The day itself</b>`, quoted(V)),
      knot('parallel', html`<b>In Japan</b> · another day, another name`, html`<p>In Japan the birthday of the Buddha is on 8 April. It is called Kanbutsue, and also Hana Matsuri, the Flower Festival. People pour hydrangea tea over a small image of the Buddha as a child.</p>${src({ title: 'Uzuki (April)', by: 'National Diet Library of Japan', where: 'https://www.ndl.go.jp/en/imagebank/column/uzuki', licence: 'told in our own words', checked: false })}<p>This date has been fixed since Japan took the Gregorian calendar in 1873.</p>${src({ title: 'Remembering Buddhas in Japan', by: 'OUPblog, Oxford University Press, May 2015', where: 'https://blog.oup.com/2015/05/remembering-buddhas-japan/', licence: 'told in our own words', checked: false })}`),
      knot('passed', html`<b>Passed to</b> · the lands that keep it`, html`<p>The sentence names South Asia, Southeast Asia, Tibet and Mongolia. Wikidata also has names for it in ${eastern.slice(0, -1).join(', ')} and ${eastern.at(-1)}.</p><p>${ph('which land keeps it on which day, and by whose reckoning', 'we have no source yet')}</p>`),
      knot('translation', html`<b>In another language</b> · ${count} names`, html`${names(V)}<p class="gives">The Pali name is in Brahmi script. The museum has no web font for it, so your device may show empty boxes. The sentence above spells the Pali name Vesākha and the Sanskrit name vaiśākha. It also gives Buddha Jayanti, Buddha Purnima, Visak Bochea and Buddha Day.</p>`),
    )}<h2 class="part">Today in several calendars</h2>${today()}
${handed([['/reckonings/', 'All days and reckonings']])}${leads}` });

  for (const w of ['Vesākha', 'vaiśākha', 'Buddha Jayanti', 'Buddha Purnima', 'Visak Bochea', 'Buddha Day', 'South Asia', 'Southeast Asia', 'Tibet', 'Mongolia']) if (!V.statement.text.includes(w)) throw new Error(`not in the sentence: ${w}`);
  return { pages: { '/reckonings/': landing, '/reckonings/vesak/': vesak },
    records: [{ url: '/reckonings/', title: 'Days and reckonings', kind: 'Part of the museum', desc: 'days, calendars and a sound', names: [] },
      { url: '/reckonings/vesak/', title: 'Vesak', kind: 'Day', desc: `names in ${count} languages`, own: ownPairs(V), names: [...Object.values(V.names_own), 'Vesākha', 'vaiśākha', 'Buddha Jayanti', 'Buddha Purnima', 'Visak Bochea', 'Buddha Day', 'Kanbutsue', 'Hana Matsuri', 'Flower Festival'] }] };
}
