// Texts along the thread.
import { html, page, ph, knot, strand, handed, word } from '../chrome.mjs';
import { pair, upright, plain, about } from '../reader.mjs';

export default function (ctx) {
  const d = ctx.content('sn-56-11'); const [P, E, C, T] = d.versions; const name = P.lines[2][1];
  return { pages: {
    '/thread/': () => page({ path: '/thread/', title: 'Texts along the thread', desc: 'Texts, each with its versions in the order in which they were handed on.', crumb: [['/', 'One text, handed on']],
      body: html`<h1>Texts along the thread</h1><p class="lede">Each text stands with its versions. A version is marked as a translation or as a parallel.</p>
${strand(knot('here', html`<b>A discourse</b>`, html`<h2><a href="/thread/first-discourse/">${name}</a></h2><p>In Pali with an English translation, and with parallels in Chinese and Tibetan.</p>`),
  knot('gap', html`<b>To come</b>`, html`<p>${ph('verses of the first nuns, a Mahayana sutra, a Gandhari scroll, a Tantric text with its limits respected', 'we do not have them yet')}</p>`))}` }),
    '/thread/first-discourse/': () => page({ path: '/thread/first-discourse/', title: name, desc: 'One discourse in Pali, English, Chinese and Tibetan, one version under the other.', crumb: [['/', 'One text, handed on'], ['/thread/', 'Texts along the thread']],
      body: html`<h1 lang="pi-Latn">${name}</h1><p class="lede">${E.lines[2][1]}, in Bhikkhu Sujato’s English. SN 56.11.</p>
<fieldset class="picks" data-ui="choose" data-group="version" data-min="1" hidden><legend>Versions shown</legend><label><input type="checkbox" value="pi" checked> Pali with English</label> <label><input type="checkbox" value="lzh" checked> Chinese</label> <label><input type="checkbox" value="bo" checked> Tibetan</label><p class="live" data-live></p></fieldset>
${strand(
  knot('gap', html`<b>Received from</b>`, html`<p>${ph('the reciters who kept this discourse, and the councils that the traditions name', 'we have no source yet')}</p>`),
  knot('parallel', html`<b>In Pali</b>, with an <b>English translation</b> of it`, html`${about(P)}${about(E)}${pair(P, E)}`, ' data-in="version:pi" id="pi"'),
  knot('parallel', html`<b>In Chinese</b> · a <b>parallel</b>: the same matter, handed on another way`, html`${about(C)}<p>${ph('an English translation of this version', 'we have found no open translation yet')}</p>${upright(C)}`, ' data-in="version:lzh" id="lzh"'),
  knot('parallel', html`<b>In Tibetan</b> · a <b>parallel</b>`, html`${about(T)}<p>${ph('an English translation of this version', 'we have found no open translation yet')}</p>${plain(T, 'bo')}`, ' data-in="version:bo" id="bo"'),
  knot('passed', html`<b>Passed to</b>`, html`${handed([['/lands/sarnath/', 'Sarnath, the place that the traditions join to it'], ['/reckonings/', 'Days and reckonings: which day recalls it, and where, we do not know yet']])}`),
)}
<h2>How to read this page</h2>
${word('record', 'Our own notes', html`<p>${d.warnings[0]}</p><p>${d.warnings[1]}</p>`)}
<p class="note">Reference systems: ${d.reference_system}.</p>
<p class="note">Sources: ${d.versions.map((v, i) => html`${i ? ' · ' : ''}${v.source_url}`)}</p>` }),
  }, records: [{ url: '/thread/first-discourse/', title: name, kind: 'Text', desc: 'Pali, English, Chinese, Tibetan', names: [name, E.lines[2][1], 'SN 56.11', 'SA 379', 'Toh 337', '雜阿含經'] }] };
}
