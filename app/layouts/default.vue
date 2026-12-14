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
.app__container {
  display: flex;
  flex-direction: column;
}
</style>
