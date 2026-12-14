<script setup lang="ts">
const route = useRoute();
const navbar: Ref<NavbarState> = useNavbar();

watch(route, () => (navbar.value.isOpen = false), {
  deep: true,
  immediate: true,
});
</script>

<template>
  <AppLoader />

  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
