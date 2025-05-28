import { createRouter, createWebHistory } from "vue-router";
import Home from "./views/Home.vue";
import About from "./views/About.vue";
import Contacto from "./views/Contacto.vue";
import LoginView from "./views/Auth/LoginView.vue";
import RegisterView from "./views/Auth/RegisterView.vue";
import DetalleReceta from "./views/DetalleReceta.vue";
import SavedView from "@/views/Saved.vue";
import PagosPaypal from "@/views/PagosPaypal.vue";
import { auth } from "./firebase";
import PerfilUsuario from "./views/PerfilUsuario.vue";
import { getFirestore, doc, getDoc } from "firebase/firestore";

// Función helper para verificar si el usuario es admin
const checkIsAdmin = async (userId) => {
  try {
    const db = getFirestore();
    const userDoc = await getDoc(doc(db, "users", userId));
    if (userDoc.exists()) {
      return userDoc.data().isAdmin === true;
    }
    return false;
  } catch (error) {
    console.error("Error verificando admin:", error);
    return false;
  }
};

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
    path: "/contacto",
    name: "Contacto",
    component: Contacto,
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
    path: "/admin",
    name: "admin",
    component: () => import("./views/AdminPanel.vue"),
    meta: {
      requiresAuth: true,
      requiresAdmin: true,
    },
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
  const requiresAdmin = to.matched.some((record) => record.meta.requiresAdmin);
  const user = auth.currentUser;

  // Si la ruta requiere autenticación y no hay usuario
  if (requiresAuth && !user) {
    next("/login");
    return;
  }

  // Si la ruta requiere permisos de admin
  if (requiresAdmin && user) {
    try {
      const isAdmin = await checkIsAdmin(user.uid);
      if (!isAdmin) {
        // Usuario no es admin, redirigir al home con mensaje
        alert("No tienes permisos para acceder a esta sección.");
        next("/");
        return;
      }
    } catch (error) {
      console.error("Error verificando permisos de admin:", error);
      alert("Error verificando permisos. Intenta nuevamente.");
      next("/");
      return;
    }
  }

  next();
});

export default router;
