// Preserve bookmarked galleries after album consolidation. Some images moved
// to a different album than the former gallery as a whole.
export const legacyAlbumRedirects = {
  "plein-air-acrylic": {
    "tag": "landscapes"
  },
  "scenery-loc": {
    "tag": "landscapes",
    "workOverrides": {
      "artwork/ampersand-front": "cards",
      "artwork/arsenal_front": "cards",
      "artwork/aviation_front": "cards",
      "artwork/boston_garden_xmas": "cards",
      "artwork/boston_xmas": "cards",
      "artwork/comm_ave_xmas": "cards",
      "artwork/daffodil_front": "cards",
      "artwork/early_bridge_snow": "cards",
      "artwork/equality-front": "cards",
      "artwork/farwell_bridge_snow": "cards",
      "artwork/hawn_overlook-front": "cards",
      "artwork/hdon_cma_church": "cards",
      "artwork/honeybee_front": "cards",
      "artwork/lowell_mill_river": "cards",
      "artwork/mem_dr_nov": "cards",
      "artwork/metro_state_hosp_frontview-front": "cards",
      "artwork/metro_state_hosp_rearview-front": "cards",
      "artwork/october_snow": "cards",
      "artwork/perkins_school": "cards",
      "artwork/purple_sunset": "cards",
      "artwork/riverwalk_park": "cards",
      "artwork/riverwalk_park_fall-front": "cards",
      "artwork/teaparty_front": "cards",
      "artwork/the_cliffs": "cards",
      "artwork/tooth_fairy-front": "cards",
      "artwork/waltham_footbridge": "cards",
      "artwork/warbasse_residence": "cards",
      "artwork/zucchini_front": "cards"
    }
  },
  "nametag": {
    "tag": "name-art"
  },
  "illumination": {
    "tag": "name-art",
    "workOverrides": {
      "artwork/celia-castle": "cards",
      "artwork/celia-castle2": "cards"
    }
  },
  "gild": {
    "tag": "lettering-decorative",
    "workOverrides": {
      "artwork/edith": "name-art",
      "artwork/gild-d": "cards",
      "artwork/gild-initials-tree": "cards",
      "artwork/gilded-fairy-sil": "cards",
      "artwork/gilded-phoenix": "cards",
      "artwork/iris": "name-art",
      "artwork/julia_raven-plate": "name-art",
      "artwork/pyramid-quest": "cards",
      "artwork/strawberry_r": "cards"
    }
  },
  "stencil": {
    "tag": "cards"
  }
};

export const legacyFilterRedirects = {
  "medium/gild": "style/gilt",
  "medium/stencil": "style/stencil"
};
