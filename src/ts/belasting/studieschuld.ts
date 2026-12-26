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
 * Berekening van de aflossing van een studieschuld bij DUO naar draagkracht.
 *
 * https://duo.nl/particulier/studieschuld-terugbetalen/berekening-maandbedrag.jsp
 * https://duo.nl/particulier/studieschuld-terugbetalen/terugbetalingsregels.jsp
 * De formules zijn gelijk aan die van de rekenhulp van DUO:
 * https://duo.nl/particulier/rekenhulp-studiefinanciering.jsp#/terugbetalen
 *
 * DUO gebruikt het inkomen van 2 jaar geleden (peiljaar). Hier wordt aangenomen dat het inkomen in het peiljaar
 * gelijk is aan het getoonde inkomen. De vrijstelling is wel die van het jaar van terugbetalen.
 */

import data from "../../js/belasting/belasting_data";
import { negatiefIsNul, telKinderen, toeslagenPartner } from "../functies";
import { PersoonType, StudieschuldType } from "../types";

/**
 * Het deel van het inkomen dat niet meetelt. Dit is hoger met een partner of als alleenstaande ouder.
 */
function vrijstelling(jaar: string, regel: string, personen: PersoonType[]): number {
  const regelData = data.STUDIESCHULD.REGELS[regel];
  const hogeVrijstelling = toeslagenPartner(personen) || telKinderen(personen) > 0;

  return (
    data.STUDIESCHULD.MINIMUMLOON[jaar] * (hogeVrijstelling ? regelData.vrijstellingHoog : regelData.vrijstellingLaag)
  );
}

/**
 * Het bedrag per maand om de schuld met rente binnen de resterende looptijd af te lossen, zonder rekening te houden
 * met het inkomen. Dit is een annuïteit met samengestelde rente: de maandrente is (1 + jaarrente)^(1/12) - 1.
 */
function wettelijkMaandbedrag(studieschuld: StudieschuldType): number {
  const regelData = data.STUDIESCHULD.REGELS[studieschuld.regel];
  const schuld = studieschuld.schuld || 0;
  const maanden = Math.max(1, Math.round(12 * (studieschuld.looptijd || regelData.looptijd)));
  const maandrente = Math.pow(1 + (studieschuld.rente || 0) / 100, 1 / 12) - 1;

  if (schuld <= 0) {
    return 0;
  }
  const annuiteit =
    maandrente === 0 ? schuld / maanden : (schuld * maandrente) / (1 - Math.pow(1 + maandrente, -maanden));

  return Math.max(regelData.minimumTermijn, annuiteit);
}

/**
 * Berekent de aflossing per jaar: het wettelijk maandbedrag, of de draagkracht als die lager is.
 *
 * @param inkomen toetsingsinkomen inclusief dat van de partner
 * @returns bedrag per jaar, of undefined als er geen studieschuld is
 */
function aflossing(
  jaar: string,
  inkomen: number,
  personen: PersoonType[],
  studieschuld?: StudieschuldType
): number | undefined {
  if (!studieschuld) {
    return undefined;
  }
  const regelData = data.STUDIESCHULD.REGELS[studieschuld.regel];
  const inkomenBovenVrijstelling = negatiefIsNul(inkomen - vrijstelling(jaar, studieschuld.regel, personen));
  const draagkracht = (inkomenBovenVrijstelling * regelData.draagkracht) / 12;

  if (draagkracht < regelData.minimumDraagkracht) {
    return 0;
  }
  // Door het minimum maandbedrag kan een kleine schuld binnen het jaar zijn afgelost.
  const schuldMetRente = (studieschuld.schuld || 0) * (1 + (studieschuld.rente || 0) / 100);

  return Math.round(Math.min(schuldMetRente, 12 * Math.min(wettelijkMaandbedrag(studieschuld), draagkracht)));
}

export default {
  aflossing,
  vrijstelling,
  wettelijkMaandbedrag,
};
