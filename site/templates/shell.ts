// The shell of "Handed On": a rail with the name and the parts, and a page of long leaves tied by two cords, as a palm-leaf book is.
import { crumbs, findForm, navItems, themeButton, type Link, type ShellPage } from '#engine/site/design/layout.ts';
import { h, raw, type Raw } from '#engine/site/lib/html.ts';
export { crumbs };

/** What a leaf is to the leaf above it. The word always stands on the leaf; the form only repeats it. */
export type Rel = 'here' | 'received' | 'passed' | 'translation' | 'parallel' | 'told' | 'gap';
export const knot = (rel: Rel, label: Raw | string, body: Raw | string, o: { id?: string; cls?: string } = {}): Raw =>
  h`<section class="knot${o.cls ? ` ${o.cls}` : ''}" data-rel="${rel}"${o.id ? h` aria-labelledby="${o.id}"` : ''}>${o.id ? h`<h2 class="rel" id="${o.id}">${label}</h2>` : h`<p class="rel">${label}</p>`}<div class="leaf">${body}</div></section>`;
export const strand = (...knots: (Raw | '')[]): Raw => h`<div class="strand">${knots}</div>`;
/** Where the line parts: leaves side by side, none before another. */
export const fork = (knots: Raw[]): Raw => h`<div class="fork" data-n="${knots.length}">${knots}</div>`;
/** Leaves that were never tied to each other. */
export const apart = (knots: Raw[]): Raw => h`<div class="apart">${knots}</div>`;
/** Something that the museum does not have yet, said where it is missing. */
export const missing = (what: string, why: string): Raw => h`<p class="ph"><span class="ph-w">Missing:</span> ${what}. ${why}.</p>`;

const links = (list: readonly Link[]): Raw => h`${list.map(([href, words], i) => h`${i ? ' · ' : ''}<a href="${href}">${words}</a>`)}`;

export function shell(p: ShellPage): Raw {
  const f = p.foot;
  return h`<header class="site-head">
<a class="name" href="/"${p.url === '/' ? raw(' aria-current="page"') : ''}><b>Handed On</b> <span>a museum of Buddhism</span></a>
<p class="jump"><a href="#parts">Parts</a> <a href="/search/">Look</a></p>
<nav aria-label="Parts of the museum"><ul>${navItems(p.nav)}</ul></nav>
${findForm({ label: 'Look for a text, a teacher, a land', button: 'Look', seen: true })}
${themeButton()}
</header>
<main id="main" tabindex="-1">
${p.own ? p.main : h`<div class="plain-page"><div class="knot" data-rel="received"><div class="leaf">${p.main}</div></div></div>`}
</main>
<footer class="site-foot">
<nav id="parts" class="parts" aria-label="Parts of the museum, again" tabindex="-1"><ul>${navItems(p.nav.map((n) => ({ ...n, current: false })))}</ul></nav>
<p>${f.unchecked} ${links(f.about)}</p>
<p>${links([f.names, ...f.lists, ...(f.sounds ? [f.sounds] : []), ...(f.support ? [f.support] : []), ...(f.shop ? [f.shop] : [])])}${f.email ? h` · <a href="mailto:${f.email}">${f.email}</a>` : ''} · <a href="${f.code[0]}" rel="external">${f.code[1]}</a></p>
<p>The museums stand side by side: <a href="${f.parent.url}" rel="external">${f.parent.name}</a>${f.sisters.map((s) => h` · ${s.url ? h`<a href="${s.url}" rel="external">${s.name}</a>` : s.name}`)}</p>
<p>${f.terms}</p>
</footer>`;
}
