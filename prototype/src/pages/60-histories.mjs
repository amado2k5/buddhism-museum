// Hard histories. Myanmar is told from one primary document, the judgment of the International Court of Justice, by paragraph.
import { html, page, ph, src, knot, strand, handed, word } from '../chrome.mjs';
import { HOME } from '../common.mjs';

const FILE = 'https://www.icj-cij.org/sites/default/files/case-related/178/178-20261119-jud-01-00-en.pdf';
const icj = (paras) => src({ title: 'The Gambia v. Myanmar, judgment of 19 November 2026', by: 'International Court of Justice', where: `${paras}; the court's own file: ${FILE}`, licence: 'told in our own words', checked: false });

export default function () {
  const landing = () => page({ path: '/histories/', title: 'Hard histories', desc: 'Painful history in Buddhist lands. One page is written; the others wait for their sources.', crumb: [HOME],
    body: html`<h1>Hard histories</h1><p class="lede">This part of the museum is for painful history. It is to tell what was done to Buddhists, and what Buddhists did.</p>
<p>What courts, commissions and scholars have established stands as fact. Causes, meaning and responsibility stand as views, each with the name of the side that holds it. The museum gives no verdict of its own.</p>${strand(
      knot('here', html`<b>Violence against a people</b> · 2017`, html`<h2><a href="/histories/myanmar/">Myanmar and the Rohingya</a></h2><p>The International Court of Justice has found that Myanmar committed genocide against the Rohingya in northern Rakhine State.</p>`),
      knot('gap', html`<b>To come</b>`, html`<ul class="hand"><li>${ph('Sri Lanka', 'we have no source yet')}</li><li>${ph('Tibet and China, with each side named', 'we have no source yet')}</li><li>${ph('Buddhism and the wars of Japan', 'we have no source yet')}</li><li>${ph('Cambodia', 'we have no source yet')}</li><li>${ph('unfree labour on the lands of monasteries', 'we have no source yet')}</li><li>${ph('abuse by teachers', 'we have no source yet')}</li></ul>`),
    )}` });

  const myanmar = () => page({ path: '/histories/myanmar/', title: 'Myanmar and the Rohingya', desc: 'What the International Court of Justice found about the violence against the Rohingya people in Myanmar in 2017, paragraph by paragraph.', crumb: [HOME, ['/histories/', 'Hard histories']],
    body: html`<h1>Myanmar and the Rohingya</h1>
<div class="warn"><b>Before you read</b> This page tells of killing, rape, and violence against children. It shows no picture and names no person. You can <a href="/histories/">go back</a>.</div>
<p class="lede">In 2017 the security forces of Myanmar killed thousands of Rohingya people. More than 700,000 fled to Bangladesh. The International Court of Justice has found that Myanmar committed genocide.</p>
<p>The Bamar, the largest people of Myanmar, are mostly Buddhists. So are the Rakhine, the largest people of Rakhine State. The Rohingya are mostly Muslims. This museum tells what was done, because the history of Buddhist lands is not only a history of teaching.</p>${strand(
      knot('from', html`<b>What came before</b>`, html`
${word('court', 'International Court of Justice', html`<p>The Rohingya have lived in what is now Myanmar for generations. The way the state gave citizenship discriminated against them. Over decades this helped to wear away their civil and political rights.</p>
<p>Two earlier operations of the army, in 1978 and in 1991 and 1992, each made about 200,000 Rohingya flee to Bangladesh. Most were later sent back. After violence in 2012, more than 100,000 were kept in camps.</p>
<p>From 2012 on, speech grew that showed the Rohingya as liars, as a danger, and as people whom it was right to attack. It was heard in the media, in the sermons of monks, and from the authorities of the state.</p>${icj('paragraphs 66 to 68, 73, 134, 142, 151 and 155')}`)}`),
      knot('here', html`<b>What was done</b> · 2017`, html`
${word('court', 'International Court of Justice', html`<p>In August 2017 an armed group attacked posts of the police and the army. The security forces then moved against Rohingya villages.</p>
<p>They killed Rohingya on purpose and in large numbers. The court holds that the evidence supports an estimate of at least 10,000 dead. They raped many, often in groups. They used extreme violence against children, also very small ones. They shot at people who were fleeing. Villages were destroyed in a deliberate, organised way. Bases of the security forces and other buildings took their place, and other peoples were encouraged to settle on the land.</p>
<p>More than 700,000 people fled to Bangladesh in 2017. That was over 85 of every 100 Rohingya who still lived in the north of Rakhine State.</p>${icj('paragraphs 75, 253, 258, 261, 262, 270, 282 and 319')}`)}`),
      knot('to', html`<b>What the court found</b> · 19 November 2026`, html`
${word('court', 'International Court of Justice', html`<p><b>Myanmar has committed genocide against the Rohingya in northern Rakhine State.</b> Nine judges voted for this finding and six against it.</p>
<p>Myanmar said that it had acted against armed attackers. The court examined this and other explanations. It found only one that fits all the evidence: the intention to destroy the Rohingya of northern Rakhine State, who were a substantial part of all the Rohingya in Myanmar.</p>
<p>Civilians took part beside the security forces. The court found that this brought a serious risk of genocide, and that Myanmar broke its duty to prevent it. It could not decide whether those civilians themselves meant to destroy the Rohingya.</p>
<p>Myanmar also failed to investigate and punish those responsible, commanders included. It had not made the laws that the Convention against genocide requires. And it broke an earlier order of the court to preserve evidence. The votes on these points differed.</p>${icj('paragraphs 379, 444 to 468, 482 to 486, 554, 642, and 646, points 1, 2, 4, 5 and 12')}`)}
${word('court', 'International Court of Justice, on the monks and on incitement', html`<p>By fourteen votes to one, the court found that the state itself had not directly and publicly incited private persons to genocide. Posts from the army’s network on Facebook did come from the state, and some encouraged violence against the Rohingya. But the evidence did not prove that they were calls to genocide.</p>
<p>The evidence was not enough to prove that the words of monks and politicians were acts of the state. But the state had a duty to investigate possible calls to genocide, whoever made them. The court was not satisfied that Myanmar had done so.</p>${icj('paragraphs 504 to 506, 550, and 646, point 3')}`)}`),
      knot('gap', html`<b>Those who lived through it, and those who spoke</b>`, html`
${word('witness', 'A Rohingya witness before the court', html`<p>The witness told the judges why people refused the identity card that was offered to them. The card said that they were not nationals of the country.</p>${icj('paragraph 139')}`)}
${word('witness', 'Rohingya people', html`<p>${ph('what they lived through, told at length and in their own words', 'we have no testimony that anyone may use yet')}</p>`)}
${word('taught', 'Buddhist monks and nuns who opposed the violence', html`<p>${ph('what they said and did, in their own words', 'we have no source yet')}</p>`)}`),
      knot('to', html`<b>What must follow</b>`, html`
${word('court', 'International Court of Justice', html`<p>Myanmar must investigate those who are suspected, and bring them to trial where there are grounds. It must make the laws that the Convention requires, and guarantee that this does not happen again.</p>
<p>It must allow and help the Rohingya to come home in safety and by their own choice, give back or replace what was lost, help to find and bury the dead, care for the injured, and protect the Rohingya from discrimination and persecution.</p>
<p>It must pay for the damage that this does not make good. The court will settle the amount later. Myanmar must report to it within two years.</p>${icj('paragraphs 615, 625, and 646, points 6 to 11')}`)}
<p>${ph('what has happened since the judgment', 'we have no source yet')}</p>`),
    )}
<h2>How this page is made</h2><ul><li>The facts on this page come from one document, the judgment of the court. Each part told from it names its paragraphs. One AI agent wrote the page, and another compared it with the judgment. No person has compared them.</li><li>It shows no photographs of the dead, the wounded or the detained.</li><li>It does not name the armed group.</li></ul>
${handed([['/about/method/', 'How the museum works, and what is not checked']])}` });

  return { pages: { '/histories/': landing, '/histories/myanmar/': myanmar },
    records: [{ url: '/histories/', title: 'Hard histories', kind: 'Part of the museum', desc: 'what courts and scholars have established, and who says what', names: [] },
      { url: '/histories/myanmar/', title: 'Myanmar and the Rohingya', kind: 'Hard history', desc: 'the judgment of the International Court of Justice, 2026', names: ['Rohingya', 'Rakhine', 'Burma', 'genocide'] }] };
}
