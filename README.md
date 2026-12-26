# Inzicht in inkomsten belasting.

Dit is de broncode van de webpagina voor inzicht in inkomsten belasting.
Deze webpagina is te vinden op https://hilbrand.github.io/ib

De broncode is beschikbaar onder de AGPL3.0 licentie.

# Technische informatie

[![Bouw broncode](https://github.com/Hilbrand/ib/actions/workflows/deploy.yml/badge.svg)](https://github.com/Hilbrand/ib/actions/workflows/deploy.yml)
[![Uitrol naar GitHub pages](https://github.com/Hilbrand/ib/actions/workflows/pages/pages-build-deployment/badge.svg)](https://github.com/Hilbrand/ib/actions/workflows/pages/pages-build-deployment)

# Belasting gegevens

Overzicht van de verschillende belastingen die zijn gebruikt in de berekeningen.

## Inkomsten belasting

Categorieën van en tot, met per groep een percentage.
Wet Inkomstenbelasting 2001
https://wetten.overheid.nl/BWBR0011353/2024-04-30/0

https://www.belastingdienst.nl/wps/wcm/connect/nl/voorlopige-aanslag/content/voorlopige-aanslag-tarieven-en-heffingskortingen

## Arbeidskorting (AK)

Arbeidsinkomen, grenzen, afbouwpunt, afbouwfactor (afbouwpercentage als factor).

Arbeidskorting is alleen van toepassing bij inkomen.
Dus bij AOW en geen inkomen of uitkering geen arbeidskorting.
Bij AOW en geen inkomen wel weer ouderenkorting.
Grafieken gaan nu uit van inkomen en AOW-leeftijd met inkomen.

https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/tabel-arbeidskorting-2025

## Algemene Heffingskorting (AHK)

Inkomen uit werk en woning, maximaal, afbouwpunt, afbouwfactor (afbouwpercentage als factor).

https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/algemene_heffingskorting/tabel-algemene-heffingskorting-2025

## Inkomsten afhankelijk combinatie korting (IACK)

Maximaal, inkomensgrens, opbouwpercentage.

https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/inkomensafhankelijke_combikorting/inkomensafhankelijke-combinatiekorting-2025

## Kindgebonden budget

https://wetten.overheid.nl/BWBR0022751/2024-01-01

Maximaal vermogen kindgebonden budget:
https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/toeslagen/kindgebonden-budget/voorwaarden/vermogen/vermogen-kindgebonden-budget

## Kinderbijslag

https://www.svb.nl/nl/kinderbijslag/bedragen-betaaldagen/bedragen-kinderbijslag

## Huurtoeslag

https://wetten.overheid.nl/BWBR0008659/2024-01-01

Maximaal vermogen huurtoeslag
https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/toeslagen/huurtoeslag/uw-vermogen-is-niet-te-hoog-voor-de-huurtoeslag/

## Hyptoheekaftrek


## Eigenwoningforfait

Het eigenwoningforfait is een bedrag dat wij in uw belastingaangifte bij uw inkomen tellen.
Maar alleen als u een koopwoning hebt die uw hoofdverblijf is.

https://www.belastingdienst.nl/wps/wcm/connect/nl/koopwoning/content/hoe-werkt-eigenwoningforfait

## Zorgtoeslag

https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/themaoverstijgend/brochures_en_publicaties/informatieblad-zorgtoeslag-2023

Maximaal vermogen zorgtoeslag:
https://www.belastingdienst.nl/wps/wcm/connect/nl/zorgtoeslag/content/maximaal-vermogen-zorgtoeslag

## Studieschuld

Aflossing van een studieschuld van de eerste persoon en van de partner volgens de regels SF35 en SF15.
Het wettelijk maandbedrag is een annuïteit op basis van de schuld, de rente en de resterende looptijd.
Er wordt afgelost naar draagkracht: een percentage van het toetsingsinkomen (inclusief partner) boven de vrijstelling,
met als maximum het wettelijk maandbedrag. De vrijstelling is hoger met een partner of als alleenstaande ouder.
De formules zijn gelijk aan die van de rekenhulp van DUO: https://duo.nl/particulier/rekenhulp-studiefinanciering.jsp
DUO gebruikt het inkomen van 2 jaar geleden; hier is aangenomen dat dit gelijk is aan het getoonde inkomen.
Hebben beide partners een studieschuld, dan wordt de draagkracht over het gezamenlijke inkomen verdeeld naar ieders
aandeel in dat inkomen. Wat iemand niet nodig heeft voor de eigen aflossing gaat naar de partner
(Wet studiefinanciering 2000, artikel 6.14 lid 1). Beide aflossingen gaan van het beschikbaar inkomen af.
De regels SF15-oud en levenlanglerenkrediet worden niet ondersteund.

https://duo.nl/particulier/studieschuld-terugbetalen/berekening-maandbedrag.jsp

https://duo.nl/particulier/studieschuld-terugbetalen/terugbetalingsregels.jsp

https://duo.nl/particulier/rente/rente-voor-terugbetalers.jsp

# Sotfware Ontwikkelomgeving

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur) + [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin).

## Customize configuration

See [Vite Configuration Reference](https://vitejs.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

### Run Prettier

```sh
npx prettier -w src test
```

### Run tests

```sh
npx vitest
```
