// The first screen: one text and the leaves on which its line parts, and below them other threads.
import type { Ctx } from '#engine/site/kit/museum.ts';
import { figure } from '#engine/site/kit/parts.ts';
import { recordView } from '#engine/site/kit/views.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, num, type Raw } from '#engine/site/lib/html.ts';
import { byImportance, type R } from '#engine/site/lib/store.ts';
import { forms, openings } from './record.ts';
import { apart, knot, missing, strand } from './shell.ts';

const COUNT = ['', 'one language', 'two languages', 'three languages', 'four languages', 'five languages', 'six languages'];
export function home(ctx: Ctx): { title: string; main: Raw } {
  const { store } = ctx;
  const of = (cls: string) => (store.byClass.get(cls) ?? []).filter((r) => hasPage(store, r)).sort(byImportance);
  const texts = of('passage').map((r) => recordView(store, r)).filter((v) => v.reader).sort((a, b) => b.reader!.versions.length - a.reader!.versions.length);
  const v = texts[0];
  const olds = v ? new Set([...v.reader!.versions].filter((e) => !e.lang.startsWith('en')).map((e) => e.lang)).size : 0;
  const one = (r: R): Raw => { const x = recordView(store, r); return h`${x.pictures.lead ? figure(store, x.pictures.lead, { of: r, sizes: '40rem' }) : ''}<h3><a href="${r.url}">${r.label}</a></h3>${forms({ forms: x.forms.map((n) => ({ ...n, note: undefined })) })}${x.desc || x.kept ? h`<p>${x.desc || x.kept}</p>` : ''}`; };
  const some = (k: string, cls: string, want: (r: R) => boolean = () => true): Raw[] => { const list = of(cls).filter(want).slice(0, 3); return list.length ? [knot('received', k, h`${list.map(one)}`, { id: `h-t-${cls}` })] : []; };
  const main = h`<div class="open"><h1>One text, handed on</h1><p class="lede">${v ? `This is how one discourse opens in ${COUNT[olds] ?? `${num(olds)} languages`}. Leaves that stand side by side are parallels, not translations of each other.` : 'What was received, what it is, and to whom it was passed.'}</p></div>
${v ? strand(knot('gap', 'Spoken, before anything was written', missing('how the discourses were kept by voice, and by whom', 'We have no source on file yet')), openings(v.reader!), knot('passed', 'The whole text', h`<p><a href="${v.r.url}">${v.title}</a></p>`, { id: 'h-whole' })) : ''}
<section aria-labelledby="h-threads"><h2 id="h-threads">Other threads</h2>${apart([...some('A line of teachers', 'tradition', (r) => r.kind !== 'family'), ...some('A thing that was given', 'object'), ...some('A place', 'place'), ...some('A person', 'person'), ...some('A day', 'feast')])}</section>`;
  return { title: 'Handed On', main };
}
