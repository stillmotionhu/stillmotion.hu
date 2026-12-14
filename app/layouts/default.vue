<template>
  <div class="app__container">
    <AppHeader />

    <main class="app__body">
      <slot />
    </main>

    <AppFooter />
  </div>
</template>

<style lang="scss">
.app {
  &__container {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  &__body {
    width: var(--container-width);
  }
}
</style>
