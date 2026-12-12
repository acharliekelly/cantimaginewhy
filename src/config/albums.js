// albums.js
/**
 * Basic navigation object:
 * - name: Title
 * - tag: search slug for request
 * - thumbnail: example image
 * - description: descriptive text
 * - sortField: field to sort results on
 *   - 'field' = item.field
 *   - '.field' = item.context.custom.field
 * - sortDir: direction - 
 */

export const albums = [
  {
    "name": "Plein Air",
    "tag": "plein-air-acrylic",
    "thumbnail": "artwork/a_friday_in_september",
    "description": "Painted on site",
    "sortField": ".completed",
    "sortDir": "desc"
  },
  {
    "name": "Scenery",
    "tag": "scenery-loc",
    "thumbnail": "artwork/midwinter",
    "description": "From a photograph",
    "sortField": ".year",
    "sortDir": "desc"
  },
  {
    "name": "Gilded",
    "tag": "gild",
    "thumbnail": "artwork/gilded-j",
    "description": "Adventures with gold leaf",
    "sortField": ".caption"
  },
  {
    "name": "Name Tags",
    "tag": "nametag",
    "thumbnail": "artwork/charlie-7_37671079756_o_fvboho",
    "description": "Name tags I made for various people, including me",
    "sortField": ".year"
  },
  {
    "name": "Name Plates",
    "tag": "illumination",
    "thumbnail": "artwork/emrys_2011",
    "description": "Like name tags, but bigger",
    "sortField": ".alb-order"
  },
  {
    "name": "Coasters",
    "tag": "coaster",
    "thumbnail": "artwork/coaster-silver-j-2026",
    "description": "Custom coasters I've made",
    "sortField": ".year"
  },
  // {
  //   "name": "Knotwork",
  //   "tag": "woven",
  //   "thumbnail": "art/lotus",
  //   "description": "Classic Celtic knotwork, and some other types of woven designs",
  //   "sortField": ".caption"
  // },
  {
    "name": "Cards",
    "tag": "cards",
    "thumbnail": "artwork/st-patricks-day-card-2011",
    "description": "Designs for various holidays and special occaisions",
    "sortField": '.year'
  },
  {
    "name": "Stencils",
    "tag": "stencil",
    "thumbnail": "artwork/pride-24",
    "description": "Mass-produced stencil artwork",
    "sortField": ".completed",
    "sortDir": "desc"
  },
  // {
  //   "name": "Woke",
  //   "tag": "subj-politic",
  //   "thumbnail": "artwork/rbg_flag",
  //   "description": "Inspired by current events",
  //   "sortField": ".completed",
  //   "sortDir": "desc"
  // },
  {
    "name": "AANE",
    "tag": "aane",
    "thumbnail": "artwork/golden",
    "description": "A series of the letters A-A-N-E, arranged artistically",
    "sortField": ".alb-order"
  },
  {
    "name": "People",
    "tag": "portrait",
    "thumbnail": "artwork/rihanna",
    "description": "Sketches of people; some of them famous",
    "sortField": ".year",
    "sortDir": "desc"
  },
  {
    "name": "Plaitwork",
    "tag": "plaitwork",
    "thumbnail": "artwork/lattice_mandelbrot-set",
    "description": "My first type of artwork; like knotwork, but with all right angles. Looks like placemats.",
    "sortField": ".completed"
  },
  {
    "name": "Archive",
    "tag": "archive",
    "thumbnail": "artwork/nutcracker",
    "description": "All the other stuff"
  }
];

export const navDescription = `This is my entire collection of artwork from the past 
10 years or so, grouped by album. A lot of my older work doesn't have any other information,
such as Year or Medium, so it can't be easily filtered. For the ones that can be filtered,
there's a Filter button on the left.`;
