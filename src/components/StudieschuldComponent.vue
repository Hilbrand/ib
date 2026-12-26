<template>
  <n-card title="Studieschuld" size="small">
    <n-space vertical>
      <n-radio-group :value="studieschuld?.regel ?? 'geen'" @update:value="setRegel">
        <n-radio label="Geen" key="geen" value="geen" size="small" />
        <n-radio label="SF35" key="SF35" value="SF35" size="small" />
        <n-radio label="SF15" key="SF15" value="SF15" size="small" />
      </n-radio-group>
      <template v-if="studieschuld">
        <label for="schuld">Huidige schuld</label>
        <n-input-number
          placeholder="Huidige schuld"
          :input-props="{ id: 'schuld' }"
          :min="0"
          :step="1000"
          size="small"
          :value="studieschuld.schuld"
          @update:value="wijzig({ schuld: $event })"
        >
          <template #prefix>&euro;</template>
        </n-input-number>
        <label for="studierente">Rente per jaar</label>
        <n-input-number
          placeholder="Rente per jaar"
          :input-props="{ id: 'studierente' }"
          :min="0"
          :max="100"
          :step="0.01"
          size="small"
          :value="studieschuld.rente"
          @update:value="wijzig({ rente: $event })"
        >
          <template #suffix>%</template>
        </n-input-number>
        <label for="looptijd">Resterende looptijd</label>
        <n-input-number
          placeholder="Resterende looptijd"
          :input-props="{ id: 'looptijd' }"
          :min="1"
          :max="maxLooptijd"
          :step="1"
          size="small"
          :value="studieschuld.looptijd"
          @update:value="wijzig({ looptijd: $event })"
        >
          <template #suffix>jaar</template>
        </n-input-number>
        <div>Wettelijk maandbedrag: &euro; {{ maandbedrag }}</div>
        <div>Vrijstelling {{ huishouden }}: &euro; {{ vrijstelling }} p/j</div>
      </template>
    </n-space>
  </n-card>
</template>

<script>
import belasting_data from "@/js/belasting/belasting_data";
import studieschuld from "@/ts/belasting/studieschuld";
import { telKinderen, toeslagenPartner } from "@/ts/functies";

const STANDAARD_SCHULD = 20000;

export default {
  props: ["jaar", "personen", "studieschuld"],
  emits: ["update:studieschuld"],
  computed: {
    maxLooptijd() {
      return belasting_data.STUDIESCHULD.REGELS[this.studieschuld.regel].looptijd;
    },
    maandbedrag() {
      return studieschuld.wettelijkMaandbedrag(this.studieschuld).toFixed(2);
    },
    vrijstelling() {
      return Math.round(studieschuld.vrijstelling(this.jaar, this.studieschuld.regel, this.personen));
    },
    huishouden() {
      if (toeslagenPartner(this.personen)) {
        return "met partner";
      }
      return telKinderen(this.personen) > 0 ? "alleenstaande ouder" : "alleenstaande";
    },
  },
  methods: {
    setRegel(regel) {
      this.$emit(
        "update:studieschuld",
        regel === "geen"
          ? undefined
          : {
              regel: regel,
              schuld: this.studieschuld?.schuld ?? STANDAARD_SCHULD,
              // Rente en looptijd horen bij de regel
              rente: belasting_data.STUDIESCHULD.RENTE[this.jaar][regel],
              looptijd: belasting_data.STUDIESCHULD.REGELS[regel].looptijd,
            }
      );
    },
    wijzig(wijziging) {
      this.$emit("update:studieschuld", { ...this.studieschuld, ...wijziging });
    },
  },
};
</script>
