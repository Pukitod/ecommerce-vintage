<template>
  <div class="container-lg py-5 mt-5">

    <div class="row g-4">
      <!-- Order Details Section (Left) -->
      <div class="col-lg-8">
        <!-- Order Items -->
        <div class="card border-0 shadow-sm p-4 mb-4">
          <h6 class="text-secondary mb-4">Order</h6>

          <div v-for="item in cartItems" :key="item.id" class="d-flex gap-3 mb-4 pb-3 border-bottom">
            <img 
              :src="item.imageLink" 
              :alt="item.title"
              class="rounded"
              style="width: 80px; height: 80px; object-fit: cover;"
            />
            <div class="flex-grow-1">
              <h6 class="fw-semibold mb-1">{{ item.title }}</h6>
              <p class="text-secondary small mb-2">S / M</p>
              <p class="text-secondary small">x{{ item.quantity }}</p>
            </div>
            <div class="text-end">
              <p class="mb-0 fw-semibold">Rp{{ formatPrice(item.price) }}</p>
            </div>
          </div>

          <!-- Summary -->
          <div class="mt-3">
            <div class="mb-3 d-flex justify-content-between small">
              <span>Order</span>
              <span>Rp{{ formatPrice(cartTotal) }}</span>
            </div>
            <div class="mb-3 d-flex justify-content-between small">
              <span>Protection fee</span>
              <span>Rp{{ formatPrice(productionFee) }}</span>
            </div>
            <div class="mb-3 d-flex justify-content-between small border-bottom pb-3">
              <span>Shipping</span>
              <span>Rp{{ formatPrice(shippingFee) }}</span>
            </div>
          </div>
        </div>

        <!-- Address Section -->
        <div class="card border-0 shadow-sm p-4 mb-4">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h6 class="fw-bold mb-0">Address</h6>
            <button 
              @click="toggleEditMode('address')"
              class="btn btn-sm btn-link text-decoration-none"
              style="color: #17a2b8;"
            >
              {{ editMode.address ? 'Cancel' : 'Edit' }}
            </button>
          </div>

          <!-- View Mode -->
          <div v-if="!editMode.address" class="d-flex align-items-start gap-3 p-3 border rounded-2 bg-light">
            <i class="bx bx-map text-success" style="font-size: 1.2rem;"></i>
            <div>
              <p class="mb-1 fw-semibold small">{{ address.company }}</p>
              <p class="mb-0 text-secondary small">{{ address.street }}, {{ address.city }}, {{ address.province }} {{ address.zip }}</p>
            </div>
          </div>

          <!-- Edit Mode -->
          <div v-else class="p-3 border rounded-2 bg-light">
            <div class="mb-3">
              <label class="small fw-semibold mb-1 d-block">Company Name</label>
              <input 
                v-model="address.company"
                type="text"
                class="form-control form-control-sm"
                placeholder="Enter company name"
              />
            </div>
            <div class="mb-3">
              <label class="small fw-semibold mb-1 d-block">Street</label>
              <input 
                v-model="address.street"
                type="text"
                class="form-control form-control-sm"
                placeholder="Enter street address"
              />
            </div>
            <div class="row g-2 mb-3">
              <div class="col-6">
                <label class="small fw-semibold mb-1 d-block">City</label>
                <input 
                  v-model="address.city"
                  type="text"
                  class="form-control form-control-sm"
                  placeholder="Enter city"
                />
              </div>
              <div class="col-6">
                <label class="small fw-semibold mb-1 d-block">Province</label>
                <input 
                  v-model="address.province"
                  type="text"
                  class="form-control form-control-sm"
                  placeholder="Enter province"
                />
              </div>
            </div>
            <div class="mb-3">
              <label class="small fw-semibold mb-1 d-block">Zip Code</label>
              <input 
                v-model="address.zip"
                type="text"
                class="form-control form-control-sm"
                placeholder="Enter zip code"
              />
            </div>
            <div class="d-flex gap-2">
              <button 
                @click="saveAddress"
                class="btn btn-sm fw-semibold"
                style="background-color: #17a2b8; color: white; border: none; flex: 1;"
              >
                Save
              </button>
              <button 
                @click="toggleEditMode('address')"
                class="btn btn-sm btn-outline-secondary"
                style="flex: 1;"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>

        <!-- Delivery Details Section -->
        <div class="card border-0 shadow-sm p-4 mb-4">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h6 class="fw-bold mb-0">Delivery details</h6>
            <button 
              @click="toggleEditMode('delivery')"
              class="btn btn-sm btn-link text-decoration-none"
              style="color: #17a2b8;"
              v-if="editMode.delivery"
            >
              Cancel
            </button>
          </div>

          <!-- View Mode - Shipping Options -->
          <div v-if="!editMode.delivery" class="d-flex flex-column gap-3">
            <div 
              v-for="option in shippingOptions" 
              :key="option.id"
              @click="selectShippingMethod(option)"
              class="p-3 border rounded-2 cursor-pointer"
              :style="{ 
                backgroundColor: selectedShippingId === option.id ? '#e8f4f8' : '#f8f9fa',
                borderColor: selectedShippingId === option.id ? '#17a2b8' : '#dee2e6',
                borderWidth: selectedShippingId === option.id ? '2px' : '1px'
              }"
              style="cursor: pointer; transition: all 0.2s;"
            >
              <div class="d-flex align-items-center gap-3">
                <div style="width: 20px; height: 20px; border: 2px solid #17a2b8; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                  <div v-if="selectedShippingId === option.id" style="width: 10px; height: 10px; background-color: #17a2b8; border-radius: 50%;"></div>
                </div>
                <div class="flex-grow-1">
                  <p class="mb-1 fw-semibold small">{{ option.name }}</p>
                  <p class="mb-1 text-secondary small">{{ option.description }}</p>
                  <div class="d-flex justify-content-between align-items-center mt-2">
                    <span class="fw-bold small" style="color: #17a2b8;">Rp{{ formatPrice(option.price) }}</span>
                    <span class="text-secondary small">{{ option.days }} working days</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Edit Mode -->
          <div v-else class="p-3 border rounded-2 bg-light">
            <div class="mb-3">
              <label class="small fw-semibold mb-2 d-block">Select Shipping Method</label>
              <div class="d-flex flex-column gap-2">
                <div 
                  v-for="option in shippingOptions"
                  :key="option.id"
                  class="form-check"
                >
                  <input 
                    :id="`shipping-${option.id}`"
                    v-model="selectedShippingId"
                    :value="option.id"
                    type="radio"
                    class="form-check-input"
                  />
                  <label :for="`shipping-${option.id}`" class="form-check-label small cursor-pointer">
                    <span class="fw-semibold">{{ option.name }}</span> - Rp{{ formatPrice(option.price) }} ({{ option.days }} days)
                  </label>
                </div>
              </div>
            </div>
            <div class="d-flex gap-2">
              <button 
                @click="saveDelivery"
                class="btn btn-sm fw-semibold"
                style="background-color: #17a2b8; color: white; border: none; flex: 1;"
              >
                Save
              </button>
              <button 
                @click="toggleEditMode('delivery')"
                class="btn btn-sm btn-outline-secondary"
                style="flex: 1;"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>

        <!-- Payment Method Section -->
        <div class="card border-0 shadow-sm p-4">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h6 class="fw-bold mb-0">Payment Method</h6>
            <button 
              @click="toggleEditMode('payment')"
              class="btn btn-sm btn-link text-decoration-none"
              style="color: #17a2b8;"
            >
              {{ editMode.payment ? 'Cancel' : 'Edit' }}
            </button>
          </div>

          <!-- View Mode -->
          <div v-if="!editMode.payment" class="d-flex align-items-start gap-3 p-3 border rounded-2 bg-light">
            <i class="bx bx-credit-card text-success" style="font-size: 1.2rem;"></i>
            <div>
              <p class="mb-1 fw-semibold small">VISA</p>
              <p class="mb-1 text-secondary small">{{ paymentMethod.cardNumber }}</p>
              <p class="mb-0 text-secondary small">{{ paymentMethod.cardHolder }}</p>
            </div>
          </div>

          <!-- Edit Mode -->
          <div v-else class="p-3 border rounded-2 bg-light">
            <div class="mb-3">
              <label class="small fw-semibold mb-1 d-block">Card Type</label>
              <select 
                v-model="paymentMethod.cardType"
                class="form-control form-control-sm"
              >
                <option value="VISA">VISA</option>
                <option value="MASTERCARD">MASTERCARD</option>
                <option value="AMEX">AMEX</option>
              </select>
            </div>
            <div class="mb-3">
              <label class="small fw-semibold mb-1 d-block">Card Number</label>
              <input 
                v-model="paymentMethod.cardNumber"
                type="text"
                class="form-control form-control-sm"
                placeholder="Enter card number"
                maxlength="16"
              />
            </div>
            <div class="mb-3">
              <label class="small fw-semibold mb-1 d-block">Cardholder Name</label>
              <input 
                v-model="paymentMethod.cardHolder"
                type="text"
                class="form-control form-control-sm"
                placeholder="Enter cardholder name"
              />
            </div>
            <div class="row g-2 mb-3">
              <div class="col-6">
                <label class="small fw-semibold mb-1 d-block">Expiry Date</label>
                <input 
                  v-model="paymentMethod.expiryDate"
                  type="text"
                  class="form-control form-control-sm"
                  placeholder="MM/YY"
                />
              </div>
              <div class="col-6">
                <label class="small fw-semibold mb-1 d-block">CVV</label>
                <input 
                  v-model="paymentMethod.cvv"
                  type="text"
                  class="form-control form-control-sm"
                  placeholder="XXX"
                  maxlength="3"
                />
              </div>
            </div>
            <div class="d-flex gap-2">
              <button 
                @click="savePayment"
                class="btn btn-sm fw-semibold"
                style="background-color: #17a2b8; color: white; border: none; flex: 1;"
              >
                Save
              </button>
              <button 
                @click="toggleEditMode('payment')"
                class="btn btn-sm btn-outline-secondary"
                style="flex: 1;"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Summary Section (Right) -->
      <div class="col-lg-4">
        <div class="card border-0 shadow-sm p-4 position-sticky" style="top: 20px;">
          <h6 class="fw-bold mb-4">Order summary</h6>

          <div class="mb-3 d-flex justify-content-between small">
            <span>Order</span>
            <span>Rp{{ formatPrice(cartTotal) }}</span>
          </div>
          <div class="mb-3 d-flex justify-content-between small">
            <span>Protection fee</span>
            <span>Rp{{ formatPrice(productionFee) }}</span>
          </div>
          <div class="mb-4 d-flex justify-content-between small border-bottom pb-3">
            <span>Shipping</span>
            <span>Rp{{ formatPrice(shippingFee) }}</span>
          </div>

          <div class="mb-4 d-flex justify-content-between fw-bold">
            <span>Total to pay</span>
            <span>Rp{{ formatPrice(totalAmount) }}</span>
          </div>

          <button 
            @click="submitCheckout"
            class="btn w-100 fw-semibold py-3"
            style="background-color: #17a2b8; color: white; border: none;"
          >
            Order Now
          </button>
        </div>
      </div>
    </div>

    <!-- Order Success Modal -->
    <SuccessModal
      :isOpen="showOrderSuccess"
      icon="payment"
      :title="`Order #${orderNumber} placed successfully`"
      description="Thank you for do online shopping at vintage. You can track and see your order on transaction history menu."
      secondaryButtonText="Continue shopping"
      primaryButtonText="Go to History Transaction"
      @primary="goToTransactionHistory"
      @secondary="continueShopping"
      @close="showOrderSuccess = false"
    />
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex';
import SuccessModal from '../modals/SuccessModal.vue';

export default {
  name: 'CheckoutPage',
  components: {
    SuccessModal,
  },
  data() {
    return {
      productionFee: 82000,
      shippingFee: 15000,
      showOrderSuccess: false,
      orderNumber: null,
      editMode: {
        address: false,
        delivery: false,
        payment: false,
      },
      selectedShippingId: 1,
      shippingOptions: [
        {
          id: 1,
          name: 'Fedex Express Shipping',
          description: 'Fastest delivery available',
          price: 25000,
          days: 1,
        },
        {
          id: 2,
          name: 'DHL Standard Shipping',
          description: 'Standard delivery option',
          price: 15000,
          days: 3,
        },
        {
          id: 3,
          name: 'Grab Instant Delivery',
          description: 'Local same-day delivery',
          price: 35000,
          days: 'Same Day',
        },
        {
          id: 4,
          name: 'JNE Reguler',
          description: 'Budget-friendly option',
          price: 8000,
          days: 5,
        },
      ],
      address: {
        company: 'PT. Timebak Indonesia',
        street: 'Jl. Tunjed Jati Ag D No. 46',
        city: 'Denpasar',
        province: 'Kota Denpasar',
        zip: 'Bali 80226',
      },
      shippingMethod: 'Fedex Express Shipping',
      deliveryTime: 'Home delivery in 1 working days',
      paymentMethod: {
        cardType: 'VISA',
        cardNumber: '0810353210323',
        cardHolder: 'Jack Daniel Ana',
        expiryDate: '12/25',
        cvv: '123',
      },
    };
  },
  computed: {
    ...mapState('cart', ['cartItems']),
    ...mapGetters('cart', ['cartTotal']),
    totalAmount() {
      return this.cartTotal + this.productionFee + this.shippingFee;
    },
  },
  methods: {
    formatPrice(price) {
      return new Intl.NumberFormat('id-ID').format(price);
    },
    toggleEditMode(section) {
      this.editMode[section] = !this.editMode[section];
    },
    selectShippingMethod(option) {
      this.selectedShippingId = option.id;
      this.shippingMethod = option.name;
      this.shippingFee = option.price;
      const daysText = typeof option.days === 'number' ? `${option.days} working days` : option.days;
      this.deliveryTime = `Home delivery in ${daysText}`;
      console.log('✅ Shipping method selected:', option);
    },
    saveDelivery() {
      // Find selected option and apply it
      const selected = this.shippingOptions.find(opt => opt.id === this.selectedShippingId);
      if (selected) {
        this.selectShippingMethod(selected);
      }
      this.editMode.delivery = false;
    },
    saveAddress() {
      // Validate address fields
      if (!this.address.company || !this.address.street || !this.address.city || !this.address.province || !this.address.zip) {
        alert('Please fill in all address fields');
        return;
      }
      this.editMode.address = false;
      console.log('✅ Address saved:', this.address);
    },
    savePayment() {
      // Validate payment fields
      if (!this.paymentMethod.cardNumber || !this.paymentMethod.cardHolder || !this.paymentMethod.expiryDate || !this.paymentMethod.cvv) {
        alert('Please fill in all payment details');
        return;
      }
      if (this.paymentMethod.cardNumber.length < 13) {
        alert('Please enter a valid card number');
        return;
      }
      if (this.paymentMethod.cvv.length < 3) {
        alert('Please enter a valid CVV');
        return;
      }
      this.editMode.payment = false;
      console.log('✅ Payment saved:', this.paymentMethod);
    },
    async submitCheckout() {
      if (this.cartItems.length === 0) {
        alert('Your cart is empty!');
        return;
      }

      await this.$store.dispatch('cart/checkout', {
        address: this.address,
        shippingMethod: this.shippingMethod,
        paymentMethod: this.paymentMethod,
        productionFee: this.productionFee,
        shippingFee: this.shippingFee,
      });

      // Generate order number
      this.orderNumber = 'ORD-' + Math.random().toString(9).slice(2, 8) + '-' + Math.floor(Math.random() * 999);
      this.showOrderSuccess = true;
    },
    goToTransactionHistory() {
      this.showOrderSuccess = false;
      this.$router.push('/user/transaction-history');
    },
    continueShopping() {
      this.showOrderSuccess = false;
      this.$router.push('/product');
    },
  },
};
</script>

<style scoped>
.bi {
  display: inline-block;
}
</style>
