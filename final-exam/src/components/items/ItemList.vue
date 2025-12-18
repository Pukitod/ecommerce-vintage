<script setup>
defineProps({
    items: Array
})
</script>
<template>
    <div class="item-grid g-5">
        <div 
            v-for="item in items" 
            :key="item.id"
            class="recipe-card position-relative"
        >
            <router-link :to="`/item/${item.id}`" class="text-decoration-none">
                <div class="card  text-decoration-none">

        <div class="row g-4">
            <div class="card h-100 border-0 shadow-sm product-card">
              <img :src="item.image" :alt="item.name" class="card-img-top " style="height: 192px; object-fit: cover;" />
              <div class="card-body p-3">
                <p class="mb-1 fw-semibold text-dark">₦{{ item.price }}</p>
                <p class="mb-1 small text-secondary text-truncate">{{ item.name }}</p>
                <p class="mb-2 small text-secondary-emphasis">{{ item.category }}</p>
                <div class="d-flex gap-3 small text-secondary">
                  <span>❤️ {{ item.likes }}</span>
                  <span>💬 {{ item.comments }}</span>
                </div>
              </div>
            </div>
          </div>

                </div>

                <button
                    class="btn position-absolute top-0 end-0 m-3 p-2 rounded-circle bg-light like-btn"
                    aria-label="Like recipe"
                >
                    <i class="fas fa-heart"></i>
                </button>
            </router-link>
        </div>
    </div>
</template>


<style scoped>

.cursor-pointer {
  cursor: pointer;
}

.min-vh-100 {
  min-height: 100vh;
}

.w-100 {
  width: 80%;
}

.h-100 {
  height: 100%;
}

/* Added product card hover effects and improved styling */
.product-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1) !important;
}

.card-body {
  flex-grow: 1;
}
.item-grid {
    display: flex;
    flex-wrap: nowrap;       /* force items in one horizontal row */
    gap: 12px;               /* spacing between cards */
    overflow-x: auto;        /* allow horizontal scroll */
    padding: 12px 0;
    width: 100%;
    scrollbar-width: none;   /* hide scrollbar (Firefox) */
}
</style>
