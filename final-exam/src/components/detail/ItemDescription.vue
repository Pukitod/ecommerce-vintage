<script setup>
import { ref, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import { useStore } from "vuex";

const route = useRoute();
const store = useStore();

const selectedProduct = ref({});
// Load product data
async function loadProduct(id) {
  try {
    // Load all items
    await store.dispatch("item/getItemData");

    // Load selected product
    await store.dispatch("item/getItemDetail", id);
    selectedProduct.value = store.state.item.itemDetail || {};

    // Related products: same categoryType or same brand, limit 4
  } catch (error) {
    console.error(error);
  }
}

// Watch route params to reload product when URL changes
watch(
  () => route.params.id,
  (newId) => {
    if (newId) loadProduct(newId);
  },
  { immediate: true }
);
</script>

<template>
  <div class="container-lg pt-4">
    <!-- Back button -->
    <button class="btn btn-link btn-sm text-secondary ps-0">
      ← Back
    </button>
  </div>

  <div class="container-lg py-4">
    <!-- Product Detail Grid -->
    <div class="row g-5 mb-5">
      <!-- Product Image -->
      <div class="col-lg-6" v-if="selectedProduct.image">
        <img
          :src="selectedProduct.image"
          :alt="selectedProduct.name"
          class="product-image"
        />
      </div>

      <!-- Product Info -->
      <div class="col-lg-6">
        <!-- Price and Wishlist -->
        <div class="d-flex justify-content-between align-items-start mb-3">
          <div>
            <p class="price mb-1">Rp{{ selectedProduct.price || 0 }}</p>
            <p class="product-name mb-0">{{ selectedProduct.name || "-" }}</p>
          </div>
          <button class="btn btn-light wishlist-btn" aria-label="Wishlist">
            ♡
          </button>
        </div>

        <!-- Quick Info -->
        <div class="d-flex gap-3 mb-4 small text-secondary">
          <span>{{ selectedProduct.size || "-" }} / M</span>
          <span>{{ selectedProduct.condition || "-" }}</span>
          <span>{{ selectedProduct.location || "-" }}</span>
        </div>

        <!-- Item Description -->
        <div class="item-description mb-4">
          <h6 class="fw-bold mb-2">Item Description</h6>
          <p class="description-text" v-if="selectedProduct.description">
            {{ selectedProduct.description }}
          </p>
          <p class="description-text text-secondary" v-else>
            No description available for this item.
          </p>
        </div>

        <!-- Details Grid -->
        <div class="details-grid mb-4">
          <div class="row g-3 small">
            <div class="col-6">
              <p class="detail-label">Category</p>
              <p class="detail-value">{{ selectedProduct.categoryType || "-" }}</p>
            </div>
            <div class="col-6">
              <p class="detail-label">Size</p>
              <p class="detail-value">{{ selectedProduct.size || "-" }}/M</p>
            </div>
            <div class="col-6">
              <p class="detail-label">Condition</p>
              <p class="detail-value">{{ selectedProduct.condition || "-" }}</p>
            </div>
            <div class="col-6">
              <p class="detail-label">Color</p>
              <p class="detail-value">{{ selectedProduct.color || "-" }}</p>
            </div>
            <div class="col-6">
              <p class="detail-label">Uploaded</p>
              <p class="detail-value">{{ selectedProduct.uploaded || "-" }}</p>
            </div>
            <div class="col-6">
              <p class="detail-label">Shipping</p>
              <p class="detail-value">Rp{{ selectedProduct.shipping || 0 }}</p>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="d-grid gap-2 mb-4">
          <button class="btn btn-info fw-semibold py-3">Buy Now</button>
          <button class="btn btn-outline-info fw-semibold py-3">
            Add to Cart
          </button>
        </div>

        <!-- Seller Info -->
        <div class="seller-info border-top pt-3 d-flex align-items-center gap-3">
          <img
            src="../../assets/8ff47eb53e06c197d165ac2490578d2691bbaf2a.jpg"
            alt="Seller"
            class="seller-avatar"
          />
          <div>
            <p class="mb-0 fw-semibold text-dark">{{ selectedProduct.seller || "-" }}</p>
            <p class="mb-0 small text-warning">
              ★★★★★ ({{ selectedProduct.reviews || 0 }})
            </p>
          </div>
        </div>
      </div>
    </div>


  </div>
</template>

<style scoped>
.product-image {
  width: 100%;
  height: 500px;
  object-fit: cover;
  border-radius: 0.5rem;
}

.price {
  font-size: 1.5rem;
  font-weight: bold;
}

.product-name {
  font-size: 1rem;
  color: #6c757d;
}

.wishlist-btn {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e0e0e0;
  border-radius: 50%;
}

.item-description .description-text {
  font-size: 0.875rem;
  line-height: 1.5;
  color: #6c757d;
}

.details-grid .detail-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: #6c757d;
}

.details-grid .detail-value {
  font-size: 0.875rem;
  color: #212529;
}

.seller-avatar {
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 50%;
}

.related-product-card {
  min-width: 150px;
  flex-shrink: 0;
}

.related-product-image {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 0.5rem;
}

.related-products h5 {
  font-size: 1.125rem;
}
</style>
