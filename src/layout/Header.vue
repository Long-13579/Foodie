<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary">
    <div class="container-fluid">
      <RouterLink class="navbar-brand" to="/">Foodie</RouterLink>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <RouterLink class="nav-link" aria-current="page" :to="{ name: 'home' }">Home</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" :to="{ name: 'menu' }">Menu</RouterLink>
          </li>
          <li class="nav-item" v-if="isLoggedIn">
            <RouterLink class="nav-link" :to="{ name: 'order' }">Order</RouterLink>
          </li>
          <li class="nav-item" v-if="isLoggedIn">
            <RouterLink class="nav-link" :to="{ name: 'cart' }">Cart</RouterLink>
          </li>
        </ul>
        <div class="d-flex align-items-center gap-3">
          <!-- Not logged in -->
          <template v-if="!isLoggedIn">
            <RouterLink class="nav-link" :to="{ name: 'login' }">Login</RouterLink>
            <span class="text-secondary">/</span>
            <RouterLink class="nav-link" :to="{ name: 'register' }">Register</RouterLink>
          </template>

          <!-- Logged in -->
          <template v-else>
            <RouterLink class="nav-link" :to="{ name: 'info' }">
              <span class="fw-semibold text-primary">Hello, {{ userName }}</span>
            </RouterLink>
            <button class="btn btn-outline-danger btn-sm" @click="logout">Logout</button>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { RouterLink } from 'vue-router';
import { useAuthStore } from '@/stores/useAuthStore';
import { storeToRefs } from 'pinia';

const authStore = useAuthStore()
const { isLoggedIn, userName } = storeToRefs(authStore)
const { logout } = authStore
</script>
