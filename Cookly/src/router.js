import { createRouter, createWebHistory } from "vue-router";
import Home from "./views/Home.vue";
import LoginView from "./views/Auth/LoginView.vue";
import RegisterView from "./views/Auth/RegisterView.vue";
import DetalleReceta from "./views/DetalleReceta.vue";
import SavedView from '@/views/Saved.vue';
import { auth } from './firebase';

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/login",
    name: "Login",
    component: LoginView,
    meta: { hideNav: true } 
  },
  {
    path: "/register",
    name: "Register",
    component: RegisterView,
    meta: { hideNav: true }
  },
  {
    path: "/receta/:id",
    name: "DetalleReceta",
    component: DetalleReceta,
    props: true
  },
  {
    path: '/saved',
    name: 'saved',
    component: SavedView,
    meta: { requiresAuth: true }
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth);
  const requiresPremium = to.matched.some(record => record.meta.requiresPremium);
  
  if (requiresAuth && !auth.currentUser) {
    next('/login');
  } else if (requiresPremium && (!auth.currentUser || !auth.currentUser.premium?.active)) {
    next('/subscribe');
  } else {
    next();
  }
});

export default router;