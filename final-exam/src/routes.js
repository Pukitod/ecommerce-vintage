import HomePage from "./components/pages/HomePage.vue";
import DetailPage from "./components/pages/DetailPage.vue";
import ProductPage from "./components/pages/ProductPage.vue";
import LoginPage from "./components/pages/LoginPage.vue";
import SignupPage from "./components/pages/SignupPage.vue";
export const routes = [
  { path: "/", name: "homePage", component: HomePage },
  { path: "/item/:id", name: "detailPage", component: DetailPage },
  { path: "/products", name: "productPage", component: ProductPage },
  { path: "/login", name: "loginPage", component: LoginPage },
  { path: "/signup", name: "signupPage", component: SignupPage },

]