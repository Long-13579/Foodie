<template>
  <LoaderComponent v-if="foodObj.isLoad" />
  <div class="container min-vh-100 mt-3" v-else>
    <div class="row shadow p-3 rounded align-items-center">
      <div class="col-md-5">
        <img :src="getFullImageUrl(foodObj.food.imageUrl)" class="img-fluid rounded" :alt="foodObj.food.name" />
      </div>
      <div class="col-md-7">
        <h2>{{ foodObj.food.name }}</h2>
        <p>{{ foodObj.food.description }}</p>
        <p class="fw-bold fs-4 text-success">{{ formatCurrency(foodObj.food.price) }}</p>

        <div class="mt-3">
          <div class="d-flex align-items-center mb-3">
            <button class="btn btn-outline-secondary" @click="() => { if (quantity > 1) quantity-- }">-</button>
            <input type="text" class="form-control mx-2 text-center" v-model.number="quantity" min="1"
              @change="onQuantityChange" />
            <button class="btn btn-outline-secondary" @click="quantity++">+</button>
          </div>

          <button class="btn btn-success me-2" @click="addToCartButton">Add to Cart</button>
          <button class="btn btn-outline-secondary" @click="goBack">Back</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router';
import { getFoodDetail, getFullImageUrl } from '@/api/food';
import { addToCart } from '@/api/cart';
import { onMounted, reactive, ref } from 'vue';
import { useToastStore } from '@/stores/useToastStore';
import LoaderComponent from '@/components/Loader/LoaderComponent.vue';
import { ToastType } from '@/enums/toastType';
import { formatCurrency } from '@/utils/formatCurrency';

const route = useRoute()
const router = useRouter()
const { showToast } = useToastStore()
const foodId = route.params.foodId

const quantity = ref(1)

const foodObj = reactive({
  food: {},
  isLoad: false,
})

onMounted(() => {
  loadFoodData()
})

const loadFoodData = () => {
  foodObj.isLoad = true
  getFoodDetail(foodId)
    .then((res) => {
      console.log(res)
      foodObj.food = res.data
    })
    .catch((error) => {
      console.log(error)
      showToast('Failed to load food data', ToastType.DANGER)
    })
    .finally(() => {
      foodObj.isLoad = false
    })
}

const onQuantityChange = () => {
  if (quantity.value < 1 || isNaN(quantity.value)) {
    quantity.value = 1
  }
}

const goBack = () => {
  router.back(-1)
}

const addToCartButton = async () => {
  try {
    await addToCart(foodId, quantity.value)
    showToast('Add to cart successfully', ToastType.SUCCESS)
  } catch {
    showToast('Add to cart fail!', ToastType.DANGER)
  }
}
</script>

<style scoped>
input {
  max-width: 60px;
}
</style>
