import { expect, test } from "vitest";
import algemeen from "../../../src/ts/berekeningen/algemeen";
import { Berekenen } from "../../../src/ts/berekeningen/Berekenen";
import { navigatieNaarJson } from "../../../src/ts/navigatie";
import { BerekenResultaatType, MarginaleDrukResultaatType } from "../../../src/ts/types";

function gegevens(tab: string, p: string, w: string, vanTot: string = "30000,31000") {
  return navigatieNaarJson({ tab, p, w, v: `t;2027;2026;jaar;f;${vanTot};500;p;3;0` });
}

function bereken(p: string, w: string, inkomen: number, jaar: string = "2027"): BerekenResultaatType {
  return new Berekenen(gegevens("bi", p, w), jaar).bereken(inkomen, true) as BerekenResultaatType;
}

test.each([0, null, undefined, -5])("Tabel met ongeldige stap %s gebruikt standaard stap", (stap) => {
  const invoer = gegevens("bi", "V", "huur;700");
  invoer.visualisatie.stap = stap as number;

  expect(algemeen.berekenTabelData(invoer).length).toBe(11);
});

test.each(["huur;700", "koop;400000;12000"])("Jaar vergelijken tabel bevat brutoloon bij %s", (wonen) => {
  const data = algemeen.berekenTabelData(gegevens("vj", "V", wonen)) as MarginaleDrukResultaatType[];

  expect(data.map((_) => _.brutoloon1)).toEqual([30_000, 30_500, 31_000]);
});

test("Belastingdruk zonder inkomen is 0", () => {
  const data = algemeen.berekenTabelData(gegevens("bd", "V", "huur;700", "0,500")) as any[];

  expect(data[0].belastingdrukPercentage).toBe(0);
});

test("IACK alleen bij kind jonger dan 12 jaar", () => {
  expect(bereken("V;K05", "huur;700", 40_000).iackMax).toBe(2927);
  expect(bereken("V;K611;K1617", "huur;700", 40_000).iackMax).toBe(2927);
  expect(bereken("V;K1215", "huur;700", 40_000).iackMax).toBe(0);
  expect(bereken("V;K1617", "huur;700", 40_000).iackMax).toBe(0);
});

test.each(["2024", "2027"])("Belasting over bijtelling eigen woning zonder hypotheek in %s", (jaar) => {
  const huur = bereken("V", "huur;700", 50_000, jaar);
  const koop = bereken("V", "koop;400000;0", 50_000, jaar);
  // Eigenwoningforfait is 1400
  const bijtelling = jaar === "2024" ? 280 : 461;

  expect(koop.toetsingsInkomen).toBe(50_000 + bijtelling);
  expect(koop.hraMax).toBe(0);
  const tarief = jaar === "2024" ? 0.3697 : 0.3802;
  expect(Math.abs(koop.ibBox1 - huur.ibBox1 - bijtelling * tarief)).toBeLessThanOrEqual(1);
  expect(koop.nettoloonBelasting - huur.nettoloonBelasting).toBe(koop.ibBox1 - huur.ibBox1 + (huur.ahk - koop.ahk));
  expect(koop.nettoloon).toBe(50_000 - koop.nettoloonBelasting);
});
