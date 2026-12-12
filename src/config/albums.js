// The public album tag and its navigation details.
export const albums = [
  {
    "name": "Landscapes",
    "tag": "landscapes",
    "thumbnail": "artwork/a_friday_in_september",
    "description": "Landscapes painted on site or from photographs",
    "sortField": ".year",
    "sortDir": "desc"
  },
  {
    "name": "Cards",
    "tag": "cards",
    "thumbnail": "artwork/st-patricks-day-card-2011",
    "description": "Handmade cards for holidays and special occasions",
    "sortField": ".year"
  },
  {
    "name": "Name Art",
    "tag": "name-art",
    "thumbnail": "artwork/emrys_2011",
    "description": "Personalized name tags and illustrated name plates",
    "sortField": ".caption"
  },
  {
    "name": "Coasters",
    "tag": "coaster",
    "thumbnail": "artwork/coaster-silver-j-2026",
    "description": "Custom coasters I've made",
    "sortField": ".year"
  },
  {
    "name": "Lettering & Decorative Art",
    "tag": "lettering-decorative",
    "thumbnail": "artwork/gilded-j",
    "description": "Monograms, decorative designs and embellished objects",
    "sortField": ".caption"
  },
  {
    "name": "Portraits",
    "tag": "portrait",
    "thumbnail": "artwork/rihanna",
    "description": "Sketches of people; some of them famous",
    "sortField": ".year",
    "sortDir": "desc"
  },
  {
    "name": "AANE",
    "tag": "aane",
    "thumbnail": "artwork/golden",
    "description": "A series of the letters A-A-N-E, arranged artistically",
    "sortField": ".alb-order"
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

export const navDescription = `Browse my artwork by album. Each work belongs to one album,
but it may appear in several filters based on its subject, style, form, or medium.`;
