<template>
  <div class="container mt-4 mb-4 min-vh-100">
    <div class="row">
      <h3>Menu</h3>
      <hr />
    </div>
    <div class="row">
      <div class="col-md-3">
        <ul class="list-group">
          <li :class="[getCategoryItemClass(cate.id), 'no-pointer']" v-for="cate in categoryObj.categories"
            :key="cate.id" @click="selectCategory(cate.id)">
            {{ cate.name }}
          </li>
        </ul>
      </div>
      <div class="col-md-9">
        <div class="row">
          <div class="col-md-3 mb-4" v-for="food in foodObj.foods" :key="food.id">
            <FoodCard :food-obj="food" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { getCategories } from '@/api/category';
import { getFoodByCategory } from '@/api/food';
import { onMounted, reactive } from 'vue';
import { useRoute } from 'vue-router';
import { useToastStore } from '@/stores/useToastStore';
import FoodCard from '@/components/Foods/FoodCard.vue';
import { ToastType } from '@/enums/toastType';

const route = useRoute()

const { showToast } = useToastStore()

const categoryObj = reactive({
  categories: [],
  selectedCategory: Int8Array
})

const foodObj = reactive({
  foods: [],
  isLoad: false
})

//Api
onMounted(async () => {
  await loadCategories()

  const queryCategoryId = route.query.categoryId
  if (queryCategoryId && queryCategoryId !== '0') {
    categoryObj.selectedCategory = queryCategoryId
  }

  await loadFoods()
})

const loadCategories = async () => {
  try {
    const res = await getCategories()
    categoryObj.categories = res.data
    categoryObj.selectedCategory = categoryObj.categories[0].id
  } catch (error) {
    console.log(error)
    showToast('Failed to load data', ToastType.DANGER)
  }
}

const loadFoods = async () => {
  try {
    const res = await getFoodByCategory(categoryObj.selectedCategory)
    foodObj.foods = res.data
  } catch (error) {
    console.log(error)
    showToast('Failed to load data', ToastType.DANGER)
  }
}


//Category list item
const getCategoryItemClass = (categoryId) => {
  return {
    'list-group-item': true,
    'active': categoryId == categoryObj.selectedCategory
  }
}

const selectCategory = async (categoryId) => {
  categoryObj.selectedCategory = categoryId
  await loadFoods()
}

</script>

<style scoped>
.no-pointer {
  cursor: default;
}
</style>
