<template>
  <header class="header">
    <div class="container header-container">
      <h1 class="logo" style="cursor: pointer" @click="$router.push('/')">
        Cook<span>ly</span>
      </h1>
      <nav class="main-nav">
        <router-link to="/" class="nav-link active">INICIO</router-link>
        <router-link to="#" class="nav-link" @click.prevent="scrollToRecetas"
          >RECETAS</router-link
        >
        <router-link to="/about" class="nav-link">SOBRE NOSOTROS</router-link>
        <router-link to="/contacto" class="nav-link">CONTACTO</router-link>
        <template v-if="!isAuthenticated">
          <button class="login-btn" @click="redirectToLogin">
            <span>Iniciar Sesión</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
              <polyline points="10 17 15 12 10 7"></polyline>
              <line x1="15" y1="12" x2="3" y2="12"></line>
            </svg>
          </button>
        </template>

        <template v-else>
          <div class="user-dropdown">
            <button class="user-btn" @click="toggleDropdown">
              <img
                :src="
                  userPhoto ||
                  'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png'
                "
                alt="User"
                class="user-avatar"
              />
              <span class="user-name">{{ userDisplayName || "Usuario" }}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                :class="{ 'dropdown-open': dropdownOpen }"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>

            <div v-if="dropdownOpen" class="dropdown-menu">
              <router-link to="/perfil" class="dropdown-item">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                Mi Perfil
              </router-link>
              <router-link to="/saved" class="dropdown-item">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
                  ></path>
                </svg>
                Guardados
              </router-link>

              <!-- Panel de administración solo para admins -->
              <router-link
                v-if="isAdmin"
                to="/admin"
                class="dropdown-item admin-item"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"
                  ></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
                Panel de Administración
              </router-link>

              <button class="dropdown-item" @click="handleLogout">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16 17 21 12 16 7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
                Cerrar Sesión
              </button>
            </div>
          </div>
        </template>
      </nav>
    </div>
  </header>
</template>

<script>
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import Home from "../views/Home.vue";

export default {
  name: "AppHeader",
  data() {
    return {
      isAuthenticated: false,
      userDisplayName: "",
      userPhoto: "",
      dropdownOpen: false,
      authListener: null,
      isAdmin: false, // Nueva variable para controlar si es admin
    };
  },
  created() {
    this.setupAuthListener();
  },
  beforeUnmount() {
    if (this.authListener) {
      this.authListener();
    }
  },
  methods: {
    setupAuthListener() {
      const auth = getAuth();
      this.authListener = onAuthStateChanged(auth, async (user) => {
        if (user) {
          console.log("Usuario autenticado:", user);
          this.isAuthenticated = true;
          this.userDisplayName = user.displayName || "Usuario";
          this.userPhoto = user.photoURL;
          this.isAdmin = false; // Resetear por defecto

          // Obtener datos adicionales del usuario desde Firestore
          const db = getFirestore();
          const userDoc = await getDoc(doc(db, "users", user.uid));
          if (userDoc.exists()) {
            const userData = userDoc.data();

            // Verificar si es admin
            this.isAdmin = userData.isAdmin === true;

            // Usar nombre de Firestore si no hay displayName
            if (!user.displayName && userData.name) {
              this.userDisplayName = userData.name;
            }
          }
        } else {
          this.isAuthenticated = false;
          this.userDisplayName = "";
          this.userPhoto = "";
          this.isAdmin = false;
        }
      });
    },
    scrollToRecetas() {
      const section = document.getElementById("recetas-nacionalidad");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      } else {
        this.$router.push({ name: "Home" });
      }
    },
    toggleDropdown() {
      this.dropdownOpen = !this.dropdownOpen;
    },
    async handleLogout() {
      try {
        const auth = getAuth();
        await signOut(auth);
        this.dropdownOpen = false;
        if (this.$route.path !== "/") {
          this.$router.push("/");
        }
      } catch (error) {
        console.error("Error al cerrar sesión:", error);
      }
    },
    redirectToLogin() {
      this.$router.push("/login");
    },
  },
};
</script>

<style scoped>
.header {
  background: #ff9800;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 100;
  height: 70px;
  display: flex;
  align-items: center;
  color: white;
}

.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 40px;
  font-weight: 700;
  color: white;
}

.logo span {
  color: black;
}

.login-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 20px;
  background: transparent;
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.login-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-1px);
}

.login-btn:active {
  transform: translateY(0);
}

.login-btn svg {
  width: 16px;
  height: 16px;
  transition: transform 0.3s ease;
}

.login-btn:hover svg {
  transform: translateX(3px);
}

.login-btn::after {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.1),
    transparent
  );
  transition: left 0.6s ease;
}

.login-btn:hover::after {
  left: 100%;
}

.user-dropdown {
  position: relative;
  display: inline-block;
}

.user-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: none;
  color: white;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 50px;
  transition: all 0.3s ease;
}

.user-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.user-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  object-fit: cover;
}

.user-name {
  font-size: 18px;
  text-transform: uppercase;
  font-weight: 500;
}

.user-btn svg {
  transition: transform 0.3s ease;
}

.user-btn svg.dropdown-open {
  transform: rotate(180deg);
}

.dropdown-menu {
  position: absolute;
  right: 0;
  top: 100%;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  min-width: 200px;
  z-index: 1000;
  overflow: hidden;
  margin-top: 8px;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  color: #333;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.dropdown-item:hover {
  background: #f5f5f5;
  color: #ff9f1c;
}

.dropdown-item svg {
  color: #666;
}

.dropdown-item:hover svg {
  color: #ff9f1c;
}

/* Estilos específicos para el panel de administración */
.admin-item {
  border-top: 1px solid #eee;
  background: linear-gradient(135deg, #ff9f1c08, #ff6b6b08);
  font-weight: 500;
}

.admin-item:hover {
  background: linear-gradient(135deg, #ff9f1c15, #ff6b6b15);
  color: #d63384;
}

.admin-item svg {
  color: #d63384;
}

.admin-item:hover svg {
  color: #b02a37;
}

@media (max-width: 768px) {
  .user-name {
    display: none;
  }

  .user-btn {
    padding: 6px;
  }

  .dropdown-menu {
    right: -10px;
  }
}

.main-nav {
  display: flex;
  gap: 32px;
  align-items: center;
  height: 100%;
}

.nav-link {
  color: white;
  text-decoration: none;
  font-size: 18px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.nav-link:hover,
.nav-link.active {
  color: #ff9f1c;
}
</style>
