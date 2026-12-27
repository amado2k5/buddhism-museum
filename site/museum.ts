// The first small piece of the museum: the plain pages of the engine in the museum's own colours. The layouts of site/design.json are not built yet.
import { firstPiece } from '#engine/site/faith/museum.ts';

export default firstPiece({
  site: import.meta.dirname,
  sheet: ['fonts.css', 'colours.css', 'pages.css'],
  firstFonts: ['Noto Serif', 'Ysabeau'],
  themeColour: { dark: '#2B2308', light: '#E9D27C' },
  nav: [
    ["/all/passage/", "Texts"],
    ["/all/tradition/", "Schools"],
    ["/all/object/", "Things"],
    ["/all/place/", "Places"],
    ["/all/", "All records"],
    ["/search/", "Search"],
  ],
});
