<template>
  <n-card v-if="kinderen.length > 0" title="Kinderopvang" size="small">
    <n-space vertical>
      <div v-for="kind in kinderen" :key="kind.index">
        <b>Persoon {{ kind.index + 1 }}: {{ kind.label }}</b>
        <n-select
          :value="kind.opvang?.soort || GEEN"
          :options="kind.opties"
          :consistent-menu-width="false"
          size="small"
          @update:value="wijzigSoort(kind, $event)"
        />
        <template v-if="kind.opvang">
          <label :for="'opvang_uren' + kind.index">Uren per maand</label>
          <n-input-number
            :input-props="{ id: 'opvang_uren' + kind.index }"
            min="0"
            step="1"
            size="small"
            v-model:value="kind.opvang.uren"
          />
          <label :for="'opvang_uurprijs' + kind.index">Uurprijs</label>
          <n-input-number
            :input-props="{ id: 'opvang_uurprijs' + kind.index }"
            min="0"
            step="0.1"
            size="small"
            v-model:value="kind.opvang.uurprijs"
          >
            <template #prefix>&euro;</template>
          </n-input-number>
          <div>Kosten per maand: &euro; {{ kosten(kind.opvang) }}</div>
          <div v-if="kind.opvang.uurprijs > maxUurprijs(kind.opvang.soort)">
            Toeslag tot maximaal &euro; {{ bedrag(maxUurprijs(kind.opvang.soort)) }} per uur in {{ jaar }}.
          </div>
          <div v-if="kind.opvang.uren > maxUren">Toeslag voor maximaal {{ maxUren }} uur per maand.</div>
        </template>
      </div>
      <div v-if="partnerZonderInkomen">
        <b>Geen recht op toeslag:</b> beide ouders moeten werken. Vul bij Huishouden ook een inkomen in voor de partner.
      </div>
    </n-space>
  </n-card>
</template>

<script>
import belasting_data from "@/js/belasting/belasting_data";
import kot from "@/ts/belasting/kinderopvangtoeslag";
import { heeftInkomen, isVolwassene } from "@/ts/functies";

const GEEN = "geen";
const SOORTEN = {
  D: { label: "Dagopvang", uren: 100 },
  B: { label: "Buitenschoolse opvang", uren: 50 },
  G: { label: "Gastouderopvang", uren: 100 },
};

export default {
  props: ["jaar", "personen"],
  setup() {
    return {
      GEEN,
      maxUren: belasting_data.KOT_MAX_UREN,
    };
  },
  computed: {
    kinderen() {
      return this.personen
        .map((persoon, index) => ({
          index: index,
          persoon: persoon,
          label: belasting_data.LEEFTIJDEN[persoon.leeftijd],
          opvang: kot.opvang(persoon),
          opties: [
            { value: GEEN, label: "Geen opvang" },
            ...kot.soortenOpvang(persoon.leeftijd).map((soort) => ({ value: soort, label: SOORTEN[soort].label })),
          ],
        }))
        .filter((kind) => kind.opties.length > 1);
    },
    partnerZonderInkomen() {
      const partner = this.personen.slice(1).find(isVolwassene);

      return kot.heeftKinderopvang(this.personen) && partner !== undefined && !heeftInkomen(partner);
    },
  },
  methods: {
    maxUurprijs(soort) {
      return belasting_data.KOT[this.jaar].uurprijs[soort];
    },
    bedrag(getal) {
      return getal.toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    },
    kosten(opvang) {
      return this.bedrag(kot.kostenPerMaand(opvang));
    },
    wijzigSoort(kind, soort) {
      kind.persoon.kinderopvang =
        soort === GEEN
          ? undefined
          : {
              soort: soort,
              uren: kind.opvang?.uren || SOORTEN[soort].uren,
              uurprijs: this.maxUurprijs(soort),
            };
    },
  },
};
</script>
