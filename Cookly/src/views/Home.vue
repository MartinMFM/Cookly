<template>
  <div class="cookly-app">
    <AppHeader />
    <HeroSection
      :total-recetas="totalRecetas"
      @search="handleSearch"
      @show-all="mostrandoTodas = true"
    />

    <nav class="section-navbar" v-if="mostrandoTodas && !carga">
      <div class="nav-container">
        <ul class="section-list">
          <li
            @click="scrollToSection('nationality')"
            class="section-item"
            :class="{ active: seccionVisible === 'nationality' }"
          >
            <i class="fas fa-globe-europe"></i>
            Nacionalidades
          </li>
          <li
            @click="scrollToSection('quick-easy')"
            class="section-item"
            :class="{ active: seccionVisible === 'quick-easy' }"
          >
            <i class="fas fa-bolt"></i>
            Rápidas y Fáciles
          </li>
          <li
            @click="scrollToSection('meal-type')"
            class="section-item"
            :class="{ active: seccionVisible === 'meal-type' }"
          >
            <i class="fas fa-utensils"></i>
            Tipos de Comida
          </li>
          <li
            @click="scrollToSection('budget')"
            class="section-item"
            :class="{ active: seccionVisible === 'budget' }"
          >
            <i class="fas fa-wallet"></i>
            Económicas
          </li>
          <li
            @click="scrollToSection('top-rated')"
            class="section-item"
            :class="{ active: seccionVisible === 'top-rated' }"
          >
            <i class="fas fa-star"></i>
            Mejor Calificadas
          </li>
          <li
            @click="scrollToSection('recent')"
            class="section-item"
            :class="{ active: seccionVisible === 'recent' }"
          >
            <i class="fas fa-clock"></i>
            Recientes
          </li>
        </ul>
        <button
          @click="seccionVisible = null"
          v-if="seccionVisible !== null"
          class="btn btn-ver-todas"
        >
          <i class="fas fa-th"></i>
          Ver todas
        </button>
      </div>
    </nav>

    <NationalityRecipes
      :recipes="recetasPorNacionalidad"
      v-if="seccionVisible === null || seccionVisible === 'nationality'"
      id="nationality"
    />

    <QuickEasyRecipes
      :recipes="recetasFacilesRapidas"
      v-if="seccionVisible === null || seccionVisible === 'quick-easy'"
      id="quick-easy"
    />

    <MealTypeRecipes
      :recipes="recetasPorTipoComida"
      v-if="seccionVisible === null || seccionVisible === 'meal-type'"
      id="meal-type"
    />

    <BudgetRecipes
      :recipes="recetasEconomicas"
      v-if="seccionVisible === null || seccionVisible === 'budget'"
      id="budget"
    />

    <TopRatedRecipes
      :recipes="recetasMejorCalificadas"
      v-if="seccionVisible === null || seccionVisible === 'top-rated'"
      id="top-rated"
    />

    <RecentRecipes
      :recipes="recetasRecientes"
      v-if="seccionVisible === null || seccionVisible === 'recent'"
      id="recent"
    />

    <RecipesGrid
      v-if="mostrandoTodas"
      :recetas-filtradas="recetasFiltradas"
      :carga="carga"
      @retry="obtenerTodasLasRecetas"
    />

    <AppFooter />
  </div>
</template>

<script>
import api from "@/services/api";
import AppHeader from "@/components/Header.vue";
import HeroSection from "@/components/HeroSection.vue";
import RecipesGrid from "@/components/sectionsHome/RecipesGrid.vue";
import TopRatedRecipes from "@/components/sectionsHome/TopRatedRecipes.vue";
import RecentRecipes from "@/components/sectionsHome/RecentRecipes.vue";
import NationalityRecipes from "@/components/sectionsHome/NationalityRecipes.vue";
import QuickEasyRecipes from "@/components/sectionsHome/QuickEasyRecipes.vue";
import MealTypeRecipes from "@/components/sectionsHome/MealTypeRecipes.vue";
import BudgetRecipes from "@/components/sectionsHome/BudgetRecipes.vue";
import AppFooter from "@/components/AppFooter.vue";

export default {
  name: "CooklyHome",
  components: {
    AppHeader,
    HeroSection,
    RecipesGrid,
    TopRatedRecipes,
    RecentRecipes,
    NationalityRecipes,
    QuickEasyRecipes,
    MealTypeRecipes,
    BudgetRecipes,
    AppFooter,
  },
  data() {
    return {
      recetas: [],
      todasLasRecetas: [],
      mostrandoTodas: true,
      carga: false,
      error: null,
      filters: {
        vegetariano: false,
        vegano: false,
        sinGluten: false,
      },
      totalRecetas: 0,
      recetasDestacadas: [],
      recetasMejorCalificadas: [],
      recetasRecientes: [],
      recetasPorNacionalidad: [],
      recetasFacilesRapidas: [],
      recetasPorTipoComida: [],
      recetasEconomicas: [],
      seccionVisible: null,
    };
  },
  computed: {
    recetasFiltradas() {
      const recetasAMostrar = this.mostrandoTodas
        ? this.todasLasRecetas
        : this.recetas;

      return recetasAMostrar.filter((receta) => {
        if (this.filters.vegetariano && !receta.vegetariana) return false;
        if (this.filters.vegano && !receta.vegana) return false;

        if (this.filters.sinGluten) {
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
    this.obtenerTodasLasRecetas();
  },
  methods: {
    async obtenerTodasLasRecetas() {
      this.carga = true;
      this.error = null;
      try {
        const todasLasRecetas = await api.obtenerRecetas();
        this.todasLasRecetas = todasLasRecetas.map((receta) => ({
          ...receta,
          createdAt: receta.createdAt || new Date().toISOString(),
          rating: receta.rating || Math.floor(Math.random() * 3) + 3,
          destacada: receta.destacada || false,
        }));

        this.totalRecetas = todasLasRecetas.length;
        this.mostrandoTodas = true;

        this.prepararDatosSecciones();
      } catch (error) {
        console.error("Error al obtener todas las recetas:", error);
        this.error =
          "No se pudieron cargar las recetas. Intenta nuevamente más tarde.";
      } finally {
        this.carga = false;
      }
    },
    prepararDatosSecciones() {
      // Recetas destacadas
      this.recetasDestacadas = this.todasLasRecetas
        .filter((recipe) => recipe.destacada)
        .slice(0, 4);

      // Mejor calificadas
      this.recetasMejorCalificadas = [...this.todasLasRecetas]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 6);

      // Recientes
      this.recetasRecientes = [...this.todasLasRecetas]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 6);

      // Por nacionalidad
      this.recetasPorNacionalidad = this.agruparPorNacionalidad();

      // Fáciles y rápidas
      this.recetasFacilesRapidas = this.todasLasRecetas
        .filter(
          (recipe) =>
            recipe.dificultad === "Fácil" &&
            this.parseTime(recipe.duracion) <= 30
        )
        .slice(0, 6);

      // Por tipo de comida
      this.recetasPorTipoComida = this.agruparPorTipoComida();

      // Recetas económicas
      this.recetasEconomicas = this.todasLasRecetas
        .filter((recipe) => recipe.etiquetas?.includes("económica"))
        .slice(0, 6);
    },
    agruparPorNacionalidad() {
      const grouped = {};
      this.todasLasRecetas.forEach((recipe) => {
        const nacionalidad = recipe.nacionalidad || "Internacional";
        if (!grouped[nacionalidad]) {
          grouped[nacionalidad] = [];
        }
        grouped[nacionalidad].push(recipe);
      });

      return Object.entries(grouped)
        .map(([nacionalidad, recetas]) => ({
          nacionalidad,
          recetas: recetas.slice(0, 4),
        }))
        .sort((a, b) => b.recetas.length - a.recetas.length)
        .slice(0, 3);
    },
    agruparPorTipoComida() {
      const grouped = {};
      this.todasLasRecetas.forEach((recipe) => {
        const tipo = recipe.tipo_comida || "General";
        if (!grouped[tipo]) {
          grouped[tipo] = [];
        }
        grouped[tipo].push(recipe);
      });

      return Object.entries(grouped)
        .map(([tipo, recetas]) => ({
          tipo,
          recetas: recetas.slice(0, 4),
        }))
        .sort((a, b) => b.recetas.length - a.recetas.length);
    },
    parseTime(timeString) {
      const match = timeString?.match(/\d+/);
      return match ? parseInt(match[0]) : 0;
    },
    handleSearch(recetasEncontradas) {
      this.recetas = recetasEncontradas;
      this.mostrandoTodas = false;
    },
    scrollToSection(sectionId) {
      this.seccionVisible = sectionId;
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    },
  },
};
</script>

<style>
:root {
  --primary: #ff9f1c;
  --primary-dark: #e78c0e;
  --primary-light: #ffbf69;
  --text-dark: #2a2a2a;
  --text-medium: #4a4a4a;
  --text-light: #6a6a6a;
  --bg-light: #fff8ee;
  --gray-light: #f5f5f5;
  --gray-medium: #e0e0e0;
  --white: #ffffff;
  --shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  --shadow-hover: 0 6px 15px rgba(0, 0, 0, 0.1);
  --radius: 8px;
  --radius-lg: 12px;
  --transition: all 0.3s ease;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "Inter", "Segoe UI", sans-serif;
  color: var(--text-dark);
  line-height: 1.6;
  background-color: var(--bg-light);
}

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.section-title {
  font-size: 2rem;
  margin-bottom: 1.5rem;
  color: var(--text-dark);
  position: relative;
  padding-bottom: 10px;
}

.section-title::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 60px;
  height: 3px;
  background: var(--primary);
  transition: var(--transition);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 12px 24px;
  background-color: var(--primary);
  color: white;
  border: none;
  border-radius: var(--radius);
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  text-decoration: none;
  box-shadow: var(--shadow);
}

.btn:hover {
  background-color: var(--primary-dark);
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
}

.btn:active {
  transform: translateY(0);
}

@media (max-width: 768px) {
  .section-title {
    font-size: 1.75rem;
  }

  .section-title::after {
    width: 40px;
    height: 2px;
  }

  .btn {
    padding: 10px 20px;
    font-size: 0.9rem;
  }
}

/* Animaciones */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Efecto de carga */
@keyframes shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

/* Navbar de secciones mejorado */
.section-navbar {
  background-color: var(--white);
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.1);
  padding: 0;
  position: sticky;
  top: 60px;
  z-index: 100;
  border-bottom: 1px solid var(--gray-medium);
}

.nav-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}

.section-list {
  list-style: none;
  display: flex;
  gap: 1.5rem;
  padding: 1rem 0;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.section-list::-webkit-scrollbar {
  display: none;
}

.section-item {
  cursor: pointer;
  font-weight: 600;
  color: var(--text-light);
  transition: all 0.3s ease;
  padding: 0.5rem 0;
  border-bottom: 3px solid transparent;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  white-space: nowrap;
  font-size: 0.95rem;
}

.section-item:hover {
  color: var(--primary-dark);
}

.section-item.active {
  color: var(--primary);
  border-bottom-color: var(--primary);
}

.section-item i {
  font-size: 0.9rem;
}

.btn-ver-todas {
  background-color: var(--gray-light);
  color: var(--text-medium);
  margin-left: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.btn-ver-todas:hover {
  background-color: var(--gray-medium);
  color: var(--text-dark);
  transform: translateY(-2px);
}

.btn-ver-todas i {
  font-size: 0.9rem;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .nav-container {
    padding: 0 15px;
  }

  .section-list {
    gap: 1rem;
    padding: 0.8rem 0;
  }

  .section-item {
    font-size: 0.85rem;
    gap: 0.3rem;
  }

  .btn-ver-todas {
    margin-left: 1rem;
    padding: 8px 12px;
    font-size: 0.8rem;
  }
}

@media (max-width: 480px) {
  .section-item span {
    display: none;
  }

  .section-item i {
    font-size: 1rem;
  }

  .btn-ver-todas span {
    display: none;
  }

  .btn-ver-todas i {
    font-size: 1rem;
    margin-right: 0;
  }
}

/* Font Awesome icons */
@import url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css");
</style>
