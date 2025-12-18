<script setup>
import { onMounted, ref, computed } from "vue";
import { useStore } from "vuex";
import ItemList from "../items/ItemList.vue";

const store = useStore();
const itemListStatus = ref(false);

const categories = [
  'Jackets', 'Shirts', 'Bags', 'Shoes', 
  'Sweaters', 'Accessories', 'Watches', 'Pants', 'Dresses'
];

const filteredItems = computed(() => store.getters['item/filteredItems']);
const selectedCategory = computed(() => store.state.item.selectedCategory);
const searchQuery = computed(() => store.state.item.searchQuery);

const selectCategory = (category) => {
  if (selectedCategory.value === category) {
    store.commit('item/setSelectedCategory', '');
  } else {
    store.commit('item/setSelectedCategory', category);
  }
};

const resetFilters = () => {
  store.commit('item/clearFilters');
};

onMounted(async () => {
  try {
    await store.dispatch("item/getItemData");
    itemListStatus.value = store.state.item.items.length > 0;
  } catch (error) {
    console.log(error);
  }
});
</script>

<template>
  <div class="container py-5 my-5">
    <h2 class="mb-4">Products</h2>

    <div class="mb-4">
      <h5 class="mb-3">Shop by category</h5>
      <div class="d-flex flex-wrap gap-2">
        <button
          v-for="category in categories"
          :key="category"
          @click="selectCategory(category)"
          class="btn btn-sm"
          :class="selectedCategory === category ? 'btn-primary' : 'btn-outline-secondary'"
          style="border-radius: 20px; padding: 6px 16px;"
        >
          {{ category }}
        </button>
      </div>
    </div>

    <div v-if="searchQuery || selectedCategory" class="mb-3">
      <div class="d-flex align-items-center gap-2 flex-wrap">
        <span class="text-secondary">Active filters:</span>
        <span v-if="searchQuery" class="badge bg-secondary">Search: {{ searchQuery }}</span>
        <span v-if="selectedCategory" class="badge bg-secondary">Category: {{ selectedCategory }}</span>
        <button @click="resetFilters" class="btn btn-sm btn-link text-danger p-0">Clear all</button>
      </div>
    </div>

    <div v-if="filteredItems.length > 0">
      <ItemList :items="filteredItems" />
    </div>

    <div v-else class="d-flex flex-column justify-content-center align-items-center text-center py-5" style="min-height: 60vh;">
      <div class="text-center py-5">
        <div class="rounded-circle mx-auto d-flex align-items-center justify-content-center mb-4" style="width: 120px; height: 120px; background-color:#00968820;">
          <i class="bi bi-search" style="font-size: 55px; color:#009688;"></i>
        </div>
        <h3 class="fw-bold mb-3">No products found</h3>
        <p class="text-secondary mb-4" style="max-width: 420px; margin: 0 auto;">
          We cannot find what you're looking for. Try using different keywords or reset the filters.
        </p>
        <button @click="resetFilters" class="btn px-4 py-2" style="background-color:#009688; color:white; border:none; border-radius:6px;">
          Reset Filters
        </button>
      </div>
    </div>
  </div>
</template>
