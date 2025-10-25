<template>
  <teleport to="body">
    <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index: 9999;">
      <transition-group name="toast" tag="div">
        <div v-for="toast in toasts" :key="toast.id" class="alert d-flex align-items-center gap-2 shadow-sm"
          :class="`alert-${toast.type}`">
          <div>{{ toast.message }}</div>
        </div>
      </transition-group>
    </div>
  </teleport>
</template>


<script setup>
import { useToastStore } from '@/stores/useToastStore';
import { storeToRefs } from 'pinia';

const toastStore = useToastStore()
const { toasts } = storeToRefs(toastStore)
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
