// filters.js
/**
 * Structure:
 * name
 * slug: stable URL segment for the category
 * description
 * display: (apply to children)
 * options:
 * - name
 * - tag
 * - thumbnail
 * - description
 * - sortField
 */
export const filters = [
  {
    "name": "Subject",
    "slug": "subject",
    "description": "Filter by subject matter",
    "options": [
      {
        "name": "Places",
        "tag": "subj-place",
        "thumbnail": "artwork/the_cliffs",
        "description": "Pictures of places",
        "sortField": ".completed",
        "sortDir": "desc"
      },
      {
        "name": "Animals",
        "tag": "subj-animals",
        "thumbnail": "artwork/amelia_2011",
        "description": "Pictures of animals",
        "sortField": ".year",
      },
      {
        "name": "Plants",
        "tag": "subj-flowers",
        "thumbnail": "artwork/back-pink_flower",
        "description": "Flowers, fruit, etc.",
        "sortField": ".completed",
        "sortDir": "desc"
      },     
      {
        "name": "People",
        "tag": "subj-people",
        "thumbnail": "artwork/mlk4",
        "description": "Pictures of people",
        "sortField": ".year",
        "sortDir": "desc"
      },
      {
        "name": "Political",
        "tag": "subj-politic",
        "thumbnail": "artwork/blm-wakanda",
        "description": "Inspired by current events",
        "sortField": ".completed",
        "sortDir": "desc"
      },
      {
        "name": "Text",
        "tag": "subj-text",
        "thumbnail": "artwork/jl42",
        "description": "Artistic renderings of letters",
        "sortField": ".year",
        "sortDir": "desc"
      },
      {
        "name": "Fairies",
        "tag": "fairies",
        "thumbnail": "artwork/black_fairy_moon",
        "description": "Gifts from fairies",
        "sortField": ".completed"
      }
    ]
  },
  {
    "name": "Location",
    "slug": "location",
    "description": "Filter by the location of the thing being depicted",
    "options": [
      {
        "name": "Boston",
        "tag": "downtown-boston",
        "thumbnail": "artwork/esplanade-sunset_2018",
        "description": "Scenes from Downtown Boston",
        "sortField": ".completed"
      },
      {
        "name": "Cambridge",
        "tag": "cambridge",
        "thumbnail": "artwork/memorial_drive",
        "description": "Scenes from Cambridge",
        "sortField": ".completed"
      },
      {
        "name": "Waltham",
        "tag": "waltham",
        "thumbnail": "artwork/early_fall_mt_feake",
        "description": "Scenes from Waltham",
        "sortField": ".completed"
      },
      {
        "name": "Chaz River",
        "tag": "charles-river",
        "thumbnail": "artwork/watertown_dam",
        "description": "Scenes from along the Charles",
        "sortField": ".completed",
        "sortDir": "desc"
      },
      {
        "name": "Maine",
        "tag": "maine",
        "thumbnail": "artwork/parker_point",
        "description": "Scenes from Maine",
        "sortField": ".completed"
      },
      {
        "name": "Elsewhere",
        "tag": "elsewhere",
        "thumbnail": "artwork/bodiam-castle_2011",
        "description": "Scenes from farther afield",
        "sortField": ".completed"
      }
    ]
  },
  {
    "name": "Style & Form",
    "slug": "style",
    "description": "Filter by artistic style, technique or object form",
    "options": [
      {
        "name": "Pointillist",
        "tag": "pointillist",
        "thumbnail": "artwork/fun-with-dots_2017",
        "description": "Created by making tiny dots instead of brush strokes"
      },
      {
        "name": "Triptych",
        "tag": "triptych",
        "thumbnail": "artwork/winter-yosemite",
        "description": "Picture divided into multiple panels"
      },
      {
        "name": "Nightscape",
        "tag": "nightscape",
        "thumbnail": "artwork/cambridge-night",
        "description": "Scenes from after dark, painted on black background"
      },
      {
        "name": "Miniatures",
        "tag": "miniature",
        "thumbnail": "artwork/caterpillar_hill",
        "description": "Original is less than 6 inches on one side"
      },
      {
        "name": "Panoramic",
        "tag": "panorama",
        "thumbnail": "artwork/winter-moon-2",
        "description": "Long and thin"
      },
      {
        "name": "Monogram",
        "tag": "monogram",
        "thumbnail": "icon/ck-gothic_monogram",
        "description": "Artistic arrangements of letters that don't spell anything",
        "sortField": ".year"
      },
      {
        "name": "Rocks",
        "tag": "painted-rock",
        "thumbnail": "artwork/sunset_slate_rock",
        "description": "Painted rocks",
        "sortField": ".alb-order"
      },
      {
        "name": "Gilded",
        "tag": "gilt",
        "thumbnail": "artwork/cs-gild",
        "description": "Gold and silver leaf glued to a surface",
        "sortField": ".completed"
      },
      {
        "name": "Stencil",
        "tag": "stencil",
        "thumbnail": "artwork/candlemas-front",
        "description": "Artwork created with stencils",
        "sortField": ".completed"
      },
      {
        "name": "Plein Air",
        "tag": "plein-air",
        "thumbnail": "artwork/a_friday_in_september",
        "description": "Landscapes painted on site",
        "sortField": ".completed",
        "sortDir": "desc"
      },
      {
        "name": "Photo Reference",
        "tag": "photo-reference",
        "thumbnail": "artwork/midwinter",
        "description": "Landscapes painted from photographs",
        "sortField": ".year",
        "sortDir": "desc"
      },
      {
        "name": "Coasters",
        "tag": "form-coaster",
        "thumbnail": "artwork/coaster-silver-j-2026",
        "description": "Custom coasters",
        "sortField": ".year"
      },
      {
        "name": "Name Tags",
        "tag": "form-name-tag",
        "thumbnail": "artwork/charlie-7_37671079756_o_fvboho",
        "description": "Personalized name tags",
        "sortField": ".caption"
      },
      {
        "name": "Name Plates",
        "tag": "form-name-plate",
        "thumbnail": "artwork/emrys_2011",
        "description": "Illustrated name plates",
        "sortField": ".caption"
      }
    ]
  },
  {
    "name": "Season",
    "slug": "season",
    "description": "Filter by what season the image comes from",
    "options": [
      {
        "name": "Summer",
        "tag": "summer",
        "thumbnail": "artwork/salt-pond",
        "description": "Summer scenes"
      },
      {
        "name": "Fall",
        "tag": "autumn",
        "thumbnail": "artwork/autumn-at-mt-feake_2017",
        "description": "Fall scenes"
      },
      {
        "name": "Winter",
        "tag": "winter",
        "thumbnail": "artwork/winter-walk",
        "description": "Winter scenes"
      },
      {
        "name": "Spring",
        "tag": "spring",
        "thumbnail": "artwork/esplanade-sunset_2018",
        "description": "Spring scenes"
      }
    ]
  },
  {
    "name": "Period",
    "slug": "period",
    "description": "Filter by (my) historical period",
    "options": [
      {
        "name": "Partnered",
        "tag": "era-melrose",
        "thumbnail": "artwork/susanna-valentine",
        "description": "February 2021 - 2023",
        "sortField": ".completed"
      },
      {
        "name": "Quarantine",
        "tag": "era-quarantine",
        "thumbnail": "artwork/ty4",
        "description": "Didn't get out much: 2020 - 21",
        "sortField": ".completed"
      },
      {
        "name": "Outdoors",
        "tag": "era-current",
        "thumbnail": "artwork/waltham_waterfall",
        "description": "Summer 2019 - Spring 2020",
        "sortField": ".completed"
      },
      {
        "name": "Middle",
        "tag": "era-recent",
        "thumbnail": "artwork/winthrop-square",
        "description": "2015 - 2019"
      },
      {
        "name": "Sabbatical",
        "tag": "sabbatical",
        "thumbnail": "artwork/winter-yosemite",
        "description": "Limited access to materials: 2013-15"
      },
      {
        "name": "Early Work",
        "tag": "early-work",
        "thumbnail": "artwork/orangerie",
        "description": "Expanding horizons: 2010-2012"
      },
      {
        "name": "Learning",
        "tag": "era-learning",
        "thumbnail": "artwork/lattice_prism",
        "description": "Learning to draw: 2009-10"
      }
    ]
  },
  {
    "name": "Medium",
    "slug": "medium",
    "description": "Filter by method (pencil, watercolor, etc)",
    "options": [
      {
        "name": "Graphite",
        "tag": "graphite",
        "thumbnail": "artwork/christian-science-plaza",
        "description": "Regular old pencil",
        "sortField": ".year"
      },
      {
        "name": "Clr Pencil",
        "tag": "colored-pencil",
        "thumbnail": "artwork/winter-yosemite",
        "description": "Clr Pencil",
        "sortField": ".year"
      },
      {
        "name": "WC Pencil",
        "tag": "watercolor pencil",
        "thumbnail": "artwork/leaving-star-island_2015",
        "description": "First drawn with dry pigment, then painted with water to create watercolor",
        "sortField": ".year"
      },
      {
        "name": "Watercolor",
        "tag": "watercolor",
        "thumbnail": "artwork/late-spring-on-the-charles_2017",
        "description": "Traditional watercolor painting",
        "sortField": ".year"
      },
      {
        "name": "Acrylic",
        "tag": "acrylic",
        "thumbnail": "artwork/riparian_balcony",
        "description": "Layered acrylic paints",
        "sortField": ".year"
      }
    ]
  },
  {
    "name": "Availability",
    "slug": "availability",
    "description": "Filter by availability of images for purchase or printing",
    "options": [
      {
        "name": "Original",
        "tag": "for-sale",
        "thumbnail": "artwork/memorial_drive",
        "description": "Original painting is available"
      },
      {
        "name": "Prints, etc",
        "tag": "for-print",
        "thumbnail": "artwork/esplanade-sunset_2018",
        "description": "Buy products made from these"
      },
      {
        "name": "View",
        "tag": "nfs",
        "thumbnail": "artwork/lattice_eye",
        "description": "You can look at these"
      }
    ]
  }
];

export const navDescription = `
I created this filtering system in order to... OK, it was just fun. Not everything has be for 
some useful purpose, you know? Anyway, you can filter by the categories on the top row. The bottom
row is all the options for that category, each with a thumbnail that probably came from that grouping. 
Clicking a thumbnail will show you all the artwork that, in my personal, arbitrary opinion, 
belongs to that option. The Browse by Album button on the left will let you see all of my albums.`;
