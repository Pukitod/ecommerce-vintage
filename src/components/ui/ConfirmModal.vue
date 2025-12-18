<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  isOpen: { type: Boolean, default: false },
  title: { type: String, default: 'Confirm' },
  message: { type: String, default: '' },
  confirmText: { type: String, default: 'Confirm' },
  cancelText: { type: String, default: 'Cancel' },
  danger: { type: Boolean, default: false },
})

const emit = defineEmits(['confirm', 'cancel', 'close'])

const onConfirm = () => {
  emit('confirm')
  emit('close')
}

const onCancel = () => {
  emit('cancel')
  emit('close')
}
</script>

<template>
  <div v-if="isOpen" class="confirm-modal-backdrop">
    <div class="confirm-modal shadow-sm">
      <h5 class="mb-2">{{ title }}</h5>
      <p class="mb-3 text-muted small">{{ message }}</p>

      <div class="d-flex justify-content-end gap-2">
        <button class="btn btn-secondary" @click="onCancel">{{ cancelText }}</button>
        <button :class="['btn', danger ? 'btn-danger' : 'btn-primary']" @click="onConfirm">{{ confirmText }}</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.confirm-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2200;
}
.confirm-modal {
  background: #fff;
  padding: 1rem 1.25rem;
  border-radius: 8px;
  width: 92%;
  max-width: 440px;
}
</style>
