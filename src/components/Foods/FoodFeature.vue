<template>
  <div class="d-flex justify-content-between align-items-center">
    <h3 class="mb-0">{{ label }}</h3>
    <RouterLink :to="seeAllLink" class="btn btn-link">See All</RouterLink>
  </div>
  <div class="row">
    <div class="col-2 p-2" v-for="food in getFeatureList()" :key="food.id">
      <FoodCard :food-obj="food" />
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';
import FoodCard from './FoodCard.vue';

const prop = defineProps({
  foodList: Array,
  label: String,
  seeAllLink: Object
})

const getFeatureList = () => prop.foodList.slice(0, 6)


</script>

<style scoped>
a {
  color: black;
  text-decoration: none;
}
</style>
