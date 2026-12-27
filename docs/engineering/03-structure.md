# Handed On: the structure

## Page types

Any record can carry names by language, its sources with their licence, and care flags. The prototype has 30 pages.

| Page type | Address | Purpose | Fields it needs |
|---|---|---|---|
| First screen | `/` | "From whom did this come?" | the opening words of each version, with edition and relation |
| Texts (list, one) | `/thread/`, `/thread/<slug>/` | The reader | versions with language, edition, licence, translator; translation or parallel |
| Lineages (list, one) | `/lineages/`, `/lineages/<slug>/` | A community and its line of teachers | own names and words, teachers, who disagrees; each step told or shown |
| Where it lives (map and list, one) | `/lands/`, `/lands/<slug>/` | A place | names, point with source, what is told, what the ground shows |
| Persons (list, one) | `/persons/`, `/persons/<slug>/` | A person | teachers, pupils, own words, each date with who states it |
| Giving and keeping (list, one) | `/giving/`, `/giving/<slug>/` | A thing and the hands it passed through | giver, purpose, owners with dates, keeper today, picture |
| Days and reckonings (list, one) | `/reckonings/`, `/reckonings/<slug>/` | A day, and who keeps it when | names, lands, the reckoning of each |
| Hard histories (list, one) | `/histories/`, `/histories/<slug>/` | Painful history | findings as fact, with their body; then named voices |
| Shared subjects (list, one) | `/shared/`, `/shared/<slug>/` | What a sister museum tells too | its home, and who tells the rest |
| Search; every page by name | `/search/`, `/finding-list/` | Any name on file, in any script | all names; 52 records today |
| Method; not found | `/about/method/`, `/404.html` | Who built this; ways back | none |

`site/design.json` also names `/handed/`, a page of all relations. **It is not built.**

## Navigation

Six words stand in a rail at the left, on a phone at the foot of the page: Texts along the thread, Lineages, Where it lives, Persons, Giving and keeping, Days and reckonings. With them stands a search field.

**From one record to the next** there are three moves:

| Move | Rule | Today |
|---|---|---|
| **Received from** | Stands above. A step needs a source, and is marked as told or as shown. | mostly gaps; one inside page has a link here, Navayana to Ambedkar |
| **Passed to** | Stands below. The last leaf of an object is its keeper today. | links on three inside pages: the discourse, Sarnath, Ambedkar |
| **In another language** | The names of the same thing in other languages | on 13 pages; names only, no link |

**A translation** stands on the leaf of its original, line by line with it. **A parallel** has its own leaf beside the others, and is never lined up with another version.

The leaf for a line of teachers "as a school tells it" is ready. Only the method page shows it so far.

## When a page has little

1. It says so at its head: "This page is still thin", on `/lineages/drukpa/`.
2. A gap keeps its place among the leaves, in a broken frame. The reasons stand at the end of the page.
3. A name with a source and no more stays an entry in a list, with an address: `/lineages/#jogye`, `/lands/#taxila`.
4. A page with no readable source is a frame, and says that the gap is ours: `/histories/myanmar/`.
5. Proposal for step 2: a page needs one leaf before or after it that has a source, or a voice from inside.

## Time

**The thread is an order of hands, not a scale of years.** Leaves side by side say nothing about which is older.

- A date stands with its calendar where the record gives it: the palm leaf has the year 239 of the Newar era beside 1119.
- Where sources differ, both stand: `/persons/kim-iryeop/` has two dates of death.
- The record for Lumbini gives one date for the birth of the Buddha; the others are a placeholder.
- What a tradition tells and what an excavation found stand on separate leaves. On Lumbini and Sarnath the second is still empty.

**The year.** `/reckonings/` shows today in six calendars, from the data of the visitor's browser, compared by no one with a printed calendar. No calendar of a Buddhist
community is on file, so no page says on which day a land keeps Vesak.

## The map

`/lands/` holds 14 places on a drawing and in a list. The projection is Natural Earth, centred on 100 degrees east.

- No borders, no arrows. An arrow would claim a road that no source here shows.
- Nine points are from Pleiades. Five are from Wikidata, which names no source for them, and the page says so.
- **The east and the south-east are empty**: the files hold no point there, and the page says so.
- Bamiyan has two records; a person must choose.
- Dunhuang's mark is the city, not the caves.
