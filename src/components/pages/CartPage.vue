<template>
  <div class="container-lg py-5 mt-5">
    <h5 class="fw-bold mb-4">Cart</h5>

    <div class="row g-4">
      <!-- Cart Items Section -->
      <div class="col-lg-8">
        <!-- Empty State -->
        <EmptyState
          v-if="!cartItems || cartItems.length === 0"
          icon="bx bx-shopping-bag"
          iconSize="4rem"
          iconColor="#17a2b8"
          title="Your cart still empty"
          description="Find your favorite items and add to cart before check out."
          buttonText="Find Products"
          buttonLink="/product"
        />

        <!-- Cart Items List -->
        <div v-else>
          <!-- Shipping Location -->
          <div class="mb-4 p-3 border rounded-2 bg-light d-flex align-items-center gap-2">
            <i class="bx bx-map text-success"></i>
            <span class="text-secondary small">Shipping to Kota Denpasar</span>
          </div>

          <!-- Cart Items -->
          <div v-for="item in cartItems" :key="item.id" class="mb-3">
            <div class="d-flex gap-3 p-3 border rounded-2">
              <img 
                :src="item.imageLink" 
                :alt="item.title"
                class="rounded"
                style="width: 100px; height: 100px; object-fit: cover;"
              />
              
              <div class="flex-grow-1">
                <h6 class="fw-semibold mb-1">{{ item.title }}</h6>
                <p class="text-secondary small mb-2">S / M</p>
                <p class="fw-bold mb-3">Rp{{ formatPrice(item.price) }}</p>

                <!-- Quantity Controls -->
                <div class="d-flex align-items-center gap-2">
                  <button 
                    @click="decreaseQuantity(item.id)"
                    class="btn btn-sm btn-outline-secondary"
                    style="width: 28px; height: 28px; padding: 0; display: flex; align-items: center; justify-content: center;"
                  >
                    −
                  </button>
                  <span class="px-2 small">{{ item.quantity }}</span>
                  <button 
                    @click="increaseQuantity(item.id)"
                    class="btn btn-sm btn-outline-secondary"
                    style="width: 28px; height: 28px; padding: 0; display: flex; align-items: center; justify-content: center;"
                  >
                    +
                  </button>
                </div>
              </div>

              <!-- Remove Button -->
              <div>
                <button 
                  @click="removeItem(item.id)"
                  class="btn btn-sm btn-link text-danger text-decoration-none small"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Summary Section -->
      <div class="col-lg-4">
        <div class="card border-0 shadow-sm p-4 position-sticky" style="top: 20px;">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <h6 class="fw-bold mb-0">Order Summary</h6>
            <span class="fw-bold">Rp{{ formatPrice(cartTotal || 0) }}</span>
          </div>
          
          <div class="mb-4 small text-secondary">
            {{ cartItems && cartItems.length > 0 ? cartItems.length : 0 }} items
          </div>

          <p class="small text-secondary mb-4">Not include shipping fee</p>

          <button 
            @click="goToCheckout"
            :disabled="!cartItems || cartItems.length === 0"
            class="btn w-100 py-3 fw-semibold"
            style="background-color: #17a2b8; color: white; border: none;"
            :style="{ opacity: !cartItems || cartItems.length === 0 ? 0.5 : 1, cursor: !cartItems || cartItems.length === 0 ? 'not-allowed' : 'pointer' }"
          >
            Checkout
          </button>
        </div>
      </div>
    </div>

    <!-- Other Products Section -->
    <div v-if="otherProducts.length > 0" class="mt-5 pt-4 border-top">
      <h6 class="fw-bold mb-4">Other Product</h6>
      <div class="row g-4">
        <div v-for="product in otherProducts" :key="product.id" class="col-6 col-md-4 col-lg-3">
          <router-link :to="`/item/${product.id}`" class="text-decoration-none text-dark">
            <div class="card border-0 shadow-sm h-100">
              <div class="position-relative overflow-hidden" style="height: 200px;">
                <img 
                  :src="product.image"
                  :alt="product.name"
                  class="card-img-top"
                  style="height: 100%; object-fit: cover;"
                />
              </div>
              <div class="card-body p-3">
                <p class="fw-semibold mb-1 small">Rp{{ formatPrice(product.price) }}</p>
                <p class="text-secondary text-truncate mb-2 small">{{ product.name }}</p>
                <div class="d-flex gap-2 small text-secondary">
                  <span>❤️ {{ product.likes || 0 }}</span>
                  <span>💬 {{ product.comments || 0 }}</span>
                </div>
              </div>
            </div>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex';
import EmptyState from '../ui/EmptyState.vue';

export default {
  name: 'CartPage',
  components: {
    EmptyState,
  },
  computed: {
    ...mapState('cart', ['cartItems']),
    ...mapGetters('cart', ['cartTotal']),
    otherProducts() {
      return this.$store.state.item.items.slice(0, 8);
    },
  },
  methods: {
    increaseQuantity(itemId) {
      const item = this.cartItems.find(i => i.id === itemId);
      if (item) {
        this.$store.commit('cart/updateQuantity', {
          itemId,
          quantity: item.quantity + 1,
        });
      }
    },
    decreaseQuantity(itemId) {
      const item = this.cartItems.find(i => i.id === itemId);
      if (item && item.quantity > 1) {
        this.$store.commit('cart/updateQuantity', {
          itemId,
          quantity: item.quantity - 1,
        });
      }
    },
    removeItem(itemId) {
      this.$store.commit('cart/removeFromCart', itemId);
    },
    formatPrice(price) {
      return new Intl.NumberFormat('id-ID').format(price);
    },
    goToCheckout() {
      this.$router.push('/checkout');
    },
  },
};
</script>

<style scoped>
.card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1) !important;
}
</style>
