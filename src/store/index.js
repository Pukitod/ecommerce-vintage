import { createStore } from "vuex"
import item from "./item"
import auth from "./auth"
import cart from "./cart"
import wishlist from "./wishlist"

export const store = createStore({
  modules: {
    item,
    auth,
    cart,
    wishlist,
  },
})
