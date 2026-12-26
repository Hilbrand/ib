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

/**
 * Berekening van kinderopvangtoeslag
 *
 * https://www.rijksoverheid.nl/onderwerpen/kinderopvangtoeslag/bedragen-kinderopvangtoeslag-2027
 * Berekening in stappen: https://download.belastingdienst.nl/toeslagen/docs/berekening_kinderopvangtoeslag_tg0801z41fd.pdf
 */

import data from "../../js/belasting/belasting_data";
import { KinderopvangSoortType, KinderopvangType, LeeftijdType, PersoonType } from "../types";

const { D, B, G } = KinderopvangSoortType;

/**
 * Soorten opvang die bij een leeftijd mogelijk zijn. Een kind van 4 of 5 jaar kan al naar de buitenschoolse opvang.
 */
function soortenOpvang(leeftijd: LeeftijdType): KinderopvangSoortType[] {
  switch (leeftijd) {
    case LeeftijdType.K05:
      return [D, B, G];
    case LeeftijdType.K611:
      return [B, G];
    default:
      return [];
  }
}

/**
 * Geeft de opvang van een persoon, of undefined als er geen opvang is of de opvang niet bij de leeftijd past.
 */
function opvang(persoon: PersoonType): KinderopvangType | undefined {
  const kinderopvang = persoon.kinderopvang;

  return kinderopvang && soortenOpvang(persoon.leeftijd).includes(kinderopvang.soort) ? kinderopvang : undefined;
}

function alleOpvang(personen: PersoonType[]): KinderopvangType[] {
  return personen.map(opvang).filter((o): o is KinderopvangType => o !== undefined);
}

function heeftKinderopvang(personen: PersoonType[]): boolean {
  return alleOpvang(personen).length > 0;
}

function kostenPerMaand(opvang: KinderopvangType): number {
  return (opvang.uren || 0) * (opvang.uurprijs || 0);
}

/**
 * Totale kosten van de kinderopvang per jaar.
 */
function opvangkosten(personen: PersoonType[]): number {
  return Math.round(12 * alleOpvang(personen).reduce((som, o) => som + kostenPerMaand(o), 0));
}

/**
 * Kinderopvangtoeslag per jaar. Voorwaarde is dat de ouder en een eventuele partner werken.
 *
 * @param jaar jaar
 * @param toetsingsInkomen gezamenlijk toetsingsinkomen
 * @param personen personen in het huishouden
 * @param oudersWerken true als de ouder en een eventuele partner werken
 */
function kinderopvangtoeslag(
  jaar: string,
  toetsingsInkomen: number,
  personen: PersoonType[],
  oudersWerken: boolean
): number {
  if (!oudersWerken) {
    return 0;
  }
  const { uurprijs, percentages } = data.KOT[jaar];
  const inkomen = Math.floor(toetsingsInkomen);
  const percentage = percentages.find((p) => inkomen <= p.tm);

  const toeslagPerMaand = alleOpvang(personen)
    .map((o) => {
      const uren = Math.min(o.uren || 0, data.KOT_MAX_UREN);
      return { uren: uren, kosten: uren * Math.min(o.uurprijs || 0, uurprijs[o.soort]) };
    })
    // Het eerste kind is het kind met de meeste uren, bij gelijke uren het kind met de hoogste kosten.
    .sort((a, b) => b.uren - a.uren || b.kosten - a.kosten)
    .reduce((som, o, index) => som + (o.kosten * (index == 0 ? percentage.eerste : percentage.volgend)) / 100, 0);

  // Eerst afronden op centen, zodat rekenfouten met kommagetallen niet een euro schelen.
  return Math.floor(+(12 * toeslagPerMaand).toFixed(2));
}

export default {
  heeftKinderopvang,
  kinderopvangtoeslag,
  kostenPerMaand,
  opvang,
  opvangkosten,
  soortenOpvang,
};
