<template>
  <div class="bg-white px-2" style="border-radius: 5px;">


  <div class="container py-4 mt-5 ">
    <p class="mb-3 text-secondary">My Order</p>

    <div v-if="isLoading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <EmptyState
      v-else-if="transactions.length === 0"
      icon="bx bx-shopping-bag"
      iconSize="3rem"
      iconColor="#17a2b8"
      title="No orders yet"
      description="When you buy in items, your order about it will appear here."
      buttonText="Shop now"
      buttonLink="/product"
    />

    <div v-else>
      <div v-for="transaction in transactions" :key="transaction.firebaseId" class="card mb-4 shadow-sm">
        <div class="card-body p-4 ">
          <!-- Header with Status -->
          <div class="d-flex justify-content-between align-items-start mb-4">
            <div class="d-flex align-items-center gap-3">
              <div class="bg-primary bg-opacity-10 rounded-circle p-2">
                <i class="bx  bx-shopping-bag text-teal" style="font-size: 1.5rem;"></i>
              </div>
              <div>
                <h6 class="mb-1 fw-bold">Shopping</h6>
                <p class="text-muted small mb-0">{{ formatDate(transaction.timestamp) }}</p>
              </div>
            </div>
            <div class="text-end">
              <span class="badge bg-success px-3 py-2">Done</span>
              <p class="text-muted small mb-0 mt-2">{{ generateOrderId(transaction.timestamp) }}</p>
            </div>
          </div>

          <!-- First Product -->
          <div v-if="transaction.items && transaction.items.length > 0" class="d-flex gap-3 mb-3">
            <img 
              :src="transaction.items[0].image" 
              :alt="transaction.items[0].name"
              class="rounded"
              style="width: 80px; height: 80px; object-fit: cover;"
            >
            <div class="flex-grow-1">
              <h6 class="mb-2">{{ transaction.items[0].name }}</h6>
              <p class="text-muted small mb-1">{{ transaction.items[0].quantity }} product x Rp{{ formatPrice(transaction.items[0].price) }}</p>
              <p class="text-muted small mb-0">{{ getProductSize(transaction.items[0]) }}</p>
            </div>
            <div class="text-end">
              <p class="text-muted small mb-0">Total price</p>
              <h5 class="fw-bold mb-0">Rp{{ formatPrice(transaction.total) }}</h5>
            </div>
          </div>

          <!-- Additional Products Indicator -->
          <div v-if="transaction.items && transaction.items.length > 1" class="mb-3">
            <button 
              class="btn btn-link text-decoration-none p-0 text-muted small"
              @click="toggleItems(transaction.firebaseId)"
            >
              <i class="bi bi-plus-circle me-1"></i>
                + {{ transaction.items.length - 1 }} more products
            </button>
            
            <!-- Additional Products -->
            <div v-if="showAllItems[transaction.firebaseId]" class="mt-3">
              <div 
                v-for="(item, index) in transaction.items.slice(1)" 
                :key="index"
                class="d-flex gap-3 mb-3 pb-3 border-bottom"
              >
                <img 
                  :src="item.image" 
                  :alt="item.name"
                  class="rounded"
                  style="width: 60px; height: 60px; object-fit: cover;"
                >
                <div class="flex-grow-1">
                  <h6 class="mb-1 small">{{ item.name }}</h6>
                  <p class="text-muted small mb-1">{{ item.quantity }} product x Rp{{ formatPrice(item.price) }}</p>
                  <p class="text-muted small mb-0">{{ getProductSize(item) }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Buy Again Button -->
          <div class="text-end mt-4">
            <button 
              class="btn btn-primary px-4 fw-semibold"
              @click="buyAgain(transaction)"
              style="background-color: #17a2b8; border: none;"
            >
              Buy Again
            </button>
          </div>
        </div>
      </div>
    </div></div>
  </div>
</template>

<script>
import { mapState } from 'vuex';
import EmptyState from '../ui/EmptyState.vue';

export default {
  name: 'TransactionHistoryPage',
  components: {
    EmptyState,
  },
  data() {
    return {
      isLoading: false,
      showAllItems: {},
    }
  },
  computed: {
    ...mapState('cart', ['transactions']),
  },
  async mounted() {
    this.isLoading = true
    await this.$store.dispatch('cart/loadTransactions')
    this.isLoading = false
  },
  methods: {
    formatPrice(price) {
      return new Intl.NumberFormat('id-ID').format(price);
    },
    formatDate(timestamp) {
      const date = new Date(timestamp);
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric'
      });
    },
    generateOrderId(timestamp) {
      const date = new Date(timestamp);
      const year = date.getFullYear();
      const month = this.toRoman(date.getMonth() + 1);
      const day = this.toRoman(date.getDate());
      const random = Math.floor(Math.random() * 1000000000);
      return `ORD-${year}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}/${month}/VI/${random}`;
    },
    toRoman(num) {
      const romanNumerals = [
        { value: 10, numeral: 'X' },
        { value: 9, numeral: 'IX' },
        { value: 5, numeral: 'V' },
        { value: 4, numeral: 'IV' },
        { value: 1, numeral: 'I' }
      ];
      
      let result = '';
      for (const { value, numeral } of romanNumerals) {
        while (num >= value) {
          result += numeral;
          num -= value;
        }
      }
      return result;
    },
    getProductSize(item) {
      // Default size display
      return item.size || 'S / M';
    },
    toggleItems(transactionId) {
      this.showAllItems = {
        ...this.showAllItems,
        [transactionId]: !this.showAllItems[transactionId]
      };
    },
    async buyAgain(transaction) {
      // Add all items from this transaction back to cart
      for (const item of transaction.items) {
        await this.$store.dispatch('cart/addToCart', {
          id: item.id,
          title: item.name,
          price: item.price,
          imageLink: item.image,
          quantity: item.quantity,
        });
      }
      
      // Navigate to cart
      this.$router.push('/cart');
    }
  },
};
</script>

<style scoped>
.bi {
  display: inline-block;
}

.card {
  transition: box-shadow 0.3s ease;
  border: none;
  border-radius: 8px;
}

.card:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1) !important;
}

.card-body {
  background: #ffffff;
}
.text-teal {
  color: #066A70 !important;
}
</style>
