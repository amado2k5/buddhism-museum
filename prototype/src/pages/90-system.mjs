// Pages about the museum itself: search, every record by name, how it was made, and the page for a wrong address.
import { html, page, ph, knot, strand, handed, word, t } from '../chrome.mjs';
import { HOME, az, things } from '../common.mjs';

const SAY = { idle: 'Type a name: a text, a teacher, a land, a day.', loading: 'Looking through the names…', none: 'Nothing here is called “{q}”.',
  hint: 'Try another spelling, or the name without its accents. The list below holds every record of this prototype.', one: '1 record found', many: '{n} records found',
  away: 'The search is away just now. The list below still holds every record of this prototype.' };

export default function (ctx) {
  const sorted = () => [...ctx.records].sort(az((r) => r.title.replace(/^(A|The) /, '')));
  const byName = () => html`<ul class="results">${sorted().map((r) => html`<li><a href="${r.url}">${r.title}</a> <span class="k">${r.kind}${r.desc ? ` · ${r.desc}` : ''}</span></li>`)}</ul>`;
  // The record of the text page carries plain names; its Chinese title is marked here.
  const own = (r) => r.own || (r.names || []).filter((n) => /\p{Script=Han}/u.test(n)).map((n) => [n, 'lzh', 'Chinese']);
  const others = (r) => { const o = own(r).map(([n]) => n); return [...new Set(r.names || [])].filter((n) => n !== r.title && !o.includes(n)); };

  const search = () => page({ path: '/search/', title: 'Search', desc: 'Find a text, a teacher, a land or a day by any of its names.', crumb: [HOME],
    body: html`<h1>Search</h1><p class="lede">The search knows names in many scripts and spellings, with and without accents. It runs on your own device. Nothing you type is sent anywhere.</p>
<div data-search-out aria-live="polite" data-words="${JSON.stringify(SAY)}"><p class="search-msg">Without scripts the search cannot run. The list below holds every record of this prototype.</p></div>
<h2 class="part">Every record by name</h2>${byName()}` });

  const list = () => page({ path: '/finding-list/', title: 'Every page by name', desc: 'Every record of this prototype, with each of its names in each script.', crumb: [HOME],
    body: html`<h1>Every page by name</h1><p class="lede">${ctx.records.length} records in the order of the letters, each with the names that our files give.</p>
${things('Names stand in the scripts of the files. Where a script is missing here, the file has no name in it.', ['Name', 'In other languages', 'Other names and spellings'],
      sorted().map((r) => [html`<a href="${r.url}">${r.title}</a> <span class="gives">${r.kind}</span>`, own(r).length ? own(r).map(([n, l, w]) => html`<p>${t(n, l)} <span class="gives">${w}</span></p>`) : '', others(r).join('; ')]))}` });

  const method = () => { const d = ctx.content('sn-56-11'); return page({ path: '/about/method/', title: 'How it was made, and what is not checked', desc: 'AI agents built this museum. Where each word comes from, and what no person has checked.', crumb: [HOME],
    body: html`<h1>How it was made, and what is not checked</h1><p class="lede">AI agents built this museum. This page says what that means, where the words come from, and what no person has checked.</p>
<h2 class="part">Who built it</h2><p>AI agents (Claude models of Anthropic) designed the pages, chose the records and wrote the words that are not quotations. A founder ordered the work and decides what is published.</p>
<p><b>No person has checked</b> the texts, the names, the dates or the pictures of this prototype. No monk, nun or lay Buddhist has read a page about their own community. Nothing that you do here calls an AI model.</p>
<h2 class="part">Real or marked</h2><p>Each fact, date, name and picture comes from a file, and its source stands beside it. Where the file holds nothing, the page says so in a marked gap, like this one: ${ph('a text in the words of those who recite it', 'this one is only an example')}.</p>
<h2 class="part">The leaves</h2><p>A page is a set of leaves, tied to each other in the order in which a thing was handed on. The words at the head of a leaf say what it is. Leaves side by side have no order.</p>
${strand(
      knot('received', html`<b>Received from</b>`, html`<p>A teacher, a text or a giver from whom the thing came.</p>`),
      knot('here', html`<b>The thing itself</b>`, html`<p>What the page is about.</p>`),
      knot('translation', html`<b>A translation, or another name</b>`, html`<p>The same words, or the same name, in another language.</p>`),
      knot('parallel', html`<b>A parallel</b>`, html`<p>The same matter, handed on another way.</p>`),
      knot('told', html`<b>As a school tells it</b>`, html`<p>A line of teachers that a school hands on about itself. It is told, and not proved here.</p>`),
      knot('gap', html`<b>A gap</b>`, html`<p>We have nothing yet, or a hand between two others is not known.</p>`),
      knot('passed', html`<b>Passed to</b>`, html`<p>Those who received it next, or who keep it today.</p>`))}
<h2 class="part">A translation is not a parallel</h2><p>The file of the first discourse says why the two must be kept apart:</p>${word('record', 'Our own notes', html`<p>${d.warnings[0]}</p><p>${d.warnings[1]}</p>`)}
<h2 class="part">Who says it</h2><p>A word above a paragraph says what kind of sentence it is, and whose.</p>
${word('tradition', 'a named tradition or text', html`<p>What a tradition tells. The life of the Buddha is told this way: a place “is held to be” the place of his birth.</p>`)}
${word('taught', 'a named school or teacher', html`<p>What a school or a teacher teaches.</p>`)}
${word('evidence', 'a named inscription, object or study', html`<p>What inscriptions, objects and research show.</p>`)}
${word('view', 'one side', html`<p>What one side holds where people differ. The other side stands beside it.</p>`)}
${word('witness', 'a person who was there', html`<p>What a person who lived through something says about it. It is never set down as one view among others.</p>`)}
${word('record', 'a named record', html`<p>What a record states, in its own words.</p>`)}
<h2 class="part">No school stands first</h2><p>Lists follow the order of the letters. No school is called the original here, and none is called lesser.</p>
<h2 class="part">Pictures and relics</h2><p>Every picture was looked at by an AI agent before it was used. It stands with its maker and its licence. Relics and images of holy figures stand in words only in this prototype. <a href="/giving/#not-shown">What this museum does not show, and why</a>.</p>
<h2 class="part">Calendars</h2><p>Dates in several calendars come from the data of your browser. No person has compared them with a printed calendar.</p>
<h2 class="part">Write to us</h2><p><a href="mailto:buddhism@islam.museum">buddhism@islam.museum</a></p>
<h2 class="part">Sources</h2><ul><li>Texts: SuttaCentral, Chinese Wikisource and the Esukhia copy of the Derge Kangyur. The <a href="/thread/first-discourse/">text page</a> names each edition.</li><li>Names, dates and points of places: Wikidata (CC0) and Pleiades (${ctx.content('places').licence}).</li><li>Sentences on communities, persons, places and Vesak: English Wikipedia (CC BY-SA 4.0), quoted as they stand.</li><li>Things: the open records of four museums, named on <a href="/giving/">Giving and keeping</a>.</li><li>Land on the map: Natural Earth (public domain).</li></ul>
<p>Wikipedia and Wikidata can be edited by anyone. They are a first step. The museum itself is to rest on better sources.</p>
${handed([['/shared/', 'Shared with the sister museums'], ['/histories/', 'Hard histories'], ['/finding-list/', 'Every page by name']])}` }); };

  const lost = () => page({ path: '/404.html', title: 'Not found', desc: 'No page of this museum stands at this address.',
    body: html`<h1>No page stands here</h1><p class="lede">Nothing was handed on at this address.</p>
${handed([['/', 'The first page'], ['/finding-list/', 'Every page by name'], ['/search/', 'Search']])}` });

  return { pages: { '/search/': search, '/finding-list/': list, '/about/method/': method, '/404.html': lost },
    records: [{ url: '/about/method/', title: 'How it was made, and what is not checked', kind: 'About the museum', desc: 'AI agents, sources and marks', names: [] }] };
}
