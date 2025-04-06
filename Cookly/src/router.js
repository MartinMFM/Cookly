import { createRouter, createWebHistory } from "vue-router";
import Home from "./views/Home.vue";
import LoginView from "./views/Auth/LoginView.vue";
import RegisterView from "./views/Auth/RegisterView.vue";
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
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to, from, next) => {
  // Esperar a que Firebase verifique el estado de autenticación
  await new Promise((resolve) => {
    const unsubscribe = auth.onAuthStateChanged(() => {
      resolve();
      unsubscribe();
    });
  });

  const isAuthenticated = !!auth.currentUser;

  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login');
  } else if (to.meta.requiresGuest && isAuthenticated) {
    next('/');
  } else {
    next();
  }
});

export default router;
