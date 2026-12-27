# Buddhism museum

**Handed On, a museum of Buddhism:** design and first prototype of `buddhism.islam.museum`, a sister of
[islam.museum](https://islam.museum).

**State:** step 1. Nothing is public yet.

- Each page asks from whom a thing was received, and to whom it passed.
- The voice is neutral, and each community is to describe itself. Those places are still empty, and marked.
- Disputed questions get labelled views and no verdict.
- Records name their source and licence. Books, scans and pictures are not kept here.
- Shared by the four museums of religions: [religions-engine](https://github.com/amado2k5/religions-engine).

## See the prototype

It needs only Node:

```bash
node prototype/serve.mjs
```

Open <http://localhost:4104/>. To build and check, put `religions-engine` beside this folder:

```bash
node prototype/build.mjs
node ../religions-engine/prototype-kit/check.mjs prototype/site
```

The build also reads the map's land from an outside drive (path in `prototype/src/pages/35-lands.mjs`). Pictures and sound lie outside git, in the folder that
`prototype/pictures.json` names.

## What is a placeholder

The word "Missing:" says what is not there yet: every place is listed in [placeholders.json](prototype/placeholders.json).

## What no person has checked

Anything: no text, name, date or picture. **AI agents built this.** No Buddhist and no reader of its languages has read it. Nobody has listened to the sound.

## Read

| | |
|---|---|
| The idea | [01-concept.md](docs/engineering/01-concept.md) |
| Seven visitors, and where they stop | [02-journeys.md](docs/engineering/02-journeys.md) |
| Pages, moves, time, the map | [03-structure.md](docs/engineering/03-structure.md) |
| Colours, typefaces, leaves, tests | [04-design-system.md](docs/engineering/04-design-system.md), [site/design.json](site/design.json) |
| Hard subjects | [05-editorial-frames.md](docs/engineering/05-editorial-frames.md) |
| Names and care | [06-names-and-care.md](docs/engineering/06-names-and-care.md) |
| Sources | [08-sources.md](docs/engineering/08-sources.md) |
| Decisions | [decisions.md](docs/engineering/decisions.md) |

Every placeholder of the prototype, page by page: [07-placeholders.md](docs/engineering/07-placeholders.md).
