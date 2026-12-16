/** Ponto em unidades do SVG do logo (382 × 351). */
export type Point = readonly [x: number, y: number]

export interface Letter {
  /** Posição do <path> dentro de logo.svg. */
  path: number
  /** Raio do jato: metade da espessura do traço, com folga. */
  radius: number
  /** Movimentos da mão, na ordem; entre um e outro o jato é solto. */
  strokes: Point[][]
  /** Onde a tinta acumula e escorre, e até que distância. */
  drips: { from: Point; length: number }[]
}

/** Na ordem em que alguém escreveria: Street, Dog, Crew. */
export const letters: Letter[] = [
  {
    // S
    path: 1,
    radius: 14,
    strokes: [
      // prettier-ignore
      [[169, 24], [165, 42], [166, 70], [170, 100], [176, 133], [165, 105], [150, 72], [135, 50], [120, 34], [110, 40], [110, 58], [118, 90], [132, 120], [152, 148], [175, 175], [192, 194], [180, 196], [155, 185], [130, 163], [115, 138], [101, 114]],
      // prettier-ignore
      [[103, 118], [112, 148], [123, 190]],
    ],
    drips: [
      { from: [183, 201], length: 46 },
      { from: [121, 190], length: 22 },
    ],
  },
  {
    // treet
    path: 0,
    radius: 7.5,
    strokes: [
      // prettier-ignore
      [[204, 82], [203, 110], [208, 145], [213, 176]],
      // prettier-ignore
      [[160, 95], [178, 106], [200, 107], [220, 109]],
      // prettier-ignore
      [[222, 119], [221, 145], [225, 172], [230, 150], [238, 122], [247, 142]],
      // prettier-ignore
      [[241, 154], [258, 155], [266, 145], [262, 125], [252, 128], [248, 145], [252, 165], [262, 175], [272, 165], [276, 152]],
      // prettier-ignore
      [[271, 150], [288, 159], [296, 148], [292, 122], [293, 148], [284, 128], [275, 136], [276, 158], [283, 175], [293, 185], [303, 173], [306, 155]],
      // prettier-ignore
      [[305, 91], [304, 115], [309, 155], [314, 186]],
      // prettier-ignore
      [[261, 103], [269, 106], [280, 121]],
      // prettier-ignore
      [[278, 115], [300, 117], [322, 118]],
    ],
    drips: [
      { from: [211, 177], length: 30 },
      { from: [292, 186], length: 18 },
    ],
  },
  {
    // D
    path: 6,
    radius: 15,
    strokes: [
      // prettier-ignore
      [[26, 161], [45, 180], [60, 213], [72, 240]],
      // prettier-ignore
      [[64, 212], [63, 185], [63, 160], [78, 162], [92, 178], [106, 208], [115, 245], [117, 285], [113, 303], [95, 295], [72, 272], [48, 256]],
    ],
    drips: [
      { from: [113, 305], length: 34 },
      { from: [70, 239], length: 16 },
    ],
  },
  {
    // og
    path: 3,
    radius: 8.5,
    strokes: [
      // prettier-ignore
      [[145, 209], [136, 208], [128, 228], [128, 248], [134, 256], [145, 246], [149, 228], [144, 208]],
      // prettier-ignore
      [[181, 214], [169, 216], [159, 232], [157, 250], [164, 262], [175, 252], [183, 232], [177, 213]],
      // prettier-ignore
      [[185, 213], [185, 250], [189, 290], [189, 313], [181, 317], [173, 300], [165, 275], [172, 273], [190, 277], [210, 280]],
    ],
    drips: [{ from: [182, 320], length: 24 }],
  },
  {
    // C
    path: 2,
    radius: 14,
    strokes: [
      // prettier-ignore
      [[262, 186], [256, 215], [250, 256], [248, 235], [242, 213], [235, 198], [224, 206], [218, 238], [224, 278], [234, 307], [244, 311], [256, 290], [272, 264]],
    ],
    drips: [{ from: [233, 318], length: 28 }],
  },
  {
    // re
    path: 4,
    radius: 7.5,
    strokes: [
      // prettier-ignore
      [[269, 215], [267, 240], [270, 267], [276, 240], [284, 213], [290, 235]],
      // prettier-ignore
      [[291, 250], [308, 250], [316, 238], [311, 220], [301, 222], [297, 242], [301, 260], [313, 268], [322, 262], [319, 250]],
    ],
    drips: [{ from: [312, 270], length: 20 }],
  },
  {
    // W
    path: 5,
    radius: 8.5,
    strokes: [
      // prettier-ignore
      [[331, 181], [327, 192], [325, 225], [326, 260], [334, 225], [339, 190], [344, 225], [352, 258], [356, 215], [357, 168]],
    ],
    drips: [{ from: [351, 260], length: 38 }],
  },
]
