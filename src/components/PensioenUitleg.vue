<template>
  <n-popover trigger="click" placement="bottom" style="max-width: 320px">
    <template #trigger>
      <n-button circle size="tiny" class="infoKnop" aria-label="Uitleg over pensioen franchise">i</n-button>
    </template>
    <b>Wat is de pensioen franchise?</b>
    <p>
      De franchise is het deel van het salaris waarover geen pensioen wordt opgebouwd en geen pensioenpremie wordt
      betaald. Over dat deel is geen pensioen nodig, omdat er later ook AOW wordt ontvangen.
    </p>
    <p>
      Voorbeeld: bij een salaris van &euro; 40.000, een franchise van &euro; 17.000 en een premie van 6% is de premie 6%
      van &euro; 23.000. Dat is &euro; 1.380 per jaar.
    </p>
    <p>
      De franchise staat op de loonstrook, in het pensioenreglement of op de website van het pensioenfonds. Heeft de
      regeling geen franchise? Vul dan 0 in. De premie wordt dan over het hele salaris berekend.
    </p>
    <p>Vul bij het premiepercentage alleen het deel in dat de werknemer zelf betaalt, zonder het werkgeversdeel.</p>
  </n-popover>
</template>

<style scoped>
.infoKnop {
  margin-left: 5px;
}
</style>
