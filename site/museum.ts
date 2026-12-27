// "Handed On", a museum of Buddhism. The engine writes the pages; the form of each stands in templates/ and styles/ (docs/engineering/03-structure.md).
import { museumOf } from '#engine/site/design/layout.ts';
import { home } from './templates/home.ts';
import { list, names } from './templates/lists.ts';
import { record } from './templates/record.ts';
import { shell } from './templates/shell.ts';

export default museumOf({
  site: import.meta.dirname,
  sheet: ['fonts.css', 'colours.css', 'layout.css'],
  firstFonts: ['Noto Serif', 'Ysabeau'],
  themeColour: { dark: '#2B2308', light: '#E9D27C' },
  lists: {
    passage: { base: '/thread/', title: 'Texts along the thread', lede: 'Discourses, rules and verses, with the languages in which they were handed on.' },
    tradition: { base: '/lineages/', title: 'Lineages', lede: 'Schools and orders. A line of teachers is shown as the school tells it.' },
    place: { base: '/lands/', title: 'Where it lives', lede: 'Places on a map and in a list, with the schools that are alive there.' },
    person: { base: '/persons/', title: 'Persons', lede: 'Nuns, monks and lay people, with what is known of them and who says so.' },
    object: { base: '/giving/', title: 'Giving and keeping', lede: 'Things that were made, copied and given, for whom, and who keeps them now.' },
    feast: { base: '/reckonings/', title: 'Days and reckonings', lede: 'Days that are kept, and the calendars that count them.' },
  },
  names: { base: '/finding-list/', title: 'Finding list', lede: 'Every page by name, from A to Z.' },
  nav: ['passage', 'tradition', 'place', 'person', 'object', 'feast'],
  shell, record, list, namesPage: names, home,
});
