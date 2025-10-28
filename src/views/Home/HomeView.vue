<template>
  <div class="container py-5">
    <div class="text-center mb-5">
      <h1 class="display-4">Welcome to Foodie!</h1>
      <p class="lead">Delicious meals delivered right to your door.</p>
      <RouterLink class="btn btn-primary btn-lg" to="/menu">Order Now</RouterLink>
    </div>

    <LoaderComponent v-if="foodMenu.isLoad" />
    <div class="mb-4" v-else v-for="foods in foodMenu.foodList" :key="foods.categoryId">
      <FoodFeature :label="foods.categoryName" :see-all-link="getSeeAllLink(foods.categoryId)"
        :food-list="foods.products" />
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive } from 'vue';
import { getAllFood } from '@/api/food';
import { groupProductsByCategory } from '@/utils/groupProductsByCategory';
import { RouterLink } from 'vue-router';
import { useToastStore } from '@/stores/useToastStore';
import { ToastType } from '@/enums/toastType';
import FoodFeature from '@/components/Foods/FoodFeature.vue';
import LoaderComponent from '@/components/Loader/LoaderComponent.vue';

const { showToast } = useToastStore()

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
      showToast('Failed to load data', ToastType.DANGER)
    })
    .finally(() => {
      foodMenu.isLoad = false
    })
}

const getSeeAllLink = (categoryId) => {
  return {
    name: 'menu',
    query: {
      categoryId,
    }
  }
}
</script>
