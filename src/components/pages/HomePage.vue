<script setup>
import PopularItems from "../items/PopularItems.vue";
import NewItems from "../items/NewItems.vue";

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
           <router-link to="/product" class="btn teal w-100 fw-semibold text-light text-decoration-none"> Shop Now </router-link>
        </div>
      </div>
    </div>
    <!-- Popular Items Section -->
        <popular-items></popular-items>


    <!-- New Product Section -->
        <new-items></new-items>
  </div>
</template>

<style scoped>
  .teal{
    background-color: #066A70 !important;
    color: white !important;
  }
</style>
