<template>
  <div class="container py-5">
    <div class="text-center mb-5">
      <h1 class="display-4">Welcome to Foodie!</h1>
      <p class="lead">Delicious meals delivered right to your door.</p>
      <a class="btn btn-primary btn-lg" href="/menu">Order Now</a>
    </div>

    <LoaderComponent v-if="foodMenu.isLoad" />
    <div class="mb-4" v-else v-for="foods in foodMenu.foodList" :key="foods.categoryId">
      <FoodFeature :label="foods.categoryName" :food-list="foods.products" />
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive } from 'vue';
import { getAllFood } from '@/api/food';
import { groupProductsByCategory } from '@/utils/groupProductsByCategory';
import FoodFeature from '@/components/Foods/FoodFeature.vue';
import LoaderComponent from '@/components/Loader/LoaderComponent.vue';

const foodMenu = reactive({
  foodList: [],
  isLoad: false
})

onMounted(() => loadFood())

const loadFood = () => {
  foodMenu.isLoad = true
  getAllFood()
    .then((res) => {
      foodMenu.foodList = groupProductsByCategory(res.data)
    })
    .catch((error) => {
      console.log(error)
    })
    .finally(() => {
      foodMenu.isLoad = false
    })
}
</script>
