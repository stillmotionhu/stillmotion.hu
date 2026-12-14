<script setup lang="ts">
import { ROUTES } from "~/constants/routes";

const shouldFillBackground: Ref<boolean> = ref(false);

const handleScroll = (event: Event): void => {
  shouldFillBackground.value = window.scrollY >= window.innerHeight;
};

onMounted(() => window.addEventListener("scroll", handleScroll));
onUnmounted(() => window.removeEventListener("scroll", handleScroll));
</script>

<script setup lang="ts"></script>

<template>
  <nav class="navbar" :data-should-fill-background="shouldFillBackground">
    <div class="navbar__container">
      <div class="navbar__brand">
        <NuxtLink to="/" class="navbar__brand__link">stillmotion</NuxtLink>
      </div>

      <ul class="navbar__list">
        <li
          v-for="(route, index) in ROUTES"
          :key="index"
          class="navbar__list__item"
        >
          <NuxtLink :to="route.href" class="navbar__list__item__link">
            {{ route.label }}
          </NuxtLink>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style lang="scss">
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  height: 64px;
  width: 100%;
  background-color: transparent;
  z-index: 998;

  &[data-should-fill-background="true"] {
    background-color: var(--background);
  }

  &__container {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    width: var(--container-width);
  }

  &__brand {
    font-size: 1.25rem;
    font-weight: 600;

    &__link {
      color: inherit;
      text-decoration: none;
    }
  }

  &__list {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 16px;
    margin: 0;
    padding: 0;
    list-style: none;

    &__item {
      font-size: 1rem;
      font-weight: 500;
      text-transform: uppercase;

      &__link {
        color: inherit;
        text-decoration: none;
      }
    }
  }
}
</style>
