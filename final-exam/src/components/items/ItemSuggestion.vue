<script setup>
import { ref, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import { useStore } from "vuex";

const route = useRoute();
const store = useStore();
const relatedProducts = ref([]);

// Load product data
async function loadProduct(id) {
  // Fetch all items from Vuex store
  await store.dispatch("item/getItemData");
  const allItems = store.state.item.items || [];

  // Just show all items except the current one
  relatedProducts.value = allItems.filter(item => item.id !== id);
}

// Run on first load
onMounted(() => {
  loadProduct(route.params.id);
});

// Run again when clicking router-link to another product
watch(
  () => route.params.id,
  (newId) => {
    loadProduct(newId);
  }
);
</script>

<template>
    <div class="container">
  <!-- Related Products Section -->
  <section class="related-products py-4 ">
    <h3 class="h5 fw-bold mb-4">Other Products</h3>

    <div class="row g-4">
      <div
        v-for="item in relatedProducts"
        :key="item.id"
        class="col-lg-3 col-md-4 col-6"
      >
        <router-link :to="`/item/${item.id}`" class="text-decoration-none">
          <div class="card h-100 shadow-sm product-card">
            <img
              :src="item.image"
              :alt="item.name"
              class="card-img-top rounded-top product-image"
            />
            <div class="card-body p-3">
              <p class="mb-1 fw-semibold text-dark">Rp{{ item.price }}</p>
              <p class="mb-1 small text-secondary text-truncate">{{ item.name }}</p>
              <p class="mb-2 small text-secondary-emphasis">{{ item.category }}</p>
              <div class="d-flex gap-3 small text-secondary">
                <span>♡ {{ item.likes }}</span>
                <span>💬 {{ item.comments }}</span>
              </div>
            </div>
          </div>
        </router-link>
      </div>
    </div>
  </section></div>
</template>

<style scoped>
.product-card {
  cursor: pointer;
  border: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.product-image {
  height: 180px;
  object-fit: cover;
}
</style>
