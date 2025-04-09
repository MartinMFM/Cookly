<template>
  <div class="cookly-app">
    <!-- Header Navigation -->
    <header class="header">
      <div class="container header-container">
        <h1 class="logo">Cook<span>ly</span></h1>
        <nav class="main-nav">
          <a href="#" class="nav-link active">INICIO</a>
          <a href="#" class="nav-link">RECETAS</a>
          <a href="#" class="nav-link">SOBRE NOSOTROS</a>
          <a href="#" class="nav-link">CONTACTO</a>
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
                <span class="user-name">{{
                  userDisplayName || "Usuario"
                }}</span>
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
                <router-link to="/profile" class="dropdown-item">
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

    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-background">
        <div class="hero-overlay"></div>
        <div class="hero-pattern"></div>
        <img
          src="https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80"
          alt="Ingredientes frescos"
          class="hero-bg-image"
          loading="lazy"
        />
      </div>

      <div class="container hero-container">
        <div class="hero-content">
          <div class="hero-badge">
            <span>✨ Más de 1 millón de recetas creadas</span>
          </div>

          <h1 class="hero-title">
            <span class="hero-title-line">Descubre el placer de</span>
            <span class="hero-title-line highlight"
              >cocinar con lo que tienes</span
            >
          </h1>

          <p class="hero-subtitle">
            Transforma ingredientes simples en experiencias culinarias
            extraordinarias con nuestro buscador de recetas personalizadas.
          </p>

          <!-- Buscar Ingredientes -->
          <div class="buscador-ingredientes">
            <div class="encabezado-busqueda">
              <h3 class="titulo-busqueda">¿Qué ingredientes tienes?</h3>
              <div class="tips-busqueda">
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
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="16" x2="12" y2="12"></line>
                  <line x1="12" y1="8" x2="12.01" y2="8"></line>
                </svg>
                <span>Separa con comas o presiona Enter</span>
              </div>
            </div>

            <div class="etiquetas-busqueda">
              <span
                v-for="(ingredient, index) in ingredientes"
                :key="index"
                class="etiqueda-ingrediente"
              >
                {{ ingredient }}
                <button
                  class="remover-etiqueta"
                  @click="removerIngredientes(index)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </span>
            </div>

            <div class="cont-entrada-busqueda">
              <div class="icono-entrada">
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
                  <path
                    d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"
                  ></path>
                  <path d="M8.5 8.5v.01"></path>
                  <path d="M16 15.5v.01"></path>
                  <path d="M12 12v.01"></path>
                  <path d="M11 17v.01"></path>
                  <path d="M7 14v.01"></path>
                </svg>
              </div>
              <input
                type="text"
                v-model="ingredienteActual"
                @keypress="handleKeyPress"
                placeholder="Ej: tomate, cebolla, pollo..."
                class="ingredient-input"
              />
              <button
                class="btn-buscador-recetas"
                @click="buscarRecetas"
                :disabled="ingredientes.length === 0 || carga"
              >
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
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                {{ carga ? "Buscando..." : "Buscar Recetas" }}
              </button>
            </div>

            <div v-if="error" class="error-message">
              {{ error }}
            </div>

            <div class="search-footer">
              <div class="dietary-filters">
                <label class="filter-option">
                  <input type="checkbox" v-model="filters.vegetariano" />
                  <span class="custom-checkbox"></span>
                  Vegetariano
                </label>
                <label class="filter-option">
                  <input type="checkbox" v-model="filters.vegano" />
                  <span class="custom-checkbox"></span>
                  Vegano
                </label>
                <label class="filter-option">
                  <input type="checkbox" v-model="filters.sinGluten" />
                  <span class="custom-checkbox"></span>
                  Sin gluten
                </label>
              </div>
            </div>
          </div>

          <!-- Popular Ingredients -->
          <div class="popular-ingredients">
            <div class="popular-header">
              <span class="popular-label">Ingredientes populares:</span>
            </div>
            <div class="ingredient-pills">
              <button
                v-for="(ingredient, index) in popularIngredients"
                :key="index"
                class="ingredient-pill"
                @click="addPopularIngredient(ingredient)"
              >
                <span class="pill-icon">{{
                  getIngredientIcon(ingredient)
                }}</span>
                {{ ingredient }}
              </button>
            </div>
          </div>
          <button
            class="btn-ver-todas"
            @click="mostrarTodasLasRecetas"
            v-if="!mostrandoTodas"
          >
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
              <path d="M3 3h18v18H3z"></path>
              <path d="M7 7h10"></path>
              <path d="M7 12h10"></path>
              <path d="M7 17h10"></path>
            </svg>
            Ver todas las recetas
          </button>
        </div>

        <div class="hero-image-container">
          <div class="hero-image">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1160&q=80"
              alt="Delicioso plato preparado"
              class="main-image"
              loading="lazy"
            />

            <div class="image-overlay"></div>

            <div class="recipe-count">
              <div class="count-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
                  ></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
              </div>
              <div class="count-content">
                <span class="count-number">{{ totalRecetas }}+</span>
                <span class="count-label">Recetas disponibles</span>
              </div>
            </div>

            <div class="featured-tags">
              <span class="featured-tag">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polygon
                    points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                  ></polygon>
                </svg>
                Popular
              </span>
              <span class="featured-tag">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                Facil
              </span>
              <span class="featured-tag">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                20 min
              </span>
            </div>
          </div>
        </div>
      </div>

      <div class="hero-scroll-indicator">
        <span>Explora más</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="7 13 12 18 17 13"></polyline>
          <polyline points="7 6 12 11 17 6"></polyline>
        </svg>
      </div>
    </section>

    <!-- Sección de resultados -->
    <div class="recipes-section">
      <div class="container">
        <h2 class="section-title">
          <span class="results-count">{{ recetasFiltradas.length }}</span>
          {{ mostrandoTodas ? "Todas las recetas" : "Recetas encontradas" }}
        </h2>

        <div v-if="recetasFiltradas.length > 0" class="recipes-grid">
          <div
            v-for="recipe in recetasFiltradas"
            :key="recipe.id"
            class="recipe-card"
          >
            <div class="recipe-image-container">
              <div
                class="recipe-image"
                :style="{ backgroundImage: `url(${recipe.imagen})` }"
              >
                <div class="recipe-badges">
                  <span class="badge-time">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    {{ recipe.duracion }}
                  </span>
                  <span class="badge-rating">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polygon
                        points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                      ></polygon>
                    </svg>
                    {{ recipe.valoracion }}
                  </span>
                </div>
              </div>
            </div>

            <div class="recipe-content">
              <div class="recipe-header">
                <h3 class="recipe-title">{{ recipe.nombre }}</h3>
                <span class="recipe-difficulty">
                  {{ recipe.dificultad }}
                </span>
              </div>

              <div class="recipe-ingredients">
                <h4>Ingredientes principales:</h4>
                <ul>
                  <li
                    v-for="(ingredient, index) in recipe.ingredientes.slice(
                      0,
                      3
                    )"
                    :key="index"
                  >
                    {{ ingredient.nombre }} ({{ ingredient.cantidad }})
                  </li>
                </ul>
              </div>

              <button
                class="view-recipe-btn"
                @click="$router.push(`/receta/${recipe.id}`)"
              >
                Ver receta completa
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
                  <path d="M5 12h14"></path>
                  <path d="M12 5l7 7-7 7"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Mensaje cuando no se encuentran recetas -->
        <div v-else-if="!carga" class="no-results-container">
          <div class="no-results-illustration">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="120"
              height="120"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ff9f1c"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"
              ></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
          </div>
          <h3 class="no-results-title">No hay recetas disponibles</h3>
          <p class="no-results-message">
            Lo sentimos, no hemos podido cargar las recetas en este momento.
          </p>
          <button class="no-results-button" @click="obtenerTodasLasRecetas">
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
              <path
                d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"
              ></path>
              <path d="M3 3v5h5"></path>
              <path
                d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"
              ></path>
              <path d="M16 16h5v5"></path>
            </svg>
            Reintentar
          </button>
        </div>

        <!-- Estado de carga -->
        <div v-else class="loading-recipes">
          <div v-for="n in 6" :key="n" class="loading-card"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from "@/services/api";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { getFirestore, doc, getDoc } from "firebase/firestore";

export default {
  name: "CooklyHome",
  data() {
    return {
      ingredientes: [],
      ingredienteActual: "",
      recetas: [], // Recetas encontradas en búsqueda
      todasLasRecetas: [], // Todas las recetas disponibles
      mostrandoTodas: true, // Mostrar todas las recetas por defecto
      carga: false,
      error: null,
      isAuthenticated: false,
      userDisplayName: "",
      userPhoto: "",
      dropdownOpen: false,
      authListener: null,
      popularIngredients: [
        "Tomate",
        "Cebolla",
        "Ajo",
        "Pasta",
        "Queso",
        "Pollo",
        "Arroz",
        "Huevo",
        "Leche",
        "Pan",
      ],
      filters: {
        vegetariano: false,
        vegano: false,
        sinGluten: false,
      },
      totalRecetas: 0, // Contador total de recetas
    };
  },
  computed: {
    recetasFiltradas() {
      // Mostrar todas las recetas o las encontradas en búsqueda según el estado
      const recetasAMostrar = this.mostrandoTodas
        ? this.todasLasRecetas
        : this.recetas;

      return recetasAMostrar.filter((receta) => {
        // Filtro vegetariano
        if (this.filters.vegetariano && !receta.vegetariana) {
          return false;
        }

        // Filtro vegano
        if (this.filters.vegano && !receta.vegana) {
          return false;
        }

        // Filtro sin gluten
        if (this.filters.sinGluten) {
          // Verificar alergenos
          if (
            receta.alergenos &&
            receta.alergenos.some((alergeno) =>
              ["gluten", "trigo", "cebada", "centeno"].some((g) =>
                alergeno.toLowerCase().includes(g)
              )
            )
          ) {
            return false;
          }

          // Verificar ingredientes problemáticos
          const ingredientesConGluten = [
            "trigo",
            "cebada",
            "centeno",
            "pan",
            "harina",
            "pasta",
          ];
          if (
            receta.ingredientes.some((ing) =>
              ingredientesConGluten.some((gluten) =>
                ing.nombre.toLowerCase().includes(gluten)
              )
            )
          ) {
            return false;
          }
        }

        return true;
      });
    },
  },
  created() {
    this.setupAuthListener();
    this.obtenerTodasLasRecetas(); // Cargar todas las recetas al inicio
  },
  beforeUnmount() {
    if (this.authListener) {
      this.authListener();
    }
  },
  methods: {
    async obtenerTodasLasRecetas() {
      this.carga = true;
      this.error = null;
      try {
        const todasLasRecetas = await api.obtenerRecetas();
        this.todasLasRecetas = todasLasRecetas;
        this.totalRecetas = todasLasRecetas.length;
        this.mostrandoTodas = true; // Asegurarse de que se muestren todas
      } catch (error) {
        console.error("Error al obtener todas las recetas:", error);
        this.error =
          "No se pudieron cargar las recetas. Intenta nuevamente más tarde.";
      } finally {
        this.carga = false;
      }
    },
    mostrarTodasLasRecetas() {
      this.mostrandoTodas = true;
      // Desplazarse a la sección de recetas
      this.$nextTick(() => {
        const section = document.querySelector(".recipes-section");
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      });
    },
    async buscarRecetas() {
      this.carga = true;
      this.error = null;
      this.mostrandoTodas = false; // Cambiar a modo de búsqueda

      try {
        const recetasEncontradas = await api.buscarRecetasPorIngrediente(
          this.ingredientes
        );
        this.recetas = recetasEncontradas;
      } catch (error) {
        console.error("Error al buscar recetas:", error);
        this.error =
          "Ocurrió un error al buscar recetas. Por favor intenta nuevamente.";
      } finally {
        this.carga = false;
      }
    },
    setupAuthListener() {
      const auth = getAuth();
      this.authListener = onAuthStateChanged(auth, async (user) => {
        if (user) {
          this.isAuthenticated = true;
          this.userDisplayName = user.displayName || "Usuario";
          this.userPhoto = user.photoURL;

          if (!user.displayName) {
            const db = getFirestore();
            const userDoc = await getDoc(doc(db, "users", user.uid));
            if (userDoc.exists()) {
              this.userDisplayName = userDoc.data().name;
            }
          }
        } else {
          this.isAuthenticated = false;
          this.userDisplayName = "";
          this.userPhoto = "";
        }
      });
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
    handleKeyPress(event) {
      if (event.key === "Enter" || event.key === ",") {
        event.preventDefault();
        this.agregarIngrediente();
      }
    },
    agregarIngrediente() {
      const ingrediente = this.ingredienteActual.trim();
      if (ingrediente && !this.ingredientes.includes(ingrediente)) {
        this.ingredientes.push(ingrediente);
        this.ingredienteActual = "";
      }
    },
    removerIngredientes(index) {
      this.ingredientes.splice(index, 1);
    },
    addPopularIngredient(ingredient) {
      if (!this.ingredientes.includes(ingredient)) {
        this.ingredientes.push(ingredient);
        const button = event.target.closest(".ingredient-pill");
        if (button) {
          button.classList.add("added");
          setTimeout(() => button.classList.remove("added"), 300);
        }
      }
    },
    getIngredientIcon(ingredient) {
      const icons = {
        Tomate: "🍅",
        Cebolla: "🧅",
        Ajo: "🧄",
        Pasta: "🍝",
        Queso: "🧀",
        Pollo: "🍗",
        Arroz: "🍚",
        Huevo: "🥚",
        Leche: "🥛",
        Pan: "🍞",
      };
      return icons[ingredient] || "🌿";
    },
  },
};
</script>

<style scoped>
/* Variables */
:root {
  --primary: #ff9f1c;
  --primary-dark: #e78c0e;
  --text-dark: #2a2a2a;
  --text-medium: #4a4a4a;
  --text-light: #6a6a6a;
  --bg-light: #fff8ee;
  --gray-light: #f5f5f5;
  --white: #ffffff;
  --shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  --radius: 8px;
  --transition: all 0.3s ease;
}

/* Reset & Base Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "Inter", "Segoe UI", sans-serif;
  color: var(--text-dark);
  line-height: 1.6;
}

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Header Styles */
.header {
  background: #ff9800;
  box-shadow: var(--shadow);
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
  font-size: 24px;
  font-weight: 700;
  color: var(--text-dark);
}

.logo span {
  color: var(--primary);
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

/* Efecto de hover sofisticado */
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

/* Para móviles */
@media (max-width: 768px) {
  .login-btn {
    padding: 8px 16px;
    font-size: 13px;
  }

  .login-btn svg {
    width: 14px;
    height: 14px;
  }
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
  font-size: 14px;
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

/* Responsive */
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
  color: var(--text-medium);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: var(--transition);
}

.nav-link:hover,
.nav-link.active {
  color: var(--primary);
}

.search-container {
  display: flex;
  align-items: center;
  background: var(--gray-light);
  overflow: hidden;
  width: 220px;
}

.search-input {
  background: transparent;
  border: 1px solid white;
  border-radius: 5px;
  padding: 8px 12px;
  font-size: 14px;
  width: 100%;
  outline: none;
  color: white;
}
.search-input::placeholder {
  color: white;
}

.search-btn {
  background: transparent;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 12px;
  cursor: pointer;
  color: white;
  transition: var(--transition);
}

.search-btn:hover {
  color: var(--primary);
}

/* Hero Section */
.hero {
  position: relative;
  padding: 50px 0 120px;
  overflow: hidden;
  color: #2a2a2a;
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    135deg,
    rgba(255, 249, 240, 0.95) 0%,
    rgba(255, 243, 230, 0.9) 100%
  );
  z-index: 1;
}

.hero-pattern {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: radial-gradient(
    rgba(255, 159, 28, 0.08) 1px,
    transparent 1px
  );
  background-size: 16px 16px;
  z-index: 1;
}

.hero-bg-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
  opacity: 0.15;
}

.hero-container {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
  z-index: 2;
}

.hero-content {
  max-width: 580px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(255, 159, 28, 0.2);
  border-radius: 50px;
  padding: 8px 16px;
  margin-bottom: 24px;
  font-size: 14px;
  font-weight: 500;
  color: #ff9f1c;
  box-shadow: 0 4px 15px rgba(255, 159, 28, 0.08);
}

.hero-title {
  font-size: 56px;
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 24px;
  color: #2a2a2a;
}

.hero-title-line {
  display: block;
}

.hero-title .highlight {
  color: #ff9f1c;
  position: relative;
  display: inline-block;
}

.hero-title .highlight::after {
  content: "";
  position: absolute;
  bottom: 8px;
  left: 0;
  width: 100%;
  height: 12px;
  background: rgba(255, 159, 28, 0.25);
  z-index: -1;
  border-radius: 4px;
}

.hero-subtitle {
  font-size: 18px;
  line-height: 1.6;
  color: #5a5a5a;
  margin-bottom: 32px;
  max-width: 90%;
}
.buscador-ingredientes {
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05), 0 2px 6px rgba(0, 0, 0, 0.02);
  padding: 24px;
  margin-bottom: 32px;
  border: 1px solid rgba(0, 0, 0, 0.03);
}

.encabezado-busqueda {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.titulo-busqueda {
  font-size: 18px;
  font-weight: 600;
  color: #2a2a2a;
  margin: 0;
}

.tips-busqueda {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #8a8a8a;
}

.tips-busqueda svg {
  color: #c5c5c5;
}

.etiquetas-busqueda {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.etiqueda-ingrediente {
  display: inline-flex;
  align-items: center;
  background: #ff9f1c;
  color: white;
  font-size: 14px;
  font-weight: 500;
  padding: 8px 14px;
  border-radius: 50px;
  box-shadow: 0 2px 4px rgba(255, 159, 28, 0.2);
}

.remover-etiqueta {
  background: none;
  border: none;
  color: white;
  margin-left: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.8;
  transition: all 0.2s ease;
}

.remover-etiqueta:hover {
  opacity: 1;
}

.remover-etiqueta svg {
  width: 12px;
  height: 12px;
}

.cont-entrada-busqueda {
  display: flex;
  gap: 12px;
  position: relative;
}

.icono-entrada {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #c5c5c5;
}

.ingredient-input {
  flex: 1;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  padding: 14px 16px 14px 44px;
  font-size: 15px;
  outline: none;
  transition: all 0.3s ease;
  background: #fcfcfc;
}

.ingredient-input:focus {
  border-color: #ff9f1c;
  box-shadow: 0 0 0 3px rgba(255, 159, 28, 0.15);
  background: white;
}

.btn-buscador-recetas {
  background: #ff9f1c;
  color: white;
  border: none;
  border-radius: 12px;
  padding: 0 24px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(255, 159, 28, 0.25);
}

.btn-buscador-recetas:hover {
  background: #e78c0e;
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(255, 159, 28, 0.3);
}

.btn-buscador-recetas:active {
  transform: translateY(0);
}

.search-footer {
  margin-top: 16px;
}

.dietary-filters {
  display: flex;
  gap: 16px;
}

.filter-option {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #6a6a6a;
  cursor: pointer;
  position: relative;
}

.filter-option input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
}

.custom-checkbox {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
  background: white;
  position: relative;
  transition: all 0.2s ease;
}

.filter-option input:checked ~ .custom-checkbox {
  background: #ff9f1c;
  border-color: #ff9f1c;
}

.filter-option input:checked ~ .custom-checkbox::after {
  content: "";
  position: absolute;
  left: 5px;
  top: 2px;
  width: 4px;
  height: 8px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.btn-ver-todas {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: transparent;
  border: 1px solid #ff9f1c;
  border-radius: 8px;
  color: #ff9f1c;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 16px;
}

.btn-ver-todas:hover {
  background: rgba(255, 159, 28, 0.1);
  transform: translateY(-1px);
}

.btn-ver-todas:active {
  transform: translateY(0);
}

.btn-ver-todas svg {
  transition: transform 0.3s ease;
}

.btn-ver-todas:hover svg {
  transform: scale(1.1);
}

/* Popular Ingredients - Mejorado */
.popular-ingredients {
  margin-top: 8px;
}

.popular-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.popular-label {
  font-size: 14px;
  color: #6a6a6a;
  font-weight: 500;
}

.see-all {
  font-size: 13px;
  color: #ff9f1c;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.2s ease;
}

.see-all:hover {
  color: #e78c0e;
  text-decoration: underline;
}

.ingredient-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ingredient-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  background: rgba(255, 159, 28, 0.1);
  border-radius: 50px;
  font-size: 13px;
  color: #ff9f1c;
  text-decoration: none;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 159, 28, 0.15);
  cursor: pointer;
  margin: 2px;
  border: none;
  outline: none;
}

.ingredient-pill:hover {
  background: #ff9f1c;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(255, 159, 28, 0.2);
}

.ingredient-pill.added {
  animation: pulse 0.3s ease;
  background: #4caf50;
  color: white;
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}

.pill-icon {
  font-size: 14px;
}

/* Hero Image - Mejorado */
.hero-image-container {
  position: relative;
  perspective: 1000px;
}

.hero-image {
  position: relative;
  height: 550px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
  transform-style: preserve-3d;
}

.hero-image::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 0.4) 100%
  );
  z-index: 1;
}

.main-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.hero-image:hover .main-image {
  transform: scale(1.03);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    135deg,
    rgba(255, 159, 28, 0.15) 0%,
    rgba(255, 159, 28, 0) 100%
  );
  z-index: 1;
}

.recipe-count {
  position: absolute;
  top: 24px;
  right: 24px;
  background: white;
  border-radius: 12px;
  padding: 14px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  z-index: 2;
}

.count-icon {
  width: 36px;
  height: 36px;
  background: #ff9f1c;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.count-icon svg {
  width: 18px;
  height: 18px;
}

.count-content {
  display: flex;
  flex-direction: column;
}

.count-number {
  font-size: 18px;
  font-weight: 700;
  color: #2a2a2a;
  line-height: 1;
}

.count-label {
  font-size: 12px;
  color: #8a8a8a;
  margin-top: 4px;
}

.featured-tags {
  position: absolute;
  bottom: 24px;
  left: 24px;
  display: flex;
  gap: 8px;
  z-index: 2;
}

.featured-tag {
  background: rgba(255, 255, 255, 0.9);
  padding: 8px 14px;
  border-radius: 50px;
  font-size: 13px;
  font-weight: 600;
  color: #2a2a2a;
  display: flex;
  align-items: center;
  gap: 6px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(4px);
}

.user-testimonial {
  position: absolute;
  bottom: -60px;
  right: 20px;
  background: white;
  border-radius: 16px;
  padding: 20px;
  width: 280px;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
  z-index: 3;
  display: flex;
  gap: 16px;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.user-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  border: 3px solid #fff8ee;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
}

.user-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.testimonial-content {
  flex: 1;
  top: 40px;
}

.user-rating {
  color: #ff9f1c;
  font-size: 15px;
  margin-bottom: 8px;
  letter-spacing: 1px;
}

.testimonial-text {
  font-size: 14px;
  line-height: 1.5;
  color: #5a5a5a;
  margin-bottom: 6px;
  font-style: italic;
}

.user-name {
  font-size: 13px;
  font-weight: 500;
  color: #8a8a8a;
  display: block;
}

.hero-scroll-indicator {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #8a8a8a;
  font-size: 14px;
  z-index: 2;
  animation: bounce 2s infinite;
}

.hero-scroll-indicator svg {
  color: #ff9f1c;
}

@keyframes bounce {
  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translateY(0) translateX(-50%);
  }
  40% {
    transform: translateY(-10px) translateX(-50%);
  }
  60% {
    transform: translateY(-5px) translateX(-50%);
  }
}

/* Responsive Design */
@media (max-width: 1200px) {
  .hero-title {
    font-size: 48px;
  }

  .hero-container {
    gap: 40px;
  }
}

@media (max-width: 992px) {
  .hero {
    padding: 80px 0;
  }

  .hero-container {
    grid-template-columns: 1fr;
  }

  .hero-content {
    max-width: 100%;
    text-align: center;
  }

  .hero-subtitle {
    max-width: 100%;
    margin-left: auto;
    margin-right: auto;
  }

  .buscador-ingredientes {
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
  }

  .popular-ingredients {
    justify-content: center;
  }

  .hero-image-container {
    max-width: 600px;
    margin: 40px auto 0;
  }

  .user-testimonial {
    position: relative;
    bottom: auto;
    right: auto;
    margin: 30px auto 0;
    width: 100%;
    max-width: 400px;
  }
}

@media (max-width: 768px) {
  .hero {
    padding: 60px 0 100px;
  }

  .hero-title {
    font-size: 36px;
  }

  .hero-subtitle {
    font-size: 16px;
  }

  .cont-entrada-busqueda {
    flex-direction: column;
  }

  .btn-buscador-recetas {
    width: 100%;
    justify-content: center;
  }

  .dietary-filters {
    flex-wrap: wrap;
    justify-content: center;
  }

  .hero-image {
    height: 400px;
  }
}

@media (max-width: 576px) {
  .hero {
    padding: 50px 0 80px;
  }

  .hero-title {
    font-size: 32px;
  }

  .hero-badge {
    font-size: 12px;
  }

  .recipe-count {
    padding: 10px;
  }

  .count-icon {
    width: 30px;
    height: 30px;
  }

  .count-number {
    font-size: 16px;
  }

  .user-testimonial {
    padding: 16px;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  .user-avatar {
    margin-bottom: 12px;
  }
}
/* Category Section */
.category-section {
  margin-bottom: 60px;
}

.section-title {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 32px;
}

.section-title span {
  color: var(--primary);
}

.category-nav {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.category-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 50px;
  background: var(--gray-light);
  border: none;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-medium);
  cursor: pointer;
  transition: var(--transition);
}

.category-btn:hover,
.category-btn.active {
  background: var(--primary);
  color: var(--white);
}

.category-icon {
  font-size: 16px;
}

/* Recipe Carousel */
.recipes-carousel {
  margin-bottom: 60px;
}

.carousel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.carousel-controls {
  display: flex;
  align-items: center;
  gap: 16px;
}

.control-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--white);
  border: 1px solid var(--gray-light);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--transition);
}

.control-btn:hover {
  background: var(--primary);
  color: var(--white);
  border-color: var(--primary);
}

.pagination {
  font-size: 14px;
  color: var(--text-medium);
}

.recipe-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.recipe-card {
  background: var(--white);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: var(--transition);
}

.recipe-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.08);
}

.recipe-image {
  height: 200px;
  background-size: cover;
  background-position: center;
}

.img1 {
  background-image: url("https://source.unsplash.com/random/600x400/?salad,vegetable");
}

.img2 {
  background-image: url("https://source.unsplash.com/random/600x400/?chili,mexican");
}

.img3 {
  background-image: url("https://source.unsplash.com/random/600x400/?kimchi,korean");
}

.recipe-content {
  padding: 20px;
}

.recipe-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 12px;
}

.recipe-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.recipe-stat {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: var(--text-light);
}

.view-recipe-btn {
  width: 100%;
  padding: 10px 0;
  background: var(--white);
  border: 1px solid var(--gray-light);
  border-radius: var(--radius);
  font-size: 14px;
  font-weight: 500;
  color: var(--text-medium);
  cursor: pointer;
  transition: var(--transition);
}

.view-recipe-btn:hover {
  background: var(--primary);
  color: var(--white);
  border-color: var(--primary);
}

/* Featured Recipe */
.featured-recipe {
  background: var(--bg-light);
  padding: 60px 0;
  margin-bottom: 60px;
}

.featured-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
}

.featured-title {
  font-size: 36px;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 16px;
  color: var(--primary);
}

.featured-description {
  font-size: 16px;
  color: var(--text-medium);
  margin-bottom: 24px;
  max-width: 90%;
}

.primary-btn {
  padding: 12px 24px;
  background: var(--primary);
  color: var(--white);
  border: none;
  border-radius: var(--radius);
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition);
}

.primary-btn:hover {
  background: var(--primary-dark);
}

.featured-image {
  height: 350px;
  background: url("https://source.unsplash.com/random/600x400/?pasta,italian")
    no-repeat center/cover;
  border-radius: var(--radius);
}

/* Join Section */
.join-section {
  margin-bottom: 60px;
}

.join-container {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 40px;
}

.join-card {
  background: var(--white);
  border-radius: var(--radius);
  padding: 30px;
  box-shadow: var(--shadow);
}

.join-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 8px;
}

.join-stat {
  font-size: 14px;
  color: var(--text-light);
  margin-bottom: 20px;
}

.members-avatars {
  display: flex;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--gray-light);
  margin-right: -12px;
  border: 2px solid var(--white);
}

.avatar.more {
  background: var(--primary);
  color: var(--white);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}

.newsletter-container {
  background: var(--primary);
  border-radius: var(--radius);
  overflow: hidden;
  display: flex;
  align-items: center;
}

.newsletter-content {
  padding: 40px;
  color: var(--white);
}

.newsletter-logo {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 16px;
}

.newsletter-logo span {
  opacity: 0.8;
}

.newsletter-text {
  margin-bottom: 24px;
  font-size: 16px;
  max-width: 90%;
}

.newsletter-form {
  display: flex;
  gap: 12px;
}

.newsletter-input {
  flex: 1;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  border-radius: var(--radius);
  padding: 12px 16px;
  color: var(--white);
  outline: none;
}

.newsletter-input::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.newsletter-btn {
  background: var(--white);
  color: var(--primary);
  border: none;
  border-radius: var(--radius);
  padding: 12px 20px;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
}

.newsletter-btn:hover {
  background: rgba(255, 255, 255, 0.9);
}

/* Footer */
.footer {
  background: #222;
  color: var(--white);
  padding: 60px 0 20px;
}

.footer-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
  margin-bottom: 40px;
}

.footer-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 20px;
  color: var(--primary);
}

.footer-link {
  display: block;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  margin-bottom: 10px;
  font-size: 14px;
  transition: var(--transition);
}

.footer-link:hover {
  color: var(--primary);
}

.copyright {
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-between;
  color: rgba(255, 255, 255, 0.5);
  font-size: 12px;
}

/* Estilos nuevos para la cuestion del buscador y mostrar
   resultados */
/* Sección de recetas */
.recipes-section {
  padding: 60px 0 60px 0;
  background: linear-gradient(
    135deg,
    rgba(255, 249, 240, 0.95) 0%,
    rgba(255, 243, 230, 0.9) 100%
  );
  position: relative;
}
.recipes-section::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: radial-gradient(
    rgba(255, 159, 28, 0.08) 1px,
    transparent 1px
  );
  background-size: 16px 16px;
  z-index: 0;
}

.recipes-section .container {
  position: relative;
  z-index: 1;
}

.section-title {
  font-size: 2.25rem;
  font-weight: 700;
  margin-bottom: 2.5rem;
  color: #2a2a2a;
  display: flex;
  align-items: center;
  gap: 12px;
}

.section-title .results-count {
  color: #ff9f1c;
  font-size: 2.5rem;
}

/* Grid de recetas */
.recipes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
}

/* Tarjeta de receta */
.recipe-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  display: flex;
  flex-direction: column;
  height: 100%;
}

.recipe-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
}

.recipe-image-container {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.recipe-image {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  transition: transform 0.5s ease;
}

.recipe-card:hover .recipe-image {
  transform: scale(1.05);
}

.recipe-badges {
  position: absolute;
  top: 15px;
  right: 15px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.badge-time,
.badge-rating {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 10px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 50px;
  font-size: 12px;
  font-weight: 600;
  color: #4a4a4a;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(4px);
}

.badge-time svg,
.badge-rating svg {
  color: #ff9f1c;
  flex-shrink: 0;
}

.recipe-content {
  padding: 24px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.recipe-header {
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.recipe-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #2a2a2a;
  margin: 0;
  flex: 1;
}

.recipe-difficulty {
  font-size: 0.75rem;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 4px;
  background: #f5f5f5;
  color: #6a6a6a;
  text-transform: capitalize;
}

.recipe-ingredients {
  margin-bottom: 20px;
}

.recipe-ingredients h4 {
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 10px;
  color: #4a4a4a;
}

.recipe-ingredients ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.recipe-ingredients li {
  font-size: 0.8125rem;
  color: #6a6a6a;
  margin-bottom: 6px;
  padding-left: 16px;
  position: relative;
  line-height: 1.5;
}

.recipe-ingredients li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.5em;
  width: 6px;
  height: 6px;
  background: #ff9f1c;
  border-radius: 50%;
}

.view-recipe-btn {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  background: #ff9f1c;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.view-recipe-btn:hover {
  background: #e78c0e;
  transform: translateY(-2px);
}

.view-recipe-btn svg {
  transition: transform 0.3s ease;
}

.view-recipe-btn:hover svg {
  transform: translateX(3px);
}

/* Estado de carga */
.loading-recipes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}

.loading-card {
  background: white;
  border-radius: 12px;
  height: 380px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  position: relative;
  overflow: hidden;
}

.loading-card::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.8) 50%,
    rgba(255, 255, 255, 0) 100%
  );
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

/* Mensaje cuando no se encuentran recetas */
.no-results-container {
  text-align: center;
  padding: 60px 20px;
  max-width: 600px;
  margin: 0 auto;
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

.no-results-illustration {
  margin-bottom: 30px;
}

.no-results-illustration svg {
  opacity: 0.7;
}

.no-results-title {
  font-size: 1.5rem;
  color: #2a2a2a;
  margin-bottom: 16px;
  font-weight: 700;
}

.no-results-message {
  font-size: 1rem;
  color: #6a6a6a;
  line-height: 1.6;
  margin-bottom: 24px;
}

.no-results-message strong {
  color: #2a2a2a;
  font-weight: 600;
}

.no-results-suggestions {
  background: #fff8ee;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 30px;
  text-align: left;
}

.no-results-suggestions p {
  font-weight: 600;
  color: #ff9f1c;
  margin-bottom: 10px;
}

.no-results-suggestions ul {
  list-style-type: none;
  padding-left: 0;
}

.no-results-suggestions li {
  position: relative;
  padding-left: 24px;
  margin-bottom: 8px;
  color: #6a6a6a;
}

.no-results-suggestions li::before {
  content: "";
  position: absolute;
  left: 8px;
  top: 8px;
  width: 6px;
  height: 6px;
  background: #ff9f1c;
  border-radius: 50%;
}

.no-results-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: #ff9f1c;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.no-results-button:hover {
  background: #e78c0e;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 159, 28, 0.2);
}

.no-results-button:active {
  transform: translateY(0);
}

/* Animación para el mensaje */
.no-results-container {
  animation: fadeIn 0.6s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media (max-width: 768px) {
  .no-results-container {
    padding: 40px 20px;
  }

  .no-results-title {
    font-size: 1.25rem;
  }

  .no-results-message {
    font-size: 0.9375rem;
  }
}
</style>
