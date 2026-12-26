<template>
  <n-card title="Studieschuld" size="small">
    <b v-if="partner">Eerste persoon</b>
    <StudieschuldInvoer
      id="eigen"
      :jaar="jaar"
      :personen="personen"
      :studieschuld="studieschuld"
      @update:studieschuld="$emit('update:studieschuld', $event)"
    />
    <template v-if="partner">
      <n-divider />
      <b>Partner</b>
      <StudieschuldInvoer
        id="partner"
        :jaar="jaar"
        :personen="personen"
        :studieschuld="studieschuldPartner"
        @update:studieschuld="$emit('update:studieschuldPartner', $event)"
      />
    </template>
  </n-card>
</template>

<script>
import StudieschuldInvoer from "./StudieschuldInvoer.vue";
import { toeslagenPartner } from "@/ts/functies";

export default {
  components: {
    StudieschuldInvoer,
  },
  props: ["jaar", "personen", "studieschuld", "studieschuldPartner"],
  emits: ["update:studieschuld", "update:studieschuldPartner"],
  computed: {
    partner() {
      return toeslagenPartner(this.personen);
    },
  },
};
</script>
