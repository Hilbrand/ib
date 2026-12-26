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

import { expect, test } from "vitest";
import studieschuld from "../../../src/ts/belasting/studieschuld";
import { BeschikbaarInkomen } from "../../../src/ts/berekeningen/BeschikbaarInkomen";
import { JaarVergelijken } from "../../../src/ts/berekeningen/JaarVergelijken";
import { MarginaleDruk } from "../../../src/ts/berekeningen/MarginaleDruk";
import { jsonNaarNavigatie, navigatieNaarJson } from "../../../src/ts/navigatie";
import { maakBestandsnaam, maakSamenvatting } from "../../../src/ts/samenvatting";
import { bdKolommen, biHuurKolommen, metStudieschuldKolom } from "../../../src/ts/tabellen/tabel_kolommen";
import { InvoerGegevensType, LeeftijdType, PersoonType, StudieschuldRegelType } from "../../../src/ts/types";

const { SF35, SF15 } = StudieschuldRegelType;
const alleen: PersoonType[] = [{ leeftijd: LeeftijdType.V }];
const partner: PersoonType[] = [{ leeftijd: LeeftijdType.V }, { leeftijd: LeeftijdType.V }];
const ouder: PersoonType[] = [{ leeftijd: LeeftijdType.V }, { leeftijd: LeeftijdType.K1617 }];

function gegevens(tab: string, s?: string): InvoerGegevensType {
  return navigatieNaarJson({ tab, p: "V", w: "huur;700", v: "g;2027;2026;jaar;f;10000,100000;100;a;1000;0", s });
}

test.each([
  // Bedragen zoals gepubliceerd door DUO
  ["2027", SF35, alleen, 28405.73],
  ["2027", SF35, partner, 40620.19],
  ["2027", SF35, ouder, 40620.19],
  ["2027", SF15, alleen, 23860.81],
  ["2027", SF15, partner, 34086.88],
  ["2026", SF35, alleen, 26819.42],
  ["2026", SF35, partner, 38351.77],
  ["2026", SF15, alleen, 22528.31],
  ["2026", SF15, ouder, 32183.3],
  ["2025", SF15, alleen, 21058.65],
])("Vrijstelling %s %s", (jaar, regel, personen, expected) => {
  expect(studieschuld.vrijstelling(jaar, regel, personen)).toBeCloseTo(expected, 1);
});

// Verwachte waarden berekend met de code van de rekenhulp van DUO.
test.each([
  [SF35, 30000, 2.7, 35, 109.96],
  [SF35, 30000, 2.33, 35, 104.15],
  [SF35, 30000, 0, 35, 71.43],
  [SF35, 15000, 2.57, 10, 141.68],
  [SF15, 30000, 3.28, 15, 210.53],
  [SF35, 1000, 2.7, 35, 5], // minimum
  [SF15, 2000, 3.28, 15, 45.41], // minimum
  [SF35, 0, 2.7, 35, 0],
  [SF35, null, null, null, 0],
])("Wettelijk maandbedrag %s schuld %d, rente %d%%, %d jaar", (regel, schuld, rente, looptijd, expected) => {
  expect(studieschuld.wettelijkMaandbedrag({ regel, schuld, rente, looptijd })).toBeCloseTo(expected, 2);
});

// Verwachte draagkracht per maand berekend met de code van de rekenhulp van DUO.
// De schuld is hoog genoeg om niet te begrenzen.
test.each([
  [SF35, "alleen", alleen, 50000, 71.9809],
  [SF35, "partner", partner, 50000, 31.26602],
  [SF35, "partner", partner, 80000, 131.26602],
  [SF35, "alleenstaande ouder", ouder, 50000, 31.26602],
  [SF15, "alleen", alleen, 50000, 261.39187],
  [SF15, "partner", partner, 50000, 159.13124],
  [SF15, "partner", partner, 80000, 459.13124],
])("Aflossing naar draagkracht %s %s", (regel, _, personen, inkomen, expected) => {
  const schuld = { regel, schuld: 200000, rente: 3, looptijd: 15 };

  expect(studieschuld.aflossing("2027", inkomen, personen, schuld)).toBe(Math.round(12 * expected));
});

test.each([
  ["onder vrijstelling", SF35, 28000, 30000, 0],
  ["draagkracht lager dan 5 euro per maand", SF35, 29900, 30000, 0],
  ["draagkracht net boven 5 euro per maand", SF35, 29910, 30000, 60],
  ["SF15 heeft geen ondergrens", SF15, 24000, 30000, 17],
  ["maximaal wettelijk maandbedrag", SF35, 100000, 30000, 1319],
  ["niet meer dan de schuld met rente", SF15, 100000, 100, 103],
  ["geen schuld ingevuld", SF35, 50000, null, 0],
])("Aflossing 2027 %s", (_, regel, inkomen, schuld, expected) => {
  const rente = regel === SF35 ? 2.7 : 3.28;
  const looptijd = regel === SF35 ? 35 : 15;

  expect(studieschuld.aflossing("2027", inkomen, alleen, { regel, schuld, rente, looptijd })).toBe(expected);
});

test.each([
  ["V", 864],
  ["V;V", 375],
  ["V;V,30000", 1575],
  ["V;V,30000;V,20000", 1575], // Inkomen van andere volwassene dan partner telt niet mee
])("Aflossing in huishouden %s", (p, expected) => {
  const invoer = { ...gegevens("bi", "SF35;90000;2.7;35"), personen: navigatieNaarJson({ p }).personen };

  expect(new BeschikbaarInkomen(invoer).bereken(50000, false).studieschuld).toBe(expected);
});

test("Geen studieschuld geeft geen aflossing", () => {
  expect(studieschuld.aflossing("2027", 50000, alleen, undefined)).toBeUndefined();
});

test("Aflossing gaat van beschikbaar inkomen af", () => {
  const zonder = new BeschikbaarInkomen(gegevens("bi")).bereken(50000, false);
  const met = new BeschikbaarInkomen(gegevens("bi", "SF35;50000;2.7;35")).bereken(50000, false);

  expect(met.studieschuld).toBe(864);
  expect(met.nettoInkomen).toBe(zonder.nettoInkomen - 864);
  expect(met.nettoloon).toBe(zonder.nettoloon);
});

test("Totaal van grafiek is gelijk aan beschikbaar inkomen", () => {
  const series = [];
  const resultaat = new BeschikbaarInkomen(gegevens("bi", "SF35;50000;2.7;35")).verzamelGrafiekSeries(
    series,
    50000,
    false
  );

  expect(series.reduce((totaal, _) => totaal + _.getal, 0)).toBeCloseTo(resultaat.nettoInkomen, 0);
});

test.each([
  ["SF35;50000;2.7;35", 4],
  ["SF15;90000;3.28;15", 12],
  ["SF35;5000;2.7;35", 0], // Wettelijk maandbedrag is al bereikt
])("Marginale druk %s neemt toe met %d procentpunt", (s, expected) => {
  const zonder = new MarginaleDruk(gegevens("md")).bereken(50000, false);
  const model = new MarginaleDruk(gegevens("md", s));
  const met = model.bereken(50000, false);
  const series = [];
  model.verzamelGrafiekSeries(series, 50000, false);

  expect(met.marginaleDruk - zonder.marginaleDruk).toBeCloseTo(expected, 1);
  expect(met.nettoArbeidsinkomen).toBe(met.nettoInkomen);
  expect(series.find((_) => _.type === "aflossing studieschuld").getal).toBeCloseTo(expected, 1);
});

test("Zonder studieschuld geen serie in grafiek", () => {
  const series = [];
  new MarginaleDruk(gegevens("md")).verzamelGrafiekSeries(series, 50000, false);

  expect(series.map((_) => _.type)).not.toContain("aflossing studieschuld");
});

test("Jaar vergelijken: hogere vrijstelling in 2027 is lagere aflossing", () => {
  const resultaat = new JaarVergelijken(gegevens("vj", "SF35;50000;2.7;35")).bereken(50000, false);

  // 2026: 927, 2027: 864
  expect(resultaat.studieschuld).toBe(63);
});

test("Navigatie studieschuld heen en terug", () => {
  const json = gegevens("bi", "SF15;12345.67;2.21;7");

  expect(json.studieschuld).toEqual({ regel: SF15, schuld: 12345.67, rente: 2.21, looptijd: 7 });
  expect(jsonNaarNavigatie(json).s).toBe("SF15;12345.67;2.21;7");
  expect(jsonNaarNavigatie(gegevens("bi"))).not.toHaveProperty("s");
});

test.each([
  ["onbekend;100", undefined],
  ["", undefined],
  ["SF35", { regel: SF35, schuld: 0, rente: 0, looptijd: 35 }],
  ["SF35;<b>x</b>;<i>;x", { regel: SF35, schuld: 0, rente: 0, looptijd: 35 }],
  ["SF15;-5;-1;99", { regel: SF15, schuld: 0, rente: 0, looptijd: 15 }],
])("Ongeldige navigatie '%s'", (s, expected) => {
  expect(gegevens("bi", s).studieschuld).toEqual(expected);
});

test("Samenvatting en bestandsnaam", () => {
  expect(maakSamenvatting(gegevens("bi", "SF35;50000;2.7;35"))).toContain(
    ", studieschuld (SF35) van &euro; 50000 met 2.7% rente"
  );
  expect(maakBestandsnaam(gegevens("bi", "SF35;50000;2.7;35"))).toBe("bi-alleenstaande-huurwoning-studieschuld");
});

test("Kolom studieschuld staat voor netto inkomen", () => {
  const keys = metStudieschuldKolom(biHuurKolommen()).map((_: any) => _.key);

  expect(keys.slice(-2)).toEqual(["studieschuld", "nettoInkomen"]);
  expect(metStudieschuldKolom(bdKolommen())).toEqual(bdKolommen());
});
