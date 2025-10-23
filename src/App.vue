<template>
  <Header />
  <RouterView />
  <Footer />
</template>

<script setup>
import { RouterView } from 'vue-router'
import Header from './layout/Header.vue';
import Footer from './layout/Footer.vue';
</script>
