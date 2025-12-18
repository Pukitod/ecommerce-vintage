import Cookies from "js-cookie"
import { store } from "./store/index"

const checkAuth = () => {
  const jwtCookie = Cookies.get("jwt")
  const expirationDate = Cookies.get("tokenExpirationDate")
  const userId = Cookies.get("UID")

  if (jwtCookie && expirationDate && userId) {
    if (new Date().getTime() < Number(expirationDate)) {
      store.commit("auth/setToken", {
        idToken: jwtCookie,
        expiresIn: Number(expirationDate),
      })
      store.dispatch("auth/getUser", { userId: userId, token: jwtCookie })
      return true
    } else {
      // Token expired, logout
      store.commit("auth/setUserLogout")
      return false
    }
  } else {
    return false
  }
}

import HomePage from "./components/pages/HomePage.vue"
import LoginPage from "./components/pages/LoginPage.vue"
import SignupPage from "./components/pages/SignupPage.vue"
import DetailPage from "./components/pages/DetailPage.vue"
import UserPage from "./components/pages/UserPage.vue"
import CartPage from "./components/pages/CartPage.vue"
import CheckoutPage from "./components/pages/CheckoutPage.vue"
import ProductPage from "./components/pages/ProductPage.vue"
import WishlistPage from "./components/pages/WishlistPage.vue"

export const routes = [
  { path: "/signup", name: "signup", component: SignupPage },
  { path: "/login", name: "login", component: LoginPage },
  { path: "/item/:id", name: "detailPage", component: DetailPage },

  {
    path: "/user/:component",
    name: "userPage",
    component: UserPage,
    beforeEnter: (to, from, next) => {
      checkAuth() ? next() : next({ name: "login" })
    },
  },
  {
    path: "/", name: "homePage", component: HomePage,
  },
  { path: "/cart", name: "cartPage", component: CartPage },
  { path: "/checkout", name: "checkoutPage", component: CheckoutPage },
  { path: "/product", name: "productPage", component: ProductPage },
  {
    path: "/wishlist",
    name: "wishlistPage",
    component: WishlistPage,
    beforeEnter: (to, from, next) => {
      checkAuth() ? next() : next({ name: "login" })
    },
  },
]
