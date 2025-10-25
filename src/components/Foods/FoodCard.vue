<template>
  <div class="card h-100 shadow">
    <RouterLink :to="getFoodDetailLink()">
      <img :src="getFullImageUrl(foodObj.imageUrl)" class="card-img-top img-fluid object-fit-cover" :alt="foodObj.name">
    </RouterLink>
    <div class="card-body d-flex flex-column justify-content-between">
      <h5 class="card-title flex-grow-1">
        <RouterLink class="text-decoration-none" :to="getFoodDetailLink()">
          {{ foodObj.name }}
        </RouterLink>
      </h5>

      <div class="d-flex justify-content-between align-items-center">
        <p class="fw-bold mb-0">{{ foodObj.price }}</p>
        <button class="btn btn-sm btn-success" @click="addToCart">Add to Cart</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';
import { RouterLink } from 'vue-router';
import { getFullImageUrl } from '@/api/food';

const prop = defineProps({
  foodObj: Object
})

const addToCart = () => {
  console.log(prop.foodObj)
}

const getFoodDetailLink = () => {
  return {
    name: 'food-detail',
    params: {
      foodId: prop.foodObj.id
    }
  }
}
</script>

<style scoped>
a {
  color: black;
  text-decoration: none;
}
</style>
