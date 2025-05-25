import { createRouter, createWebHistory } from "vue-router";
import Home from "./views/Home.vue";
import About from "./views/About.vue";
import LoginView from "./views/Auth/LoginView.vue";
import RegisterView from "./views/Auth/RegisterView.vue";
import DetalleReceta from "./views/DetalleReceta.vue";
import SavedView from "@/views/Saved.vue";
import PagosPaypal from "@/views/PagosPaypal.vue";
import { auth } from "./firebase";
import PerfilUsuario from "./views/PerfilUsuario.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/about",
    name: "About",
    component: About,
  },
  {
    path: "/login",
    name: "Login",
    component: LoginView,
    meta: { hideNav: true },
  },
  {
    path: "/register",
    name: "Register",
    component: RegisterView,
    meta: { hideNav: true },
  },
  {
    path: "/forgot-password",
    name: "ForgotPassword",
    component: () => import("./views/auth/ForgotPassword.vue"),
    meta: { hideNav: true },
  },
  {
    path: "/receta/:id",
    name: "DetalleReceta",
    component: DetalleReceta,
    props: true,
  },
  {
    path: "/saved",
    name: "saved",
    component: SavedView,
    meta: { requiresAuth: true },
  },
  {
    path: "/pagos-paypal",
    name: "pagos-paypal",
    component: PagosPaypal,
    meta: { requiresAuth: true },
  },
  {
    path: "/perfil",
    name: "perfil",
    component: PerfilUsuario,
    meta: { requiresAuth: true },
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/",
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to, from, next) => {
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth);
  const user = auth.currentUser;

  if (requiresAuth && !user) {
    next("/login");
  } else {
    next();
  }
});

export default router;
