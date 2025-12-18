<script setup>
import { onMounted, ref } from "vue";
import { useStore } from "vuex";
import ItemList from "../items/ItemList.vue";

const store = useStore();
const itemListStatus = ref(false);

const popularItems = ref([]);

onMounted(async () => {
  try {
    await store.dispatch("item/getItemData");

    // Set display status
    itemListStatus.value = true;

    // Popular items from store
    popularItems.value = store.state.item.popularItems;

  } catch (error) {
    console.log(error);
  }
});

</script>

<template>
    <section class="py-5 px-4">
      <div class="container-lg">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h3 class="h3 fw-bold m-0">Popular Items</h3>
          <a href="#" class="text-info text-decoration-none fw-semibold small"
            >See all</a
          >
        </div>

        <ItemList :items="popularItems" v-if="itemListStatus"></ItemList>
      </div>
    </section>

</template>