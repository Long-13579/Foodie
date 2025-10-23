<template>
  <div class="d-flex align-items-center justify-content-center vh-100 bg-warning bg-gradient text-white">
    <div class="text-center">
      <i class="bi bi-emoji-frown display-3 mb-3"></i>
      <h1 class="display-1 fw-bold">404</h1>
      <h4 class="mb-3">Oops! Page not found</h4>
      <p class="mb-4">Looks like this dish isn’t on our menu 🍔</p>
      <RouterLink :to="{ name: 'home' }" class="btn btn-light text-warning fw-semibold px-4 py-2 rounded-pill">
        <i class="bi bi-house-door-fill me-2"></i> Back to Home
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
// no script needed for static page
</script>

<style scoped>
h1 {
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.3);
}
</style>
