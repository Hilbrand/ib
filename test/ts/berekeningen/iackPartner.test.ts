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
import iack from "../../../src/ts/belasting/inkomensafhankelijkecombinatiekorting";
import { BeschikbaarInkomen } from "../../../src/ts/berekeningen/BeschikbaarInkomen";
import { MarginaleDruk } from "../../../src/ts/berekeningen/MarginaleDruk";
import { navigatieNaarJson } from "../../../src/ts/navigatie";
import { SerieType } from "../../../src/ts/types";

const gegevens = (p: string, jaar = 2027, tab = "bi") =>
  navigatieNaarJson({ tab, p, w: "huur;772", v: `g;${jaar};2026;jaar;f;10000,100000;100;a;1000;0` });
const bereken = (p: string, inkomen: number, jaar?: number) =>
  new BeschikbaarInkomen(gegevens(p, jaar)).bereken(inkomen, true);

describe("IACK van de partner", () => {
  test.each([2023, 2024, 2025, 2026, 2027])("Partner krijgt hetzelfde als wanneer die eerste persoon is: %s", (jaar) => {
    for (const leeftijd of ["V", "AOW"]) {
      for (let partner = 1_000; partner < 60_000; partner += 1_000) {
        const met = bereken(`${leeftijd};V,60000;K05`, partner, jaar);
        const zonder = bereken(`${leeftijd};V,60000;K1215`, partner, jaar);

        expect(bereken(`V;${leeftijd},${partner};K05`, 60_000, jaar).iackPartner).toBe(met.nettoloon - zonder.nettoloon);
      }
    }
  });

  test("Nooit beide partners tegelijk, bij gelijk inkomen de eerste persoon", () => {
    for (let inkomen = 10_000; inkomen <= 60_000; inkomen += 500) {
      const { iackMax, iackPartner } = bereken("V;V,30000;K05", inkomen);
      expect(iackMax > 0).toBe(inkomen <= 30_000);
      expect(iackPartner > 0).toBe(inkomen > 30_000);
    }
    expect(iack.voordeelPartner("2027", 30_000, 30_000, false)).toBe(0);
  });

  test("Niet zonder kind jonger dan 12 of zonder partner met inkomen", () => {
    expect(bereken("V;V,20000;K1215", 40_000).iackPartner).toBeUndefined();
    expect(bereken("V;V;K05", 40_000).iackPartner).toBeUndefined();
    expect(bereken("V;K05", 40_000).iackPartner).toBeUndefined();
  });

  test("Grafiek telt op tot het beschikbaar inkomen", () => {
    const series: SerieType[] = [];
    const resultaat = new BeschikbaarInkomen(gegevens("V;V,30000;K05")).verzamelGrafiekSeries(series, 50_000, false);
    expect(series.some((s) => s.type === "combi krt partner" && s.getal > 0)).toBe(true);
    expect(series.reduce((som, s) => som + s.getal, 0)).toBeCloseTo(resultaat.nettoInkomen, 0);
  });

  test("Marginale druk als de eerste persoon meer gaat verdienen dan de partner", () => {
    const { iack, iackPartner, marginaleDruk } = new MarginaleDruk(gegevens("V;V,20000;K05", 2027, "md")).bereken(
      19_700,
      true
    );
    expect(iack).toBe(-1530);
    expect(iackPartner).toBeGreaterThan(0);
    // Zonder de partner was dit 109,2%.
    expect(marginaleDruk).toBeCloseTo(109.2 - iackPartner / 10, 1);
  });
});
