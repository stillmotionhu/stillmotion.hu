<template>
  <AppContainer>
    <SectionHero />

    <div class="app__sections">
      <div class="app__sections__container">
        <SectionAboutUs />
      </div>
    </div>
  </AppContainer>
</template>

<style lang="scss">
.app__sections {
  position: absolute;
  top: 100svh;
  width: 100%;
  background-color: var(--background);

  &__container {
    display: flex;
    flex-direction: column;
  }
}
</style>
