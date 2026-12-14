<script setup lang="ts">
const navbar: Ref<NavbarState> = useNavbar();

const sectionsRef: Readonly<ShallowRef<HTMLDivElement | null>> =
  useTemplateRef("sections");
const latestSectionsTopOffset: Ref<number | undefined> = ref<number>();
const ticking: Ref<boolean> = ref<boolean>(false);

const handleScroll = (): void => {
  if (ticking.value || !sectionsRef.value) {
    return;
  }

  latestSectionsTopOffset.value = sectionsRef.value.getBoundingClientRect().top;

  requestAnimationFrame(() => scrollUpdate());
  ticking.value = true;
};

const scrollUpdate = (): void => {
  ticking.value = false;

  if (!(sectionsRef.value && latestSectionsTopOffset.value)) {
    return;
  }

  navbar.value.shouldFillBackground = latestSectionsTopOffset.value <= -10;
};

onBeforeMount(() => {
  navbar.value.shouldFillBackground = false;

  window.addEventListener("scroll", handleScroll);
});

onBeforeUnmount(() => {
  navbar.value.shouldFillBackground = true;

  window.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <AppContainer>
    <SectionHero />

    <div ref="sections" class="app__sections">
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
