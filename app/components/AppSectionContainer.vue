<template>
  <div class="app__section__container">
    <slot />
  </div>
</template>

<style lang="scss">
.app__section__container {
  width: var(--container-width);
  padding: 64px 0;

  @include bp("md") {
    padding: 32px 0;
  }
}
</style>
