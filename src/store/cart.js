import axios from "axios"
import Cookies from "js-cookie"

export default {
  namespaced: true,

  state() {
    return {
      cartItems: [],
      transactions: [],
    }
  },

  getters: {
    cartItemCount: (state) => state.cartItems.length,
    cartTotal: (state) => {
      return state.cartItems.reduce((total, item) => {
        return total + item.price * item.quantity
      }, 0)
    },
  },

  mutations: {
    addToCart(state, payload) {
      const existingItem = state.cartItems.find((item) => item.id === payload.id)
      if (existingItem) {
        existingItem.quantity += payload.quantity || 1
      } else {
        state.cartItems.push({
          id: payload.id,
          title: payload.title || payload.name,
          price: payload.price,
          imageLink: payload.imageLink || payload.image,
          quantity: payload.quantity || 1,
        })
      }
    },

    removeFromCart(state, itemId) {
      state.cartItems = state.cartItems.filter((item) => item.id !== itemId)
    },

    updateQuantity(state, { itemId, quantity }) {
      const item = state.cartItems.find((item) => item.id === itemId)
      if (item && quantity > 0) {
        item.quantity = quantity
      }
    },

    clearCart(state) {
      state.cartItems = []
    },

    addTransaction(state, payload) {
      state.transactions.push({
        id: Date.now().toString(),
        date: new Date().toLocaleDateString(),
        items: [...payload.items],
        shippingAddress: payload.shippingAddress,
        shippingMethod: payload.shippingMethod,
        paymentMethod: payload.paymentMethod,
        total: payload.total,
        status: "Completed",
      })
    },

    setTransactions(state, transactions) {
      state.transactions = transactions || []
    },
  },

  actions: {
    addToCart({ commit }, payload) {
      commit("addToCart", payload)
    },

    removeFromCart({ commit }, itemId) {
      commit("removeFromCart", itemId)
    },

    updateQuantity({ commit }, payload) {
      commit("updateQuantity", payload)
    },

    async checkout({ commit, state, rootState }, payload) {
      const userId = Cookies.get("UID")
      const token = rootState.auth.token

      if (!userId || !token) {
        alert("Please login to complete checkout")
        return
      }

      const transaction = {
        items: state.cartItems.map((item) => ({
          id: item.id,
          name: item.title,
          price: item.price,
          quantity: item.quantity,
          image: item.imageLink,
          size: item.size || "S / M",
        })),
        total:
          state.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0) +
          (payload.productionFee || 30000) +
          (payload.shippingFee || 20000),
        productionFee: payload.productionFee || 30000,
        shippingFee: payload.shippingFee || 20000,
        timestamp: Date.now(),
        status: "completed",
        deliveryInfo: {
          fullName: payload.address?.company || "N/A",
          email: rootState.auth.userLogin?.email || "N/A",
          phone: "N/A",
          address: payload.address?.street || "N/A",
          city: payload.address?.city || "N/A",
          postalCode: payload.address?.zip || "N/A",
          paymentMethod: payload.paymentMethod?.cardNumber || "N/A",
        },
      }

      try {
        await axios.post(
          `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/transactions/${userId}.json?auth=${token}`,
          transaction,
        )

        commit("clearCart")

        await this.dispatch("cart/loadTransactions")
      } catch (error) {
        console.error("Checkout failed:", error.response?.data || error.message)
        alert("Checkout failed. Please try again.")
      }
    },

    async loadTransactions({ commit, rootState }) {
      const userId = Cookies.get("UID")
      const token = rootState.auth.token

      if (!userId || !token) {
        commit("setTransactions", [])
        return
      }

      try {
        const { data } = await axios.get(
          `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/transactions/${userId}.json?auth=${token}`,
        )

        if (data) {
          const transactionsArray = Object.keys(data).map((key) => ({
            ...data[key],
            firebaseId: key,
          }))

          transactionsArray.sort((a, b) => b.timestamp - a.timestamp)

          commit("setTransactions", transactionsArray)
        } else {
          commit("setTransactions", [])
        }
      } catch (error) {
        console.error("Failed to load transactions:", error.response?.data || error.message)
        commit("setTransactions", [])
      }
    },
  },
}
