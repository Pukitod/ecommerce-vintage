
<script setup>
defineProps({
  label: {
    type: String,
    default: "Button",
  },
  type: {
    type: String,
    default: "button", // "button" | "submit" | "reset"
  },
  variant: {
    type: String,
    default: "primary", // "primary" | "secondary" | "outline"
  },
  loading: {
    type: Boolean,
    default: false,
  },
  full: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});
</script>
<template>
    <button
        :type="type"
        class="base-button bg-primary text-light border-0  py-2 rounded-pill"
        :class="[
        `base-button--${variant}`,
        { 'is-loading': loading, 'is-full': full }
        ]"
        :disabled="disabled || loading"
        @click="$emit('clickButton')"
        style="width: 100%;"
    >
        <!-- 🔄 Optional loading spinner -->
        <span v-if="loading" class="spinner"></span>
        <span v-else>
        <slot>{{ label }}</slot>
        </span>
    </button>
</template>