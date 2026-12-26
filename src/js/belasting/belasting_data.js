/*
 * Copyright Hilbrand Bouwkamp
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program.  If not, see http://www.gnu.org/licenses/.
 */

/*
  Bron data overgenomen uit JavaScript van proefberekening toeslagen van Belastingdienst website:
  https://www.belastingdienst.nl/common/js/iah/proefberekening_toeslagen.js
*/

const TABEL = {
  2027: {
    TslgTP: 8.05,
    DrempelinkomenKGB: 30910,
    VerhoogdDrempelInkomen: 9650,
    // maxKgb
    Kind1: 2716,
    kindVolgend: 2716,
    VH12Plus: 743,
    VH16Plus: 990,
    VHgeenTP: 3505,
    // afbouwpercentage voor ouders met een toetsingsinkomen
    // afhInk: 0,
    //afbouwfactor: 0.9005, // factor is: 0.0995,
    // Zorgtoeslag
    Drempel: 30910,
    BDA: 0.1376,
    BDMT: 0.1376,
    MaxAlleen: 1689, //  2286(SP) - 0.0193 (TDA) * 30910(Drempel)
    MaxPartner: 3240, // 2286 * 2 - 0.04307 (TDMT) * 30910
  },
  2026: {
    // Kindgebonden budget
    TslgTP: 7.6,
    DrempelinkomenKGB: 29736,
    VerhoogdDrempelInkomen: 9405,
    Kind1: 2580,
    kindVolgend: 2580,
    VH12Plus: 724,
    VH16Plus: 964,
    VHgeenTP: 3416,
    // Zorgtoeslag
    Drempel: 29736,
    BDA: 0.1373,
    BDMT: 0.1373,
    MaxAlleen: 1631, //  2119(SP) - 0.01912 (TDA) * 29736(Drempel)
    MaxPartner: 3123, // 2119 * 2 - 0.04289 (TDMT) * 29736
  },
  2025: {
    // Kindgebonden budget
    TslgTP: 7.1,
    DrempelinkomenKGB: 28406,
    VerhoogdDrempelInkomen: 9138,
    Kind1: 2511,
    kindVolgend: 2511,
    VH12Plus: 703,
    VH16Plus: 936,
    VHgeenTP: 3389,
    // Zorgtoeslag
    Drempel: 28406,
    BDA: 0.137,
    BDMT: 0.137,
    MaxAlleen: 1555,
    MaxPartner: 2974,
  },
  PD2025: {
    // Kindgebonden budget
    TslgTP: 7.1,
    DrempelinkomenKGB: 28406,
    VerhoogdDrempelInkomen: 9138,
    Kind1: 2512,
    kindVolgend: 2512,
    VH12Plus: 703,
    VH16Plus: 936,
    VHgeenTP: 3390,
    // Zorgtoeslag
    Drempel: 28405.68,
    BDA: 0.137,
    BDMT: 0.137,
    MaxAlleen: 1555,
    MaxPartner: 2974,
  },
  2024: {
    // Kindgebonden budget
    TslgTP: 6.75,
    DrempelinkomenKGB: 26819,
    VerhoogdDrempelInkomen: 9030,
    Kind1: 2436,
    kindVolgend: 2436,
    VH12Plus: 694,
    VH16Plus: 924,
    VHgeenTP: 3480,
    // Zorgtoeslag
    SP: 1987,
    Drempel: 26819,
    TDA: 1.879,
    BDA: 0.1367,
    TDMT: 4.256,
    BDMT: 0.1367,
    MaxAlleen: 1483, //  1987(SP) - 0.01879 (TDA) * 26819(Drempel)
    MaxPartner: 2833, // 1987 * 2 - 4.256 (TDMT) * 26819
  },
  2023: {
    // Kindgebonden budget
    TslgTP: 6.75,
    DrempelinkomenKGB: 25070,
    VerhoogdDrempelInkomen: 18327,
    Kind1: 1653,
    kindVolgend: 1532,
    VH12Plus: 267,
    VH16Plus: 476,
    VHgeenTP: 3848,
    // Zorgtoeslag
    SP: 1889,
    Drempel: 25070,
    TDA: 0.123,
    BDA: 0.1364,
    TDMT: 2.378,
    BDMT: 0.1364,
    MaxAlleen: 1858, // 1889 - 0.00123 * 25070
    MaxPartner: 3181, // 1889 * 2 - 2.378 * 25070
  },
};

// Huurtoeslag

const HT = {
  2027: {
    MaxHuur: 959.71,
    AftopA: 740.12,
    AftopB: 793.18,
    KwKrtGrns: 517.14,
    AfbPercEPH: 0.27,
    AfbPercMPH: 0.22,
  },
  2026: {
    MaxHuur: 932.93,
    AftopA: 713.02,
    AftopB: 764.14,
    KwKrtGrns: 498.2,
    AfbPercEPH: 0.27,
    AfbPercMPH: 0.22,
  },
  2025: {
    MaxHuur: 900.07,
    AftopA: 682.96,
    AftopB: 731.93,
    KwKrtGrns: 477.2,
  },
  PD2025: {
    MaxHuur: 911.33,
    AftopA: 694.57,
    AftopB: 744.38,
    KwKrtGrns: 485.32,
  },
  2024: {
    MaxHuur: 879.66,
    AftopA: 650.43,
    AftopB: 697.07,
    KwKrtGrns: 454.47,
  },
  2023: {
    MaxHuur: 808.06,
    AftopA: 647.19,
    AftopB: 693.6,
    KwKrtGrns: 452.2,
  },
};

// Huurtoeslag

const HTBP = {
  2027: {
    EPH: {
      "Factor a": 0,
      "Factor b": 0,
      MinInkGr: 24150,
      TaakStBedr: -47.57,
      MinNrmHr: 260.27,
    },
    EPHAOW: {
      "Factor a": 0,
      "Factor b": 0,
      MinInkGr: 24150,
      TaakStBedr: -47.57,
      MinNrmHr: 260.27,
    },
    MPH: {
      "Factor a": 0,
      "Factor b": 0,
      MinInkGr: 32475,
      TaakStBedr: -47.57,
      MinNrmHr: 258.46,
    },
    MPHAOW: {
      "Factor a": 0,
      "Factor b": 0,
      MinInkGr: 32475,
      TaakStBedr: -47.57,
      MinNrmHr: 258.46,
    },
  },
  2026: {
    EPH: {
      "Factor a": 0,
      "Factor b": 0,
      MinInkGr: 23425,
      TaakStBedr: -48.15,
      MinNrmHr: 250.67,
    },
    EPHAOW: {
      "Factor a": 0,
      "Factor b": 0,
      MinInkGr: 23425,
      TaakStBedr: -48.15,
      MinNrmHr: 250.67,
    },
    MPH: {
      "Factor a": 0,
      "Factor b": 0,
      MinInkGr: 31500,
      TaakStBedr: -48.15,
      MinNrmHr: 248.86,
    },
    MPHAOW: {
      "Factor a": 0,
      "Factor b": 0,
      MinInkGr: 31500,
      TaakStBedr: -48.15,
      MinNrmHr: 248.86,
    },
  },
  2025: {
    EPH: {
      "Factor a": 4.38698e-7,
      "Factor b": 0.000446392665,
      MinInkGr: 22700,
      TaakStBedr: -37.14,
      MinNrmHr: 236.19,
    },
    EPHAOW: {
      "Factor a": 4.38698e-7,
      "Factor b": 0.000446392665,
      MinInkGr: 22700,
      TaakStBedr: -37.14,
      MinNrmHr: 236.19,
    },
    MPH: {
      "Factor a": 2.98184e-7,
      "Factor b": -0.001382497146,
      MinInkGr: 30450,
      TaakStBedr: -37.14,
      MinNrmHr: 234.38,
    },
    MPHAOW: {
      "Factor a": 2.98184e-7,
      "Factor b": -0.001382497146,
      MinInkGr: 30450,
      TaakStBedr: -37.14,
      MinNrmHr: 234.38,
    },
  },
  PD2025: {
    EPH: {
      "Factor a": 4.4982254096873e-7,
      "Factor b": 0.000372288232,
      MinInkGr: 22700,
      TaakStBedr: -37.72,
      // normhuur - 2,27
      MinNrmHr: 240.24,
    },
    EPHAOW: {
      "Factor a": 4.4842822975847e-7,
      "Factor b": 0.000403939096,
      MinInkGr: 22700,
      TaakStBedr: -37.14,
      MinNrmHr: 240.24,
    },
    MPH: {
      "Factor a": 3.0501823004512e-7,
      "Factor b": -0.00145759164,
      MinInkGr: 30450,
      TaakStBedr: -37.14,
      // normhuur - 4,54
      MinNrmHr: 238.43,
    },
    MPHAOW: {
      "Factor a": 3.0323657788089e-7,
      "Factor b": -0.001403340332,
      MinInkGr: 30450,
      TaakStBedr: -37.14,
      MinNrmHr: 238.43,
    },
  },
  2024: {
    EPH: {
      "Factor a": 4.1337e-7,
      "Factor b": 0.002393492603,
      MinInkGr: 20700,
      TaakStBedr: -37.72,
      MinNrmHr: 226.67,
    },
    EPHAOW: {
      "Factor a": 5.59775e-7,
      "Factor b": -0.002120192534,
      MinInkGr: 22025,
      TaakStBedr: -37.72,
      MinNrmHr: 224.85,
    },
    MPH: {
      "Factor a": 2.4449e-7,
      "Factor b": 0.001807837711,
      MinInkGr: 26975,
      TaakStBedr: -37.72,
      MinNrmHr: 226.67,
    },
    MPHAOW: {
      "Factor a": 3.63503e-7,
      "Factor b": -0.003053924481,
      MinInkGr: 29325,
      TaakStBedr: -37.72,
      MinNrmHr: 223.04,
    },
  },
  2023: {
    EPH: {
      "Factor a": 0.000000474433,
      "Factor b": 0.002448638402,
      MinInkGr: 19375,
      TaakStBedr: 0,
      MinNrmHr: 225.54,
    },
    EPHAOW: {
      "Factor a": 0.000000671404,
      "Factor b": -0.002850602044,
      MinInkGr: 20500,
      TaakStBedr: 0,
      MinNrmHr: 223.72,
    },
    MPH: {
      "Factor a": 0.000000279402,
      "Factor b": 0.001893212113,
      MinInkGr: 25225,
      TaakStBedr: 0,
      MinNrmHr: 225.54,
    },
    MPHAOW: {
      "Factor a": 0.000000430722,
      "Factor b": -0.003611907743,
      MinInkGr: 27275,
      TaakStBedr: 0,
      MinNrmHr: 221.91,
    },
  },
};

// Inkomsten afhankelijk combinatie korting
// https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/inkomensafhankelijke_combikorting/inkomensafhankelijke-combinatiekorting-2025
const IACK = {
  2027: {
    H: {
      MinAInk: 6336,
      InkKorting: 0.1145,
      MaxInkAfKrt: 2927,
    },
    HAOW: {
      MinAInk: 6336,
      InkKorting: 0.0572,
      MaxInkAfKrt: 1463,
    },
  },
  2026: {
    H: {
      MinAInk: 6239,
      InkKorting: 0.1145,
      MaxInkAfKrt: 3032,
    },
    HAOW: {
      MinAInk: 6239,
      InkKorting: 0.0572,
      MaxInkAfKrt: 1513,
    },
  },
  2025: {
    H: {
      MinAInk: 6146,
      InkKorting: 0.1145,
      MaxInkAfKrt: 2986,
    },
    HAOW: {
      MinAInk: 5548,
      InkKorting: 0.0573,
      MaxInkAfKrt: 1495,
    },
  },
  PD2025: {
    H: {
      MinAInk: 6146,
      InkKorting: 0.1145,
      MaxInkAfKrt: 2986,
    },
    HAOW: {
      MinAInk: 5548,
      InkKorting: 0.059,
      MaxInkAfKrt: 1389,
    },
  },
  2024: {
    H: {
      MinAInk: 6074,
      InkKorting: 0.1145,
      MaxInkAfKrt: 2950,
    },
    // 2024 nog gegevens van 2023
    HAOW: {
      MinAInk: 5548,
      InkKorting: 0.059,
      MaxInkAfKrt: 1389,
    },
  },
  2023: {
    H: {
      MinAInk: 5548,
      InkKorting: 0.1145,
      MaxInkAfKrt: 2694,
    },
    HAOW: {
      MinAInk: 5548,
      InkKorting: 0.059,
      MaxInkAfKrt: 1389,
    },
  },
};

// Kinderbijslag per kwartaal
// https://www.svb.nl/nl/kinderbijslag/bedragen-betaaldagen/bedragen-kinderbijslag
const KBS = {
  2027: {
    K05: 298.40,
    K611: 362.35,
    K1217: 426.29,
  },
  2026: {
    K05: 291.49,
    K611: 353.95,
    K1217: 416.41,
  },
  2025: {
    K05: 286.45,
    K611: 347.83,
    K1217: 409.21,
  },
  PD2025: {
    K05: 291.7,
    K611: 354.24,
    K1217: 416.75,
  },
  // Kinderbijslag 2024 is vanaf 1 juli 2024
  2024: {
    K05: 281.69,
    K611: 342.05,
    K1217: 402.41,
  },
  2023: {
    K05: 261.7,
    K611: 317.77,
    K1217: 373.85,
  },
};

// Kinderopvangtoeslag
// Maximum uurprijs per soort opvang (D: dagopvang, B: buitenschoolse opvang, G: gastouderopvang) en
// percentages voor het eerste en volgende kind, tot en met (tm) een gezamenlijk toetsingsinkomen.
// Opeenvolgende inkomensklassen met dezelfde percentages zijn samengevoegd.
// 2025 t/m 2027: https://www.rijksoverheid.nl/onderwerpen/kinderopvangtoeslag/bedragen-kinderopvangtoeslag-2027
// 2024: https://zoek.officielebekendmakingen.nl/stb-2023-295.html en stb-2024-161.html (uurprijzen)
// 2023: https://zoek.officielebekendmakingen.nl/stb-2022-386.html en stb-2023-248.html (uurprijzen)
const KOT_MAX_UREN = 230; // per kind per maand
const KOT = {
  2027: {
    uurprijs: { D: 11.6, B: 10.31, G: 8.77 },
    percentages: [
      { tm: 71903, eerste: 96, volgend: 96 },
      { tm: 75835, eerste: 95.6, volgend: 96 },
      { tm: 79769, eerste: 93.3, volgend: 95.7 },
      { tm: 83698, eerste: 91, volgend: 95.4 },
      { tm: 87632, eerste: 88.8, volgend: 94.7 },
      { tm: 91562, eerste: 86.3, volgend: 94.2 },
      { tm: 95493, eerste: 84, volgend: 93.7 },
      { tm: 99425, eerste: 81.8, volgend: 93 },
      { tm: 103355, eerste: 79.4, volgend: 92.4 },
      { tm: 107292, eerste: 77.2, volgend: 92 },
      { tm: 111222, eerste: 74.7, volgend: 91.7 },
      { tm: 115152, eerste: 72.4, volgend: 91 },
      { tm: 119084, eerste: 70.2, volgend: 90.6 },
      { tm: 123091, eerste: 67.8, volgend: 90.1 },
      { tm: 127120, eerste: 65.7, volgend: 89.4 },
      { tm: 131145, eerste: 63.6, volgend: 88.9 },
      { tm: 135171, eerste: 61.5, volgend: 88.5 },
      { tm: 139195, eerste: 59.3, volgend: 88.2 },
      { tm: 143223, eerste: 57.4, volgend: 87.5 },
      { tm: 147250, eerste: 55.5, volgend: 86.9 },
      { tm: 151278, eerste: 53.6, volgend: 86.5 },
      { tm: 155300, eerste: 51.6, volgend: 85.9 },
      { tm: 159325, eerste: 49.6, volgend: 85.5 },
      { tm: 163355, eerste: 47.6, volgend: 84.8 },
      { tm: 167379, eerste: 45.6, volgend: 84.2 },
      { tm: 171405, eerste: 43.6, volgend: 83.2 },
      { tm: 175430, eerste: 41.6, volgend: 82.9 },
      { tm: 179458, eerste: 39.6, volgend: 82.1 },
      { tm: 183489, eerste: 39.1, volgend: 81.2 },
      { tm: 187511, eerste: 39.1, volgend: 80.6 },
      { tm: 191537, eerste: 39.1, volgend: 79.7 },
      { tm: 195560, eerste: 39.1, volgend: 79.2 },
      { tm: 199589, eerste: 39.1, volgend: 78.4 },
      { tm: 203618, eerste: 39.1, volgend: 77.7 },
      { tm: 207645, eerste: 39.1, volgend: 77 },
      { tm: 211670, eerste: 39.1, volgend: 76 },
      { tm: 215691, eerste: 39.1, volgend: 75.5 },
      { tm: 219722, eerste: 39.1, volgend: 74.8 },
      { tm: 223746, eerste: 39.1, volgend: 74 },
      { tm: 227773, eerste: 39.1, volgend: 73.3 },
      { tm: 231800, eerste: 39.1, volgend: 72.7 },
      { tm: 235824, eerste: 39.1, volgend: 71.9 },
      { tm: 239851, eerste: 39.1, volgend: 71.1 },
      { tm: 243876, eerste: 39.1, volgend: 70.6 },
      { tm: Infinity, eerste: 39.1, volgend: 69.7 },
    ],
  },
  2026: {
    uurprijs: { D: 11.23, B: 9.98, G: 8.49 },
    percentages: [
      { tm: 56412, eerste: 96, volgend: 96 },
      { tm: 58184, eerste: 95.5, volgend: 95.6 },
      { tm: 59957, eerste: 94.8, volgend: 95.6 },
      { tm: 61895, eerste: 93.9, volgend: 95.6 },
      { tm: 65695, eerste: 92.4, volgend: 95.6 },
      { tm: 69492, eerste: 91.6, volgend: 95.2 },
      { tm: 73292, eerste: 90.5, volgend: 94.6 },
      { tm: 77094, eerste: 88.2, volgend: 94.2 },
      { tm: 80891, eerste: 85.9, volgend: 93.9 },
      { tm: 84693, eerste: 83.7, volgend: 93.2 },
      { tm: 88491, eerste: 81.2, volgend: 92.7 },
      { tm: 92291, eerste: 78.9, volgend: 92.2 },
      { tm: 96091, eerste: 76.7, volgend: 91.5 },
      { tm: 99889, eerste: 74.3, volgend: 90.9 },
      { tm: 103694, eerste: 72.1, volgend: 90.5 },
      { tm: 107492, eerste: 69.6, volgend: 90.2 },
      { tm: 111290, eerste: 67.3, volgend: 89.5 },
      { tm: 115090, eerste: 65.1, volgend: 89.1 },
      { tm: 118963, eerste: 62.7, volgend: 88.6 },
      { tm: 122857, eerste: 60.6, volgend: 87.9 },
      { tm: 126747, eerste: 58.5, volgend: 87.4 },
      { tm: 130638, eerste: 56.4, volgend: 87 },
      { tm: 134527, eerste: 54.2, volgend: 86.7 },
      { tm: 138420, eerste: 52.3, volgend: 86 },
      { tm: 142312, eerste: 50.4, volgend: 85.4 },
      { tm: 146205, eerste: 48.5, volgend: 85 },
      { tm: 150092, eerste: 46.5, volgend: 84.4 },
      { tm: 153982, eerste: 44.5, volgend: 84 },
      { tm: 157877, eerste: 42.5, volgend: 83.3 },
      { tm: 161766, eerste: 40.5, volgend: 82.7 },
      { tm: 165657, eerste: 38.5, volgend: 81.7 },
      { tm: 169547, eerste: 36.5, volgend: 81.4 },
      { tm: 173440, eerste: 36.5, volgend: 80.6 },
      { tm: 177335, eerste: 36.5, volgend: 79.7 },
      { tm: 181223, eerste: 36.5, volgend: 79.1 },
      { tm: 185114, eerste: 36.5, volgend: 78.2 },
      { tm: 189002, eerste: 36.5, volgend: 77.7 },
      { tm: 192896, eerste: 36.5, volgend: 76.9 },
      { tm: 196789, eerste: 36.5, volgend: 76.2 },
      { tm: 200681, eerste: 36.5, volgend: 75.5 },
      { tm: 204571, eerste: 36.5, volgend: 74.5 },
      { tm: 208458, eerste: 36.5, volgend: 74 },
      { tm: 212353, eerste: 36.5, volgend: 73.3 },
      { tm: 216242, eerste: 36.5, volgend: 72.5 },
      { tm: 220134, eerste: 36.5, volgend: 71.8 },
      { tm: 224026, eerste: 36.5, volgend: 71.2 },
      { tm: 227915, eerste: 36.5, volgend: 70.4 },
      { tm: 231807, eerste: 36.5, volgend: 69.6 },
      { tm: 235697, eerste: 36.5, volgend: 69.1 },
      { tm: Infinity, eerste: 36.5, volgend: 68.2 },
    ],
  },
  2025: {
    uurprijs: { D: 10.71, B: 9.52, G: 8.1 },
    percentages: [
      { tm: 47403, eerste: 96, volgend: 96 },
      { tm: 49108, eerste: 95.3, volgend: 95.6 },
      { tm: 50811, eerste: 94.6, volgend: 95.2 },
      { tm: 52519, eerste: 93.7, volgend: 94.8 },
      { tm: 54221, eerste: 93.1, volgend: 94.5 },
      { tm: 55925, eerste: 92.3, volgend: 94.5 },
      { tm: 57629, eerste: 91.6, volgend: 94.5 },
      { tm: 59492, eerste: 90.7, volgend: 94.5 },
      { tm: 63144, eerste: 89.2, volgend: 94.5 },
      { tm: 66794, eerste: 88.4, volgend: 94.1 },
      { tm: 70446, eerste: 87.3, volgend: 93.5 },
      { tm: 74100, eerste: 85, volgend: 93.1 },
      { tm: 77750, eerste: 82.7, volgend: 92.8 },
      { tm: 81404, eerste: 80.5, volgend: 92.1 },
      { tm: 85055, eerste: 78, volgend: 91.6 },
      { tm: 88707, eerste: 75.7, volgend: 91.1 },
      { tm: 92360, eerste: 73.5, volgend: 90.4 },
      { tm: 96010, eerste: 71.1, volgend: 89.8 },
      { tm: 99667, eerste: 68.9, volgend: 89.4 },
      { tm: 103318, eerste: 66.4, volgend: 89.1 },
      { tm: 106968, eerste: 64.1, volgend: 88.4 },
      { tm: 110621, eerste: 61.9, volgend: 88 },
      { tm: 114344, eerste: 59.5, volgend: 87.5 },
      { tm: 118086, eerste: 57.4, volgend: 86.8 },
      { tm: 121825, eerste: 55.3, volgend: 86.3 },
      { tm: 125565, eerste: 53.2, volgend: 85.9 },
      { tm: 129303, eerste: 51, volgend: 85.6 },
      { tm: 133045, eerste: 49.1, volgend: 84.9 },
      { tm: 136786, eerste: 47.2, volgend: 84.3 },
      { tm: 140528, eerste: 45.3, volgend: 83.9 },
      { tm: 144264, eerste: 43.3, volgend: 83.3 },
      { tm: 148003, eerste: 41.3, volgend: 82.9 },
      { tm: 151746, eerste: 39.3, volgend: 82.2 },
      { tm: 155484, eerste: 37.3, volgend: 81.6 },
      { tm: 159224, eerste: 35.3, volgend: 80.6 },
      { tm: 162963, eerste: 33.3, volgend: 80.3 },
      { tm: 166705, eerste: 33.3, volgend: 79.5 },
      { tm: 170449, eerste: 33.3, volgend: 78.6 },
      { tm: 174186, eerste: 33.3, volgend: 78 },
      { tm: 177926, eerste: 33.3, volgend: 77.1 },
      { tm: 181663, eerste: 33.3, volgend: 76.6 },
      { tm: 185406, eerste: 33.3, volgend: 75.8 },
      { tm: 189147, eerste: 33.3, volgend: 75.1 },
      { tm: 192888, eerste: 33.3, volgend: 74.4 },
      { tm: 196627, eerste: 33.3, volgend: 73.4 },
      { tm: 200363, eerste: 33.3, volgend: 72.9 },
      { tm: 204107, eerste: 33.3, volgend: 72.2 },
      { tm: 207845, eerste: 33.3, volgend: 71.4 },
      { tm: 211586, eerste: 33.3, volgend: 70.7 },
      { tm: 215327, eerste: 33.3, volgend: 70.1 },
      { tm: 219065, eerste: 33.3, volgend: 69.3 },
      { tm: 222806, eerste: 33.3, volgend: 68.5 },
      { tm: 226545, eerste: 33.3, volgend: 68 },
      { tm: Infinity, eerste: 33.3, volgend: 67.1 },
    ],
  },
  2024: {
    uurprijs: { D: 10.25, B: 9.12, G: 7.53 },
    percentages: [
      { tm: 28297, eerste: 96, volgend: 96 },
      { tm: 29786, eerste: 95.5, volgend: 95.6 },
      { tm: 31273, eerste: 94.4, volgend: 95.4 },
      { tm: 32757, eerste: 93.4, volgend: 95.2 },
      { tm: 34357, eerste: 92.5, volgend: 95 },
      { tm: 35955, eerste: 91.9, volgend: 94.9 },
      { tm: 37557, eerste: 90.9, volgend: 94.7 },
      { tm: 39155, eerste: 90.4, volgend: 94.5 },
      { tm: 40759, eerste: 89.5, volgend: 94.5 },
      { tm: 42359, eerste: 88.7, volgend: 94.5 },
      { tm: 43997, eerste: 88.1, volgend: 94.5 },
      { tm: 45637, eerste: 87.3, volgend: 94.5 },
      { tm: 47278, eerste: 86.6, volgend: 94.5 },
      { tm: 48918, eerste: 85.9, volgend: 94.5 },
      { tm: 50562, eerste: 85, volgend: 94.5 },
      { tm: 52201, eerste: 84.5, volgend: 94.5 },
      { tm: 53841, eerste: 83.7, volgend: 94.5 },
      { tm: 55482, eerste: 83, volgend: 94.5 },
      { tm: 57275, eerste: 82.1, volgend: 94.5 },
      { tm: 60791, eerste: 80.6, volgend: 94.5 },
      { tm: 64305, eerste: 79.8, volgend: 94.1 },
      { tm: 67821, eerste: 78.7, volgend: 93.5 },
      { tm: 71339, eerste: 76.4, volgend: 93.1 },
      { tm: 74853, eerste: 74.1, volgend: 92.8 },
      { tm: 78371, eerste: 71.9, volgend: 92.1 },
      { tm: 81886, eerste: 69.4, volgend: 91.6 },
      { tm: 85402, eerste: 67.1, volgend: 91.1 },
      { tm: 88919, eerste: 64.9, volgend: 90.4 },
      { tm: 92433, eerste: 62.5, volgend: 89.8 },
      { tm: 95954, eerste: 60.3, volgend: 89.4 },
      { tm: 99469, eerste: 57.8, volgend: 89.1 },
      { tm: 102983, eerste: 55.5, volgend: 88.4 },
      { tm: 106499, eerste: 53.3, volgend: 88 },
      { tm: 110084, eerste: 50.9, volgend: 87.5 },
      { tm: 113686, eerste: 48.8, volgend: 86.8 },
      { tm: 117286, eerste: 46.7, volgend: 86.3 },
      { tm: 120887, eerste: 44.6, volgend: 85.9 },
      { tm: 124485, eerste: 42.4, volgend: 85.6 },
      { tm: 128088, eerste: 40.5, volgend: 84.9 },
      { tm: 131690, eerste: 38.6, volgend: 84.3 },
      { tm: 135292, eerste: 36.7, volgend: 83.9 },
      { tm: 138889, eerste: 34.7, volgend: 83.3 },
      { tm: 142489, eerste: 33.3, volgend: 82.9 },
      { tm: 146092, eerste: 33.3, volgend: 82.2 },
      { tm: 149691, eerste: 33.3, volgend: 81.6 },
      { tm: 153292, eerste: 33.3, volgend: 80.6 },
      { tm: 156891, eerste: 33.3, volgend: 80.3 },
      { tm: 160494, eerste: 33.3, volgend: 79.5 },
      { tm: 164098, eerste: 33.3, volgend: 78.6 },
      { tm: 167696, eerste: 33.3, volgend: 78 },
      { tm: 171297, eerste: 33.3, volgend: 77.1 },
      { tm: 174895, eerste: 33.3, volgend: 76.6 },
      { tm: 178498, eerste: 33.3, volgend: 75.8 },
      { tm: 182100, eerste: 33.3, volgend: 75.1 },
      { tm: 185701, eerste: 33.3, volgend: 74.4 },
      { tm: 189301, eerste: 33.3, volgend: 73.4 },
      { tm: 192898, eerste: 33.3, volgend: 72.9 },
      { tm: 196502, eerste: 33.3, volgend: 72.2 },
      { tm: 200101, eerste: 33.3, volgend: 71.4 },
      { tm: 203703, eerste: 33.3, volgend: 70.7 },
      { tm: 207304, eerste: 33.3, volgend: 70.1 },
      { tm: 210903, eerste: 33.3, volgend: 69.3 },
      { tm: 214505, eerste: 33.3, volgend: 68.5 },
      { tm: 218104, eerste: 33.3, volgend: 68 },
      { tm: Infinity, eerste: 33.3, volgend: 67.1 },
    ],
  },
  2023: {
    uurprijs: { D: 9.12, B: 7.85, G: 6.85 },
    percentages: [
      { tm: 26944, eerste: 96, volgend: 96 },
      { tm: 28362, eerste: 95.5, volgend: 95.6 },
      { tm: 29778, eerste: 94.4, volgend: 95.4 },
      { tm: 31191, eerste: 93.4, volgend: 95.2 },
      { tm: 32715, eerste: 92.5, volgend: 95 },
      { tm: 34236, eerste: 91.9, volgend: 94.9 },
      { tm: 35762, eerste: 90.9, volgend: 94.7 },
      { tm: 37283, eerste: 90.4, volgend: 94.5 },
      { tm: 38811, eerste: 89.5, volgend: 94.5 },
      { tm: 40334, eerste: 88.7, volgend: 94.5 },
      { tm: 41894, eerste: 88.1, volgend: 94.5 },
      { tm: 43456, eerste: 87.3, volgend: 94.5 },
      { tm: 45018, eerste: 86.6, volgend: 94.5 },
      { tm: 46580, eerste: 85.9, volgend: 94.5 },
      { tm: 48145, eerste: 85, volgend: 94.5 },
      { tm: 49706, eerste: 84.5, volgend: 94.5 },
      { tm: 51267, eerste: 83.7, volgend: 94.5 },
      { tm: 52830, eerste: 83, volgend: 94.5 },
      { tm: 54537, eerste: 82.1, volgend: 94.5 },
      { tm: 57885, eerste: 80.6, volgend: 94.5 },
      { tm: 61231, eerste: 79.8, volgend: 94.1 },
      { tm: 64579, eerste: 78.7, volgend: 93.5 },
      { tm: 67929, eerste: 76.4, volgend: 93.1 },
      { tm: 71275, eerste: 74.1, volgend: 92.8 },
      { tm: 74625, eerste: 71.9, volgend: 92.1 },
      { tm: 77972, eerste: 69.4, volgend: 91.6 },
      { tm: 81320, eerste: 67.1, volgend: 91.1 },
      { tm: 84669, eerste: 64.9, volgend: 90.4 },
      { tm: 88015, eerste: 62.5, volgend: 89.8 },
      { tm: 91367, eerste: 60.3, volgend: 89.4 },
      { tm: 94714, eerste: 57.8, volgend: 89.1 },
      { tm: 98060, eerste: 55.5, volgend: 88.4 },
      { tm: 101408, eerste: 53.3, volgend: 88 },
      { tm: 104822, eerste: 50.9, volgend: 87.5 },
      { tm: 108252, eerste: 48.8, volgend: 86.8 },
      { tm: 111680, eerste: 46.7, volgend: 86.3 },
      { tm: 115109, eerste: 44.6, volgend: 85.9 },
      { tm: 118535, eerste: 42.4, volgend: 85.6 },
      { tm: 121965, eerste: 40.5, volgend: 84.9 },
      { tm: 125395, eerste: 38.6, volgend: 84.3 },
      { tm: 128825, eerste: 36.7, volgend: 83.9 },
      { tm: 132250, eerste: 34.7, volgend: 83.3 },
      { tm: 135678, eerste: 33.3, volgend: 82.9 },
      { tm: 139109, eerste: 33.3, volgend: 82.2 },
      { tm: 142536, eerste: 33.3, volgend: 81.6 },
      { tm: 145965, eerste: 33.3, volgend: 80.6 },
      { tm: 149392, eerste: 33.3, volgend: 80.3 },
      { tm: 152822, eerste: 33.3, volgend: 79.5 },
      { tm: 156254, eerste: 33.3, volgend: 78.6 },
      { tm: 159680, eerste: 33.3, volgend: 78 },
      { tm: 163109, eerste: 33.3, volgend: 77.1 },
      { tm: 166535, eerste: 33.3, volgend: 76.6 },
      { tm: 169966, eerste: 33.3, volgend: 75.8 },
      { tm: 173396, eerste: 33.3, volgend: 75.1 },
      { tm: 176824, eerste: 33.3, volgend: 74.4 },
      { tm: 180252, eerste: 33.3, volgend: 73.4 },
      { tm: 183677, eerste: 33.3, volgend: 72.9 },
      { tm: 187109, eerste: 33.3, volgend: 72.2 },
      { tm: 190536, eerste: 33.3, volgend: 71.4 },
      { tm: 193966, eerste: 33.3, volgend: 70.7 },
      { tm: 197395, eerste: 33.3, volgend: 70.1 },
      { tm: 200822, eerste: 33.3, volgend: 69.3 },
      { tm: 204252, eerste: 33.3, volgend: 68.5 },
      { tm: 207679, eerste: 33.3, volgend: 68 },
      { tm: Infinity, eerste: 33.3, volgend: 67.1 },
    ],
  },
};

// Eigenwoningforfait
// https://www.belastingdienst.nl/wps/wcm/connect/nl/koopwoning/content/hoe-werkt-eigenwoningforfait
const EWF = {
  2027: {
    kSchuldFactor: 0.8001,
    ewf: [
      {
        woz: { van: 0, tm: 12500 },
        factor: 0,
      },
      {
        woz: { van: 12500, tm: 25000 },
        factor: 0.001,
      },
      {
        woz: { van: 25000, tm: 50000 },
        factor: 0.002,
      },
      {
        woz: { van: 50000, tm: 75000 },
        factor: 0.0025,
      },
      {
        woz: { van: 75000, tm: 1360000 },
        factor: 0.0035,
      },
      {
        woz: { van: 1360000, tm: Number.MAX_VALUE },
        minimum: 4725,
        factor: 0.0235,
      },
    ],
  },
  2026: {
    kSchuldFactor: 0.8001,
    ewf: [
      {
        woz: { van: 0, tm: 12500 },
        factor: 0,
      },
      {
        woz: { van: 12500, tm: 25000 },
        factor: 0.001,
      },
      {
        woz: { van: 25000, tm: 50000 },
        factor: 0.002,
      },
      {
        woz: { van: 50000, tm: 75000 },
        factor: 0.0025,
      },
      {
        woz: { van: 75000, tm: 1350000 },
        factor: 0.0035,
      },
      {
        woz: { van: 1350000, tm: Number.MAX_VALUE },
        minimum: 4725,
        factor: 0.0235,
      },
    ],
  },
  2025: {
    kSchuldFactor: 0.8001,
    ewf: [
      {
        woz: { van: 0, tm: 12500 },
        factor: 0,
      },
      {
        woz: { van: 12500, tm: 25000 },
        factor: 0.001,
      },
      {
        woz: { van: 25000, tm: 50000 },
        factor: 0.002,
      },
      {
        woz: { van: 50000, tm: 75000 },
        factor: 0.0025,
      },
      {
        woz: { van: 75000, tm: 1330000 },
        factor: 0.0035,
      },
      {
        woz: { van: 1330000, tm: Number.MAX_VALUE },
        minimum: 4655,
        factor: 0.0235,
      },
    ],
  },
  PD2025: {
    kSchuldFactor: 0.8001,
    ewf: [
      {
        woz: { van: 0, tm: 12500 },
        factor: 0,
      },
      {
        woz: { van: 12500, tm: 25000 },
        factor: 0.001,
      },
      {
        woz: { van: 25000, tm: 50000 },
        factor: 0.002,
      },
      {
        woz: { van: 50000, tm: 75000 },
        factor: 0.0025,
      },
      {
        woz: { van: 75000, tm: 1330000 },
        factor: 0.0035,
      },
      {
        woz: { van: 1330000, tm: Number.MAX_VALUE },
        minimum: 4655,
        factor: 0.0235,
      },
    ],
  },
  2024: {
    kSchuldFactor: 0.8001,
    ewf: [
      {
        woz: { van: 0, tm: 12500 },
        factor: 0,
      },
      {
        woz: { van: 12500, tm: 25000 },
        factor: 0.001,
      },
      {
        woz: { van: 25000, tm: 50000 },
        factor: 0.002,
      },
      {
        woz: { van: 50000, tm: 75000 },
        factor: 0.0025,
      },
      {
        woz: { van: 75000, tm: 1310000 },
        factor: 0.0035,
      },
      {
        woz: { van: 1200000, tm: Number.MAX_VALUE },
        minimum: 4200,
        factor: 0.0235,
      },
    ],
  },
  2023: {
    kSchuldFactor: 0.8333,
    ewf: [
      {
        woz: { van: 0, tm: 12500 },
        factor: 0,
      },
      {
        woz: { van: 12500, tm: 25000 },
        factor: 0.001,
      },
      {
        woz: { van: 25000, tm: 50000 },
        factor: 0.002,
      },
      {
        woz: { van: 50000, tm: 75000 },
        factor: 0.0025,
      },
      {
        woz: { van: 75000, tm: 1200000 },
        factor: 0.0035,
      },
      {
        woz: { van: 1200000, tm: Number.MAX_VALUE },
        minimum: 4200,
        factor: 0.0235,
      },
    ],
  },
};

// Algemene Heffingskorting

const AHK = {
  // https://www.rijksfinancien.nl/sites/default/files/bestanden/belastingplan-2027/pakket-belastingplan-2027/fiscale-sleuteltabel-2027.pdf
  2027: {
    V: [
      {
        inkomen: { van: 0, tot: 30910 },
        maximaal: 3164,
        afbouwpunt: 0,
        afbouwfactor: 0,
      },
      {
        inkomen: { van: 30910, tot: 80819 },
        maximaal: 3164,
        afbouwpunt: 30910,
        afbouwfactor: 0.0634,
      },
    ],
    AOW: [
      {
        inkomen: { van: 0, tot: 30910 },
        maximaal: 1582,
        afbouwpunt: 0,
        afbouwfactor: 0,
      },
      {
        inkomen: { van: 30910, tot: 80819 },
        maximaal: 1582,
        afbouwpunt: 30910,
        afbouwfactor: 0.0317,
      },
    ],
  },
  2026: {
    V: [
      {
        inkomen: { tot: 29736 },
        maximaal: 3115,
        afbouwpunt: 0,
        afbouwfactor: 0,
      },
      {
        inkomen: { tot: 78426 },
        maximaal: 3115,
        afbouwpunt: 29736,
        afbouwfactor: 0.06398,
      },
    ],
    AOW: [
      {
        inkomen: { tot: 29736 },
        maximaal: 1556,
        afbouwpunt: 0,
        afbouwfactor: 0,
      },
      {
        inkomen: { tot: 78426 },
        maximaal: 1556,
        afbouwpunt: 29736,
        afbouwfactor: 0.03195,
      },
    ],
  },
  // https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/algemene_heffingskorting/tabel-algemene-heffingskorting-2025
  2025: {
    V: [
      {
        inkomen: { van: 0, tot: 28407 },
        maximaal: 3068,
        afbouwpunt: 0,
        afbouwfactor: 0,
      },
      {
        inkomen: { van: 28407, tot: 76818 },
        maximaal: 3068,
        afbouwpunt: 28406,
        afbouwfactor: 0.06337,
      },
    ],
    AOW: [
      {
        inkomen: { van: 0, tot: 28407 },
        maximaal: 1536,
        afbouwpunt: 0,
        afbouwfactor: 0,
      },
      {
        inkomen: { van: 28407, tot: 76818 },
        maximaal: 1536,
        afbouwpunt: 28406,
        afbouwfactor: 0.0317,
      },
    ],
  },
  PD2025: {
    V: [
      {
        inkomen: { van: 0, tot: 28407 },
        maximaal: 3068,
        afbouwpunt: 0,
        afbouwfactor: 0,
      },
      {
        inkomen: { van: 28407, tot: 76816 },
        maximaal: 3068,
        afbouwpunt: 28406,
        afbouwfactor: 0.06338,
      },
    ],
    AOW: [
      {
        inkomen: { van: 0, tot: 28407 },
        maximaal: 1536,
        afbouwpunt: 0,
        afbouwfactor: 0,
      },
      {
        inkomen: { van: 28407, tot: 76816 },
        maximaal: 1536,
        afbouwpunt: 28406,
        afbouwfactor: 0.03173,
      },
    ],
  },
  // https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/algemene_heffingskorting/tabel-algemene-heffingskorting-2024
  2024: {
    V: [
      {
        inkomen: { van: 0, tot: 24813 },
        maximaal: 3362,
        afbouwpunt: 0,
        afbouwfactor: 0,
      },
      {
        inkomen: { van: 24813, tot: 75518 },
        maximaal: 3362,
        afbouwpunt: 24812,
        afbouwfactor: 0.0663,
      },
    ],
    AOW: [
      {
        inkomen: { van: 0, tot: 24813 },
        maximaal: 1735,
        afbouwpunt: 0,
        afbouwfactor: 0,
      },
      {
        inkomen: { van: 24813, tot: 75518 },
        maximaal: 1735,
        afbouwpunt: 24813,
        afbouwfactor: 0.03421,
      },
    ],
  },
  2023: {
    V: [
      {
        inkomen: { van: 0, tot: 22661 },
        maximaal: 3070,
        afbouwpunt: 0,
        afbouwfactor: 0,
      },
      {
        inkomen: { van: 22661, tot: 73031 },
        maximaal: 3070,
        afbouwpunt: 22660,
        afbouwfactor: 0.06095,
      },
    ],
    AOW: [
      {
        inkomen: { van: 0, tot: 22661 },
        maximaal: 1583,
        afbouwpunt: 0,
        afbouwfactor: 0,
      },
      {
        inkomen: { van: 22661, tot: 73031 },
        maximaal: 1583,
        afbouwpunt: 22660,
        afbouwfactor: 0.03141,
      },
    ],
  },
};

// Arbeidskorting

const AK = {
  // https://www.rijksfinancien.nl/sites/default/files/bestanden/belastingplan-2027/pakket-belastingplan-2027/fiscale-sleuteltabel-2027.pdf
  2027: {
    V: [
      {
        inkomen: { tot: 12438 },
        grens: 0,
        afbouwpunt: 0,
        afbouwfactor: 0.08273,
      },
      {
        inkomen: { tot: 26865 },
        grens: 1029,
        afbouwpunt: 12438,
        afbouwfactor: 0.30297,
      },
      {
        inkomen: { tot: 47784 },
        grens: 5400,
        afbouwpunt: 26865,
        afbouwfactor: 0.01869,
      },
      {
        inkomen: { tot: 136740 },
        grens: 5791,
        afbouwpunt: 47784,
        afbouwfactor: -0.0651,
      },
    ],
    AOW: [
      {
        inkomen: { tot: 12438 },
        grens: 0,
        afbouwpunt: 0,
        afbouwfactor: 0.041365,
      },
      {
        inkomen: { tot: 26865 },
        grens: 514,
        afbouwpunt: 12438,
        afbouwfactor: 0.15148,
      },
      {
        inkomen: { tot: 47784 },
        grens: 2700,
        afbouwpunt: 26865,
        afbouwfactor: 0.00934,
      },
      {
        inkomen: { tot: 136740 },
        grens: 2895,
        afbouwpunt: 47784,
        afbouwfactor: -0.0325,
      },
    ],
  },
  // https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/tabel-arbeidskorting-2026
  2026: {
    V: [
      {
        inkomen: { tot: 11965 },
        grens: 0,
        afbouwpunt: 0,
        afbouwfactor: 0.08324,
      },
      {
        inkomen: { tot: 25845 },
        grens: 996,
        afbouwpunt: 11965,
        afbouwfactor: 0.31009,
      },
      {
        inkomen: { tot: 45592 },
        grens: 5300,
        afbouwpunt: 25845,
        afbouwfactor: 0.0195,
      },
      {
        inkomen: { tot: 132920 },
        grens: 5685,
        afbouwpunt: 45592,
        afbouwfactor: -0.0651,
      },
    ],
    AOW: [
      {
        inkomen: { tot: 11965 },
        grens: 0,
        afbouwpunt: 0,
        afbouwfactor: 0.04156,
      },
      {
        inkomen: { tot: 25845 },
        grens: 498,
        afbouwpunt: 11965,
        afbouwfactor: 0.15483,
      },
      {
        inkomen: { tot: 45592 },
        grens: 2647,
        afbouwpunt: 25845,
        afbouwfactor: 0.00974,
      },
      {
        inkomen: { tot: 132920 },
        grens: 2840,
        afbouwpunt: 45592,
        afbouwfactor: -0.0325,
      },
    ],
  },
  // https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/tabel-arbeidskorting-2025
  2025: {
    V: [
      {
        inkomen: { tot: 12169 },
        grens: 0,
        afbouwpunt: 0,
        afbouwfactor: 0.08053,
      },
      {
        inkomen: { tot: 26288 },
        grens: 980,
        afbouwpunt: 12169,
        afbouwfactor: 0.3003,
      },
      {
        inkomen: { tot: 43071 },
        grens: 5220,
        afbouwpunt: 26288,
        afbouwfactor: 0.02258,
      },
      {
        inkomen: { tot: 129078 },
        grens: 5599,
        afbouwpunt: 43071,
        afbouwfactor: -0.0651,
      },
    ],
    AOW: [
      {
        inkomen: { tot: 12169 },
        grens: 0,
        afbouwpunt: 0,
        afbouwfactor: 0.04029,
      },
      {
        inkomen: { tot: 26288 },
        grens: 491,
        afbouwpunt: 12169,
        afbouwfactor: 0.15023,
      },
      {
        inkomen: { tot: 43071 },
        grens: 2612,
        afbouwpunt: 26288,
        afbouwfactor: 0.0113,
      },
      {
        inkomen: { tot: 129078 },
        grens: 2802,
        afbouwpunt: 43071,
        afbouwfactor: -0.03257,
      },
    ],
  },
  PD2025: {
    V: [
      {
        inkomen: { van: 0, tot: 12170 },
        grens: 0,
        afbouwpunt: 0,
        afbouwfactor: 0.08053,
      },
      {
        inkomen: { van: 12170, tot: 26289 },
        grens: 980,
        afbouwpunt: 12169,
        afbouwfactor: 0.3003,
      },
      {
        inkomen: { van: 26289, tot: 43072 },
        grens: 5220,
        afbouwpunt: 26288,
        afbouwfactor: 0.02258,
      },
      {
        inkomen: { van: 43072, tot: 124935 },
        grens: 5599,
        afbouwpunt: 43071,
        afbouwfactor: -0.0651,
      },
    ],
    AOW: [
      {
        inkomen: { van: 0, tot: 12170 },
        grens: 0,
        afbouwpunt: 0,
        afbouwfactor: 0.04035,
      },
      {
        inkomen: { van: 12170, tot: 26289 },
        grens: 491,
        afbouwpunt: 12169,
        afbouwfactor: 0.15022,
      },
      {
        inkomen: { van: 26289, tot: 42072 },
        grens: 2612,
        afbouwpunt: 26288,
        afbouwfactor: 0.01132,
      },
      {
        inkomen: { van: 42072, tot: 124935 },
        grens: 2802,
        afbouwpunt: 42071,
        afbouwfactor: -0.03258,
      },
    ],
  },
  // https://open.overheid.nl/documenten/dbc8b701-05db-4f38-a3fb-ea0747e34d40/file
  // https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/tabel-arbeidskorting-2024
  2024: {
    V: [
      {
        inkomen: { van: 0, tot: 11491 },
        grens: 0,
        afbouwpunt: 0,
        afbouwfactor: 0.08245,
      },
      {
        inkomen: { van: 11491, tot: 24821 },
        grens: 968,
        afbouwpunt: 11490,
        afbouwfactor: 0.31433,
      },
      {
        inkomen: { van: 24821, tot: 39958 },
        grens: 5158,
        afbouwpunt: 24820,
        afbouwfactor: 0.02471,
      },
      {
        inkomen: { van: 39958, tot: 124935 },
        grens: 5532,
        afbouwpunt: 39957,
        afbouwfactor: -0.0651,
      },
    ],
    AOW: [
      {
        inkomen: { van: 0, tot: 11491 },
        grens: 0,
        afbouwpunt: 0,
        afbouwfactor: 0.04346,
      },
      {
        inkomen: { van: 11491, tot: 24821 },
        grens: 501,
        afbouwpunt: 11490,
        afbouwfactor: 0.16214,
      },
      {
        inkomen: { van: 24821, tot: 39958 },
        grens: 2662,
        afbouwpunt: 24820,
        afbouwfactor: 0.01275,
      },
      {
        inkomen: { van: 39958, tot: 124935 },
        grens: 2854,
        afbouwpunt: 39957,
        afbouwfactor: -0.03358,
      },
    ],
  },
  2023: {
    V: [
      {
        inkomen: { van: 0, tot: 10741 },
        grens: 0,
        afbouwpunt: 0,
        afbouwfactor: 0.08231,
      },
      {
        inkomen: { van: 10741, tot: 23201 },
        grens: 884,
        afbouwpunt: 10740,
        afbouwfactor: 0.29861,
      },
      {
        inkomen: { van: 23201, tot: 37691 },
        grens: 4605,
        afbouwpunt: 23200,
        afbouwfactor: 0.03085,
      },
      {
        inkomen: { van: 37691, tot: 115295 },
        grens: 5052,
        afbouwpunt: 37690,
        afbouwfactor: -0.0651,
      },
    ],
    AOW: [
      {
        inkomen: { van: 0, tot: 10728 },
        grens: 0,
        afbouwpunt: 0,
        afbouwfactor: 0.04241,
      },
      {
        inkomen: { van: 10728, tot: 23201 },
        grens: 457,
        afbouwpunt: 10727,
        afbouwfactor: 0.15388,
      },
      {
        inkomen: { van: 23201, tot: 37691 },
        grens: 2374,
        afbouwpunt: 23200,
        afbouwfactor: 0.01589,
      },
      {
        inkomen: { van: 37691, tot: 115295 },
        grens: 2604,
        afbouwpunt: 37690,
        afbouwfactor: -0.03355,
      },
    ],
  },
};

// AOW 1e schijf is inkomstenbelasting + volksverzekering premie.

const IB = {
  // https://www.rijksfinancien.nl/sites/default/files/bestanden/belastingplan-2027/pakket-belastingplan-2027/fiscale-sleuteltabel-2027.pdf
  2027: {
    V: [
      {
        // 2e schrijf
        tot: 39337,
        // 8.17 + AOW 17.9 + Anw 0.1 + Wlz 9.65
        percentage: 0.3584,
      },
      {
        // 3e schrijf
        vanaf: 39337,
        tot: 80819,
        percentage: 0.3802,
      },
      {
        // 4e schijf
        vanaf: 80819,
        percentage: 0.495,
      },
    ],
    AOW: [
      {
        tot: 41763,
        // 8.17 +  Anw 0.1 + Wlz 9.65
        percentage: 0.1794,
      },
      {
        vanaf: 41763,
        tot: 80819,
        percentage: 0.3802,
      },
      {
        vanaf: 80819,
        percentage: 0.495,
      },
    ],
  },
  2026: {
    // https://www.belastingdienst.nl/wps/wcm/connect/nl/voorlopige-aanslag/content/voorlopige-aanslag-tarieven-en-heffingskortingen
    V: [
      {
        // 2e schrijf
        tot: 38883,
        // 8.17 + AOW 17.9 + Anw 0.1 + Wlz 9.65
        percentage: 0.3575,
      },
      {
        // 3e schrijf
        vanaf: 38883,
        tot: 78426,
        percentage: 0.3756,
      },
      {
        // 4e schijf
        vanaf: 78426,
        percentage: 0.495,
      },
    ],
    AOW: [
      {
        tot: 41123,
        // 8.17 +  Anw 0.1 + Wlz 9.65
        percentage: 0.1785,
      },
      {
        vanaf: 41123,
        tot: 78426,
        percentage: 0.3756,
      },
      {
        vanaf: 78426,
        percentage: 0.495,
      },
    ],
  },
  2025: {
    // https://www.belastingdienst.nl/wps/wcm/connect/nl/voorlopige-aanslag/content/voorlopige-aanslag-tarieven-en-heffingskortingen
    V: [
      {
        // 2e schrijf
        tot: 38441,
        // 8.17 + AOW 17.9 + Anw 0.1 + Wlz 9.65
        percentage: 0.3582,
      },
      {
        // 3e schrijf
        vanaf: 38441,
        tot: 76817,
        percentage: 0.3748,
      },
      {
        // 4e schijf
        vanaf: 76817,
        percentage: 0.495,
      },
    ],
    AOW: [
      {
        tot: 40502,
        // 8.17 +  Anw 0.1 + Wlz 9.65
        percentage: 0.1792,
      },
      {
        vanaf: 40502,
        tot: 76817,
        percentage: 0.3748,
      },
      {
        vanaf: 76817,
        percentage: 0.495,
      },
    ],
  },
  PD2025: {
    // https://www.belastingdienst.nl/wps/wcm/connect/nl/voorlopige-aanslag/content/voorlopige-aanslag-tarieven-en-heffingskortingen
    V: [
      {
        // 2e schrijf
        tot: 38441,
        // 8.17 + AOW 17.9 + Anw 0.1 + Wlz 9.65
        percentage: 0.3582,
      },
      {
        // 3e schrijf
        vanaf: 38441,
        tot: 76816,
        percentage: 0.3748,
      },
      {
        // 4e schijf
        vanaf: 76816,
        percentage: 0.495,
      },
    ],
    AOW: [
      {
        tot: 40502,
        // 8.17 +  Anw 0.1 + Wlz 9.65
        percentage: 0.1792,
      },
      {
        vanaf: 40502,
        tot: 76817,
        percentage: 0.3748,
      },
      {
        vanaf: 76817,
        percentage: 0.495,
      },
    ],
  },
  2024: {
    // https://www.belastingdienst.nl/wps/wcm/connect/nl/voorlopige-aanslag/content/voorlopige-aanslag-tarieven-en-heffingskortingen
    V: [
      {
        tot: 75518,
        // 9.32 + AOW 17.9 + Anw 0.1 + Wlz 9.65
        percentage: 0.3697,
      },
      {
        vanaf: 75518,
        percentage: 0.495,
      },
    ],
    AOW: [
      {
        tot: 40021,
        // 9.32 + Anw 0.1 + Wlz 9.65
        percentage: 0.1907,
      },
      {
        vanaf: 40021,
        tot: 75518,
        percentage: 0.3697,
      },
      {
        vanaf: 75518,
        percentage: 0.495,
      },
    ],
  },
  2023: {
    V: [
      {
        tot: 73031,
        percentage: 0.3693,
      },
      {
        vanaf: 73031,
        percentage: 0.495,
      },
    ],
    AOW: [
      {
        tot: 38703,
        percentage: 0.1903,
      },
      {
        vanaf: 38703,
        tot: 73031,
        percentage: 0.3693,
      },
      {
        vanaf: 73031,
        percentage: 0.495,
      },
    ],
  },
};

const LEEFTIJDEN = {
  K05: "Kind 0 t/m 5 Jaar",
  K611: "Kind 6 t/m 11 Jaar",
  K1215: "Kind 12 t/m 15 jaar",
  K1617: "16 of 17 jaar",
  V: "Volwassene",
  AOW: "AOW Leeftijd",
};

// Wet minimum loon

const WML = {
  2027: 30487.43, // 15.29 per/uur
  2026: 29330.94, // 14,71 per/uur
  2025: 28712.82,
  PD2025: 28712.82,
  2024: 27235.38,
  2023: 23940,
};

const BALKENENDENORM = 223000;
const AVG_HUUR = {
  2027: 772,
  2026: 750,
  2025: 710,
  PD2025: 710,
  2024: 674,
  2023: 600,
};
// https://www.cbs.nl/nl-nl/nieuws/2025/25/gemiddelde-woz-waarde-woningen-5-procent-hoger
const AVG_WOZ = 398000;
const AVG_RENTE = AVG_WOZ * 0.0369;

export default {
  TABEL: TABEL,
  HT: HT,
  HTBP: HTBP,
  IACK: IACK,
  KBS: KBS,
  KOT,
  KOT_MAX_UREN,
  EWF: EWF,
  AHK: AHK,
  AK: AK,
  IB,
  LEEFTIJDEN: LEEFTIJDEN,
  BALKENENDENORM: BALKENENDENORM,
  AVG_HUUR,
  AVG_WOZ,
  AVG_RENTE,
  WML,
};
// https://www.rijksfinancien.nl/belastingplan-2027
