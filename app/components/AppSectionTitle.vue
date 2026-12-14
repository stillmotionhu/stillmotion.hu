<template>
  <h1 class="app__section__title">
    <slot />
  </h1>
</template>

<style lang="scss">
.app__section__title {
  font-family: var(--serif-font), serif;
  font-size: 3.5rem;
  font-weight: 600;
  margin: 0;
}
</style>
