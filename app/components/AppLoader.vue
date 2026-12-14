<script setup lang="ts">
const loader: Ref<LoaderState> = useLoader();

const handleAnimationEnd = (event: AnimationEvent): void => {
  if (event.animationName !== "loader-slide-up") {
    return;
  }

  loader.value.hasAnimationEnded = true;
};
</script>

<template>
  <div
    class="app__loader"
    :data-should-slide-up="loader.shouldSlideUp"
    @animationend="handleAnimationEnd"
  >
    <div class="app__loader__container">
      <div class="app__loader__brand">
        <span
          v-for="(letter, index) in Array.from('stillmotion')"
          :key="letter"
          :style="'--i: ' + index"
          class="app__loader__brand__letter"
        >
          {{ letter }}
        </span>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
@keyframes loader-slide-up {
  to {
    transform: translateY(-100%);
  }
}

@keyframes loader-container-slide-up {
  to {
    transform: translateY(calc(50dvh - 3rem));
  }
}

@keyframes loader-brand-letter-pop {
  0%,
  55%,
  100% {
    transform: translateY(0);
    text-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
  }

  20% {
    transform: translateY(-12px) rotate(-4deg);
    text-shadow: 0 12px 10px rgba(0, 0, 0, 0.3);
  }
}

.app__loader {
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100svw;
  height: 100svh;
  background-color: var(--foreground);
  z-index: 999;

  &[data-should-slide-up="true"] {
    animation-name: loader-slide-up;
    animation-duration: 0.75s;
    animation-timing-function: cubic-bezier(0.86, 0.13, 0.47, 0.95);
    animation-delay: 0.35s;
    animation-fill-mode: forwards;
  }

  &__container {
    .app__loader[data-should-slide-up="true"] & {
      animation-name: loader-container-slide-up;
      animation-duration: 0.75s;
      animation-timing-function: cubic-bezier(0.86, 0.13, 0.47, 0.95);
      animation-delay: 0.35s;
      animation-fill-mode: forwards;
    }
  }

  &__brand {
    font-size: 3rem;
    font-weight: 600;
    color: var(--background);

    &__letter {
      display: inline-block;
      animation-name: loader-brand-letter-pop;
      animation-duration: 2s;
      animation-timing-function: cubic-bezier(0.3, 1.6, 0.4, 1);
      animation-iteration-count: infinite;
      animation-delay: calc(var(--i) * 0.04s);
    }
  }
}
</style>
