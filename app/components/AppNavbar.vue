<script setup lang="ts">
import { ROUTES } from "~/constants/routes";

const navbar: Ref<NavbarState> = useNavbar();
const loader: Ref<LoaderState> = useLoader();

const toggleMenu = (): void => {
  navbar.value.isOpen = !navbar.value.isOpen;
};
</script>

<script setup lang="ts"></script>

<template>
  <nav
    class="navbar"
    :data-is-open="navbar.isOpen"
    :data-should-fill-background="navbar.shouldFillBackground"
    :data-waiting-for-animation="!loader.hasAnimationEnded"
  >
    <div class="navbar__container">
      <div class="navbar__brand">
        <NuxtLink to="/" class="navbar__brand__link">stillmotion</NuxtLink>
      </div>

      <button class="navbar__menu__button" @click="toggleMenu">
        <div class="navbar__menu__button__container">
          <span
            v-for="(_, index) in Array.from({ length: 3 })"
            :key="index"
            class="navbar__menu__button__line"
          ></span>
        </div>
      </button>

      <ul class="navbar__list">
        <li
          v-for="(routeItem, index) in ROUTES"
          :key="routeItem.href"
          class="navbar__list__item"
          :style="`--i: ${index}`"
        >
          <NuxtLink :to="routeItem.href" class="navbar__list__item__link">
            {{ routeItem.label }}
          </NuxtLink>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style lang="scss">
@keyframes navbar-reveal {
  from {
    transform: translateY(-64px);
  }
}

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
  visibility: hidden;

  &[data-should-fill-background="true"] {
    background-color: var(--background);
  }

  &[data-waiting-for-animation="false"] {
    visibility: visible;
    animation-name: navbar-reveal;
    animation-duration: 0.85s;
    animation-timing-function: cubic-bezier(0.59, 0.66, 0.12, 1);
    animation-fill-mode: backwards;
    animation-delay: 0.2s;
  }

  &__container {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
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

  &__menu__button {
    position: relative;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    width: 25px;
    height: 64px;
    border: 0;
    padding: 0;
    background-color: transparent;
    color: var(--foreground);
    cursor: pointer;

    &__container {
      position: relative;
      width: 25px;
      height: 16px;
    }

    &__line {
      position: absolute;
      left: 0;
      display: block;
      width: 25px;
      height: 2px;
      background-color: currentColor;
      transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
      transition-delay: 0.15s;

      .navbar[data-is-open="true"] & {
        transition-delay: 0.1s;
      }

      &:nth-child(1) {
        top: 0;

        .navbar[data-is-open="true"] & {
          transform: translateY(7px) rotate(135deg);
        }
      }

      &:nth-child(2) {
        top: 7px;

        .navbar[data-is-open="true"] & {
          transform: scaleX(0);
        }
      }

      &:nth-child(3) {
        top: 14px;

        .navbar[data-is-open="true"] & {
          transform: translateY(-7px) rotate(-135deg);
        }
      }
    }
  }

  &__list {
    position: fixed;
    top: 64px;
    left: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: flex-start;
    gap: 16px;
    width: 100svw;
    height: 100dvh;
    margin: 0;
    padding: 0 calc((100svw - var(--container-width)) / 2);
    list-style: none;
    z-index: -1;
    visibility: hidden;
    transition: visibility 1s;

    .navbar[data-is-open="true"] & {
      visibility: visible;
    }

    &::before {
      content: "";
      position: fixed;
      top: 0;
      left: 0;
      bottom: 0;
      right: 0;
      background-color: var(--background);
      z-index: -1;
      transition: transform 0.65s cubic-bezier(0.86, 0.13, 0.47, 0.95);
      transition-delay: 0;

      .navbar[data-is-open="false"] & {
        transform: translateY(-100%);
        transition-duration: 0.75s;
        transition-delay: 0.15s;
      }
    }

    &__item {
      font-size: 4rem;
      font-weight: 300;
      text-transform: uppercase;
      opacity: 0;
      transform: translateY(-16px) scale(1.15);
      transition:
        opacity 0.35s ease-in-out,
        transform 0.6s cubic-bezier(0.4, 0.01, 0.165, 0.99);
      transition-delay: calc(0.4s - var(--i) * 0.07s);

      @include bp("lg") {
        font-size: 2.5rem;
      }

      @include bp("sm") {
        font-size: 1.5rem;
        font-weight: 400;
      }

      .navbar[data-is-open="true"] & {
        opacity: 1;
        transform: translateY(0) scale(1);
        transition-delay: calc(0.2s + var(--i) * 0.07s);
      }

      &__link {
        color: inherit;
        text-decoration: none;
      }
    }
  }
}
</style>
