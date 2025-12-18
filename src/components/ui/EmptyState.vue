<template>
  <div class="empty-state-container">
    <div class="empty-state-content">
      <div class="empty-state-icon" :style="{ marginBottom: '1.5rem' }">
        <i :class="icon" :style="{ fontSize: iconSize, color: iconColor, display: 'inline-block' }"></i>
      </div>
      <h5 class="empty-state-title fw-bold mb-2">{{ title }}</h5>
      <p class="empty-state-description text-secondary mb-4">{{ description }}</p>
      <router-link v-if="buttonLink" :to="buttonLink" class="btn teal">
        {{ buttonText }}
      </router-link>
      <button v-else-if="buttonText" @click="$emit('action')" class="btn teal">
        {{ buttonText }}
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EmptyState',
  props: {
    icon: {
      type: String,
      default: 'bx bx-shopping-bag',
    },
    iconSize: {
      type: String,
      default: '4rem',
    },
    iconColor: {
      type: String,
      default: '#17a2b8',
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    buttonText: {
      type: String,
      default: 'Shop now',
    },
    buttonLink: {
      type: String,
      default: '/product',
    },
  },
  emits: ['action'],
};
</script>

<style scoped>
@import url('https://cdn.boxicons.com/3.0.5/fonts/basic/boxicons.min.css');

.empty-state-container {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 2rem;
  background: #f8f9fa;
  border-radius: 8px;
  min-height: 300px;
}

.empty-state-content {
  text-align: center;
  max-width: 400px;
}

.empty-state-icon {
  margin-bottom: 1.5rem;
  display: flex;
  justify-content: center;
  align-items: center;
  height: auto;
}

.empty-state-title {
  font-size: 1.25rem;
  color: #212529;
}

.empty-state-description {
  font-size: 0.95rem;
  line-height: 1.6;
}

.btn {
  min-width: 150px;
  font-weight: 500;
}
.teal{
  background-color: #066A70 !important;
  color: white !important;
}

</style>
