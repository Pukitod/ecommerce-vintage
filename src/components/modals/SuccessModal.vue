<script setup>
import { defineProps, defineEmits } from 'vue'

defineProps({
  isOpen: { type: Boolean, default: false },
  icon: { type: String, default: 'shopping-cart' }, // 'shopping-cart', 'paper-plane', 'payment'
  title: { type: String, default: 'Success' },
  description: { type: String, default: '' },
  primaryButtonText: { type: String, default: 'Confirm' },
  secondaryButtonText: { type: String, default: null },
})

const emit = defineEmits(['primary', 'secondary', 'close'])
    
const getIcon = (iconType) => {
  switch (iconType) {
    case 'shopping-cart':
      return 'bx  bx-cart'
    case 'paper-plane':
      return 'bxs-plane'
    case 'payment':
      return 'bxs-credit-card-alt'
    default:
      return 'bxs-check-circle'
  }
}
</script>

<template>
  <div v-if="isOpen" class="success-modal-backdrop">
    <div class="success-modal shadow">
      <!-- Icon section -->
      <div class="icon-container">
        <i :class="['bx', getIcon(icon)]"></i>
      </div>

      <!-- Title -->
      <h5 class="modal-title">{{ title }}</h5>

      <!-- Description -->
      <p v-if="description" class="modal-description">{{ description }}</p>

      <!-- Buttons -->
      <div class="button-group">
        <button
          v-if="secondaryButtonText"
          class="btn btn-outline-teal"
          @click="emit('secondary')"
        >
          {{ secondaryButtonText }}
        </button>
        <button class="btn btn-teal" @click="emit('primary')">
          {{ primaryButtonText }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.success-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2300;
}

.success-modal {
  background: #ffffff;
  border-radius: 12px;
  padding: 2.5rem 2rem;
  width: 92%;
  max-width: 400px;
  text-align: center;
}

.icon-container {
  margin-bottom: 1.5rem;
}

.icon-container i {
  font-size: 4rem;
  color: #ffc107;
}

.modal-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #212529;
  margin-bottom: 1rem;
  margin-top: 0;
}

.modal-description {
  font-size: 0.95rem;
  color: #6c757d;
  line-height: 1.6;
  margin-bottom: 2rem;
}

.button-group {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.btn {
  padding: 0.875rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-teal {
  background-color: #066A70;
  color: white;
}

.btn-teal:hover {
  background-color: #138496;
}

.btn-outline-teal {
  background-color: transparent;
  border: 1.5px solid #17a2b8;
  color: #17a2b8;
}

.btn-outline-teal:hover {
  background-color: #f0f9fb;
  border-color: #138496;
  color: #138496;
}
</style>
