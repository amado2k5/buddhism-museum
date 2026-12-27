// The first screen: one text, followed along its thread, in the words with which each version opens.
import { html, raw, page, ph, src, knot, strand, fork, handed, t, figure } from '../chrome.mjs';
import { about } from '../reader.mjs';

export default function (ctx) {
  const d = ctx.content('sn-56-11'); const [P, E, C, T] = d.versions;
  const seg = (v, r) => v.lines.find(([x]) => x === r)[1];
  const tib = T.lines[0][1] + T.lines[1][1]; const a = tib.indexOf('འདི་སྐད་བདག'); const b = tib.indexOf('།', tib.indexOf('བཞུགས', a));
  if (a < 0 || b < 0) throw new Error('the opening of the Tibetan was not found');
  return { pages: { '/': () => page({ path: '/', title: 'One text, handed on', desc: 'A museum of Buddhism that follows each thing along its thread: from whom it was received, and to whom it passed.',
    body: html`<div class="open"><h1>One text, handed on</h1><p class="lede">This is how one discourse opens in three languages. The Chinese and the Tibetan are parallels. They are not translations of the Pali.</p></div>
${strand(
  knot('gap', html`<b>Spoken</b> · before anything was written`, html`<p>${ph('how the discourses were kept by voice, and by whom', 'we have no source yet')}</p>`),
  fork(knot('parallel', html`<b>In Pali</b> · with an English translation`, html`<p class="said" lang="pi-Latn">${seg(P, 'sn56.11:1.1')}</p>${about(P)}<p class="said en">${seg(E, 'sn56.11:1.1')}</p>${about(E)}`),
  knot('parallel', html`<b>In Chinese</b>`, html`<p class="said upright" lang="lzh">${C.lines[0][1]}${C.lines[1][1]}</p>${about(C)}<p class="gives">One study holds that the original was probably in Sanskrit, that Guṇabhadra recited it, and that Baoyun began the translation in 435. ${src({ title: 'Saṃyukta-āgama Studies, p. 1', by: 'Anālayo', where: 'https://www.buddhismuskunde.uni-hamburg.de/pdf/5-personen/analayo/sastudies.pdf', checked: false })}</p>`),
  knot('parallel', html`<b>In Tibetan</b>`, html`<p class="said" lang="bo">${tib.slice(a, b + 1)}</p>${about(T)}<p>${ph('an English translation of the Chinese and of the Tibetan', 'no open translation is found yet')}</p>`)),
  knot('here', html`<b>To you</b>`, html`<p><a class="btn" href="/thread/first-discourse/">Read the four versions</a></p>`),
)}
<h2 style="margin-top:2.4rem">Other threads</h2>
${strand(
  knot('received', html`<b>A leaf</b> · written by hand, given`, html`${figure(ctx.pictures.leaf)}<p><a href="/giving/palm-leaf-1119/">The palm leaf: who gave it, and for whom</a></p>`),
  knot('received', html`<b>A line of teachers</b>`, html`${handed([['/lineages/siam-nikaya/', 'Siam Nikaya: from Siam to Lanka'], ['/lineages/navayana/', 'Navayana: the new vehicle of Ambedkar'], ['/lineages/newar/', 'Newar Buddhism of the Kathmandu Valley']])}`),
  knot('received', html`<b>Persons</b>`, html`${handed([['/persons/rengetsu/', 'Ōtagaki Rengetsu, nun, poet and potter'], ['/persons/dharmachari-guruma/', 'Dharmachari Guruma, who was sent out of Kathmandu'], ['/persons/ambedkar/', 'B. R. Ambedkar']])}`),
  knot('passed', html`<b>A day</b>`, html`${handed([['/reckonings/vesak/', 'Vesak, under eleven names']])}`),
)}`,
  }) }, records: [] };
}
