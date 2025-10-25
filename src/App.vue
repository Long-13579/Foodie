<template>
  <Header />
  <RouterView />
  <Footer />
  <ToastComponent />
</template>

<script setup>
import { RouterView } from 'vue-router'
import Header from './layout/Header.vue';
import Footer from './layout/Footer.vue';
import ToastComponent from './components/Toast/ToastComponent.vue';
</script>
