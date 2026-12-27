// Hard histories. The documents are not read yet, so the page is a frame: what it will tell, and from which kinds of source.
import { html, page, ph, knot, strand, handed, word } from '../chrome.mjs';
import { HOME } from '../common.mjs';

export default function () {
  const landing = () => page({ path: '/histories/', title: 'Hard histories', desc: 'Painful history in Buddhist lands. The pages are frames until their sources can be read.', crumb: [HOME],
    body: html`<h1>Hard histories</h1><p class="lede">This part of the museum is for painful history. It is to tell what was done to Buddhists, and what Buddhists did.</p>
<p>What courts, commissions and scholars have established stands as fact. Causes, meaning and responsibility stand as views, each with the name of the side that holds it. The museum gives no verdict of its own.</p>${strand(
      knot('gap', html`<b>A frame</b> · the documents are still to be read`, html`<h2><a href="/histories/myanmar/">Myanmar and the Rohingya</a></h2>`),
      knot('gap', html`<b>To come</b>`, html`<ul class="hand"><li>${ph('Sri Lanka', 'we have no source yet')}</li><li>${ph('Tibet and China, with each side named', 'we have no source yet')}</li><li>${ph('Buddhism and the wars of Japan', 'we have no source yet')}</li><li>${ph('Cambodia', 'we have no source yet')}</li><li>${ph('unfree labour on the lands of monasteries', 'we have no source yet')}</li><li>${ph('abuse by teachers', 'we have no source yet')}</li></ul>`),
    )}` });

  const voice = (kind, who, what) => word(kind, who, html`<p>${ph(what, 'we have no source yet')}</p>`);
  const myanmar = () => page({ path: '/histories/myanmar/', title: 'Myanmar and the Rohingya', desc: 'A frame for a page on the violence against Rohingya people in Myanmar. The documents are still to be read.', crumb: [HOME, ['/histories/', 'Hard histories']],
    body: html`<h1>Myanmar and the Rohingya</h1>
<div class="warn"><b>Before you read</b> This page is about violence against Rohingya people in Myanmar. It shows no picture and names no person. You can <a href="/histories/">go back</a>.</div>
<p class="lede">There is much to tell here. We have not been able to read the documents ourselves yet: those of the United Nations and of the International Court of Justice.</p>
<p>The museum does not write about this from memory. So you see here only what the page will tell, and from which kinds of source.</p>${strand(
      knot('gap', html`<b>What came before</b>`, html`<p>${ph('the history of the Rohingya in the land', 'we have no source yet')}</p>`),
      knot('gap', html`<b>What was done</b> · to be stated as fact`, html`
${word('evidence', 'Findings of courts', html`<p>${ph('what a court has found or ordered, with the name of the court, the case and the paragraph', 'we have not been able to read the documents ourselves yet')}</p>`)}
${word('evidence', 'Findings of United Nations bodies', html`<p>${ph('what the bodies that inquired have found, with the name of the body, the report and the paragraph', 'we have not been able to read the documents ourselves yet')}</p>`)}
<p class="note">What such bodies have established will stand as fact, and never as one view among others.</p>`),
      knot('gap', html`<b>Those who lived through it, and those who spoke</b>`, html`
${voice('witness', 'Rohingya people', 'what they lived through, in their own words')}
${voice('taught', 'Buddhist monks and nuns who opposed the violence', 'what they said and did, in their own words')}
${voice('record', 'Statements that defended the violence', 'who made them, when, and what the findings say about them')}`),
      knot('gap', html`<b>Since then</b>`, html`<p>${ph('what followed, up to today', 'we have no source yet')}</p>`),
    )}
<h2>What this page will not do</h2><ul><li>It will show no photographs of the dead, the wounded or the detained.</li><li>It will not weigh the findings against a denial.</li><li>It will not name an armed group.</li></ul>
<p>${ph('a reader who knows this history, and a Rohingya reader, before the page is opened', 'nobody has been asked yet')}</p>
${handed([['/about/method/', 'How the museum works, and what is not checked']])}` });

  return { pages: { '/histories/': landing, '/histories/myanmar/': myanmar },
    records: [{ url: '/histories/', title: 'Hard histories', kind: 'Part of the museum', desc: 'frames, until their sources can be read', names: [] },
      { url: '/histories/myanmar/', title: 'Myanmar and the Rohingya', kind: 'Hard history', desc: 'a frame: the documents are still to be read', names: [] }] };
}
