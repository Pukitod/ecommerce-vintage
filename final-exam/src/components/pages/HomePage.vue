<script setup>
import { ref } from "vue";
import PopularItems from "../items/PopularItems.vue";
import NewItems from "../items/NewItems.vue";
const brands = ref([
  "Vans",
  "Isthuo",
  "Mango",
  "Firetop",
  "Converse",
  "Sandko",
  "Nike",
  "Adidas",
  "Dior",
  "Puma",
  "Zara",
  "Bershka",
  "American Eagle",
]);
</script>

<style scoped>
.cursor-pointer {
  cursor: pointer;
}

.min-vh-100 {
  min-height: 100vh;
}

.w-100 {
  width: 100%;
}

.h-100 {
  height: 100%;
}
</style>

<template>
  <div class="min-vh-100 bg-white">
    <!-- Hero Section -->
    <div class="position-relative" style="height: 650px">
      <img
        src="../../assets/8ff47eb53e06c197d165ac2490578d2691bbaf2a.jpg"
        alt="Closet"
        class="w-100 h-100"
        style="object-fit: cover"
      />

      <!-- Centered box -->
      <div
        class="position-absolute top-50"
        style="transform: translate(40%, -40%)"
      >
        <div class="bg-white p-4 rounded text-center" style="max-width: 280px">
          <h2 class="h5 fw-semibold mb-3">Ready to declutter your closet?</h2>
          <button class="btn btn-info w-100 fw-semibold">Shop Now</button>
        </div>
      </div>
    </div>
    <!-- Popular Items Section -->
        <popular-items></popular-items>

    <!-- Shop by Brand Section -->
    <section class="py-5 px-4">
      <div class="container-lg">
        <h3 class="h3 fw-bold mb-4">Shop by brand</h3>
        <div class="d-flex flex-wrap gap-2">
          <button
            v-for="brand in brands"
            :key="brand"
            class="btn btn-outline-secondary btn-sm"
          >
            {{ brand }}
          </button>
        </div>
      </div>
    </section>
    <!-- New Product Section -->
        <new-items></new-items>
  </div>
</template>

<style scoped>

</style>
