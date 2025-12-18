<script setup>
import { onMounted, ref } from "vue";
import { useStore } from "vuex";
import ItemList from "../items/ItemList.vue";

const store = useStore();
const itemListStatus = ref(false);

const popularItems = ref([]);
const newItems = ref([]);
const allItems = ref([]);


onMounted(async () => {
  try {
    await store.dispatch("item/getItemData");

    allItems.value = store.state.item.items;
    popularItems.value = store.state.item.popularItems;
    newItems.value = store.state.item.newItems;

    // Set display status
    itemListStatus.value = allItems.value.length > 0;
  } catch (error) {
    console.log(error);
  }
});
</script>

<template>
<div class="container py-5 my-5">
  <h2 class="mb-4">Products</h2>

  <!-- When items exist -->
  <div v-if="itemListStatus">
    <ItemList :items="allItems" />
  </div>

  <!-- When NO items found -->
  <div v-else class="d-flex flex-column justify-content-center align-items-center text-center py-5" style="min-height: 60vh;">
    <div class="text-center py-5">
      <div class="rounded-circle mx-auto d-flex align-items-center justify-content-center mb-4" style="width: 120px; height: 120px; background-color:#00968820;">
        <i class="bi bi-lock-fill" style="font-size: 55px; color:#009688;"></i>
      </div>
      <h3 class="fw-bold mb-3">Product not found</h3>
      <p class="text-secondary mb-4" style="max-width: 420px; margin: 0 auto;">
        We cannot find what you looking for, try to use other keywords or reset keyword.
      </p>
      <button @click="resetItems" class="btn px-4 py-2" style="background-color:#009688; color:white; border:none; border-radius:6px;">
        Reset Keyword
      </button>
    </div>
  </div></div>
</template>
