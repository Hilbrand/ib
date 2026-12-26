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

import { describe, expect, test } from "vitest";
import kot from "../../../src/ts/belasting/kinderopvangtoeslag";
import data from "../../../src/js/belasting/belasting_data";
import { BeschikbaarInkomen } from "../../../src/ts/berekeningen/BeschikbaarInkomen";
import { MarginaleDruk } from "../../../src/ts/berekeningen/MarginaleDruk";
import { JaarVergelijken } from "../../../src/ts/berekeningen/JaarVergelijken";
import { jsonNaarNavigatie, navigatieNaarJson } from "../../../src/ts/navigatie";
import { maakSamenvatting } from "../../../src/ts/samenvatting";
import { PersoonType, SerieType } from "../../../src/ts/types";

const personen = (p: string): PersoonType[] => navigatieNaarJson({ p }).personen;
const toeslag = (jaar: string, inkomen: number, p: string, werken = true) =>
  kot.kinderopvangtoeslag(jaar, inkomen, personen(p), werken);
const gegevens = (p: string, tab = "bi") =>
  navigatieNaarJson({ tab, p, w: "huur;700", v: "g;2027;2026;jaar;f;0,150000;100;a;1000;0" });

describe("Rekenvoorbeelden Dienst Toeslagen 2024", () => {
  // https://download.belastingdienst.nl/toeslagen/docs/berekening_kinderopvangtoeslag_tg0801z41fd.pdf
  test.each([
    ["1: goedkoper dan maximum uurprijs", "V;V;K05,D,122,8", 60_000, 786],
    ["2: twee kinderen, duurder dan maximum", "V;V;K611,B,65,10.10;K05,D,87,12.45", 120_000, 906],
    ["3: meer dan 230 uur", "V;K05,G,240,6.50", 40_000, 1338],
    ["4: gastouder duurder dan maximum", "V;V;K05,G,108,7.95", 35_000, 747],
  ])("Voorbeeld %s", (_, p, inkomen, perMaand) => {
    expect(Math.floor(toeslag("2024", inkomen, p) / 12)).toBe(perMaand);
  });
});

describe("Tabellen", () => {
  test.each(["2023", "2024", "2025", "2026", "2027"])("Tabel %s is oplopend in inkomen en aflopend in percentage", (jaar) => {
    const tabel = data.KOT[jaar].percentages;

    expect(tabel[0].eerste).toBe(96);
    expect(tabel[tabel.length - 1].tm).toBe(Infinity);
    for (let i = 1; i < tabel.length; i++) {
      expect(tabel[i].tm).toBeGreaterThan(tabel[i - 1].tm);
      expect(tabel[i].eerste).toBeLessThanOrEqual(tabel[i - 1].eerste);
      expect(tabel[i].volgend).toBeLessThanOrEqual(tabel[i - 1].volgend);
      expect(tabel[i].volgend).toBeGreaterThanOrEqual(tabel[i].eerste);
    }
  });

  test("Grens van een inkomensklasse, ook met centen", () => {
    const p = "V;K05,D,100,10";
    expect(toeslag("2027", 71_903, p)).toBe(11_520);
    expect(toeslag("2027", 71_903.99, p)).toBe(11_520);
    expect(toeslag("2027", 71_904, p)).toBe(11_472);
    expect(toeslag("2027", 1_000_000, p)).toBe(4_692);
  });
});

describe("Voorwaarden", () => {
  test("Eerste kind is het kind met de meeste uren, bij gelijke uren met de hoogste kosten", () => {
    // 2027 bij 120.000: percentages uit de tabel
    const { eerste, volgend } = data.KOT["2027"].percentages.find((p) => 120_000 <= p.tm);
    expect(toeslag("2027", 120_000, "V;K05,D,50,10;K05,D,100,5")).toBe(
      Math.floor(+((12 * (500 * eerste + 500 * volgend)) / 100).toFixed(2))
    );
    expect(toeslag("2027", 120_000, "V;K05,D,100,5;K05,D,100,10")).toBe(
      Math.floor(+((12 * (1000 * eerste + 500 * volgend)) / 100).toFixed(2))
    );
  });

  test("Geen toeslag als niet beide ouders werken", () => {
    expect(toeslag("2027", 40_000, "V;V;K05,D,100,10", false)).toBe(0);
    const bereken = (p: string, inkomen: number) => new BeschikbaarInkomen(gegevens(p)).bereken(inkomen, true);
    expect(bereken("V;V;K05,D,100,10", 40_000).kot).toBe(0);
    expect(bereken("V;V,20000;K05,D,100,10", 40_000).kot).toBe(11_520);
    expect(bereken("V;V,P50;K05,D,100,10", 40_000).kot).toBe(11_520);
    expect(bereken("V;K05,D,100,10", 40_000).kot).toBe(11_520);
    expect(bereken("V;K05,D,100,10", 0).kot).toBe(0);
  });

  test("Opvang die niet bij de leeftijd past telt niet mee", () => {
    expect(kot.heeftKinderopvang(personen("V;K611,D,100,10"))).toBe(false);
    expect(kot.heeftKinderopvang(personen("V;K1215,B,100,10"))).toBe(false);
    expect(kot.heeftKinderopvang(personen("V;K05,B,100,10"))).toBe(true);
    expect(kot.heeftKinderopvang([{ ...personen("V;K05,D,100,10")[1], leeftijd: "V" as any }])).toBe(false);
  });
});

describe("Berekening", () => {
  const met = "V;V,30000;K05,D,150,12;K611,B,50,9";
  const zonder = "V;V,30000;K05;K611";

  test("Beschikbaar inkomen daalt met kosten min toeslag, de rest blijft gelijk", () => {
    const a = new BeschikbaarInkomen(gegevens(zonder)).bereken(60_000, true);
    const b = new BeschikbaarInkomen(gegevens(met)).bereken(60_000, true);
    expect(a.kot).toBeUndefined();
    expect(b.opvangkosten).toBe(12 * (1800 + 450));
    expect(b.nettoInkomen).toBe(a.nettoInkomen - b.opvangkosten + b.kot);
    expect({ ...b, nettoInkomen: 0, kot: 0, opvangkosten: 0 }).toEqual({
      ...a,
      nettoInkomen: 0,
      kot: 0,
      opvangkosten: 0,
    });
  });

  test.each(["bi", "md", "vj"])("Grafiek telt op tot het resultaat: %s", (tab) => {
    const g = gegevens(met, tab);
    const model = { bi: BeschikbaarInkomen, md: MarginaleDruk, vj: JaarVergelijken }[tab];
    const series: SerieType[] = [];
    const r = new model(g).verzamelGrafiekSeries(series, 60_000, false);
    const som = series.reduce((s, e) => s + e.getal, 0);
    expect(series.some((s) => s.type === "kinderopvangtoeslag")).toBe(tab !== "bi");
    if (tab === "bi") {
      expect(som).toBeCloseTo(r.nettoInkomen, 0);
    } else if (tab === "vj") {
      expect(som).toBeCloseTo(r.nettoInkomen, 0);
      expect(r.kot).toBeGreaterThan(0);
    } else {
      expect(r.kot).toBeLessThanOrEqual(0);
    }
  });

  test("Marginale druk bevat het verlies aan kinderopvangtoeslag", () => {
    const a = new MarginaleDruk(gegevens(zonder, "md")).bereken(60_000, true);
    const b = new MarginaleDruk(gegevens(met, "md")).bereken(60_000, true);
    // Verandering van toetsingsinkomen 90.000 naar 91.000 blijft binnen een klasse, 91.000 naar 92.000 niet.
    expect(b.kot).toBe(0);
    expect(b.marginaleDruk).toBe(a.marginaleDruk);
    const c = new MarginaleDruk(gegevens(zonder, "md")).bereken(61_000, true);
    const d = new MarginaleDruk(gegevens(met, "md")).bereken(61_000, true);
    expect(d.kot).toBeLessThan(0);
    expect(d.nettoInkomen).toBe(c.nettoInkomen + d.kot);
    expect(d.marginaleDruk).toBeCloseTo(c.marginaleDruk - d.kot / 10, 1);
  });
});

describe("Navigatie en samenvatting", () => {
  test("Link blijft gelijk", () => {
    const p = "V;V,30000;K05,D,150,11.6;K611,B,50,9;K05;K1215";
    expect(jsonNaarNavigatie(navigatieNaarJson({ p })).p).toBe(p);
  });

  test("Ongeldige waarden in de link", () => {
    expect(personen("V;K05,D,abc,-5")[1].kinderopvang).toEqual({ soort: "D", uren: 0, uurprijs: 0 });
    expect(personen("V;K05,X,100,5")[1].kinderopvang).toBeUndefined();
    expect(personen("V;K05,D")[1].kinderopvang).toEqual({ soort: "D", uren: 0, uurprijs: 0 });
  });

  test("Samenvatting", () => {
    expect(maakSamenvatting(gegevens("V;K05,D,100,10"))).toContain("kinderopvang voor een kind,");
    expect(maakSamenvatting(gegevens("V;K05,D,100,10;K611,B,50,9"))).toContain("kinderopvang voor twee kinderen,");
    expect(maakSamenvatting(gegevens("V;K05"))).not.toContain("kinderopvang");
  });
});
