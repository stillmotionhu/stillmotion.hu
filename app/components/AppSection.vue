<script setup lang="ts">
defineProps<{
  id?: string;
}>();
</script>

<template>
  <section :id="id" class="app__section">
    <slot />
  </section>
</template>

<style lang="scss">
.app__section {
  display: flex;
  flex-direction: row;
  justify-content: center;
}
</style>
