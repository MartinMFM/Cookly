<template>
  <div class="cookly-app">
    <AppHeader />
    <HeroSection
      :total-recetas="totalRecetas"
      @search="handleSearch"
      @show-all="showAllRecipes"
    />

    <!-- Navbar de secciones solo se muestra cuando estamos viendo todas las recetas -->
    <div
      class="section-navbar-container"
      v-if="mostrandoTodas && !carga && !buscando"
    >
      <div class="section-buttons">
        <button
          v-for="section in sections"
          :key="section.id"
          @click="scrollToSection(section.id)"
          class="section-btn"
          :class="{ active: seccionVisible === section.id }"
        >
          <i :class="section.icon"></i>
          {{ section.label }}
        </button>
        <!-- 
        <button
          @click="showAllRecipes"
          v-if="seccionVisible !== null"
          class="section-btn view-all-btn"
        >
          <i class="fas fa-th"></i>
          Ver todas
        </button> -->
      </div>
    </div>

    <!-- Secciones solo se muestran cuando no estamos buscando -->
    <template v-if="!buscando">
      <NationalityRecipes
        :recipes="recetasPorNacionalidad"
        v-if="
          (seccionVisible === null || seccionVisible === 'nationality') &&
          mostrandoTodas
        "
      />

      <QuickEasyRecipes
        :recipes="recetasFacilesRapidas"
        v-if="
          (seccionVisible === null || seccionVisible === 'quick-easy') &&
          mostrandoTodas
        "
      />

      <MealTypeRecipes
        :recipes="recetasPorTipoComida"
        v-if="
          (seccionVisible === null || seccionVisible === 'meal-type') &&
          mostrandoTodas
        "
      />

      <BudgetRecipes
        :recipes="recetasEconomicas"
        v-if="
          (seccionVisible === null || seccionVisible === 'budget') &&
          mostrandoTodas
        "
      />

      <TopRatedRecipes
        :recipes="recetasMejorCalificadas"
        v-if="
          (seccionVisible === null || seccionVisible === 'top-rated') &&
          mostrandoTodas
        "
      />

      <RecentRecipes
        :recipes="recetasRecientes"
        v-if="
          (seccionVisible === null || seccionVisible === 'recent') &&
          mostrandoTodas
        "
      />
    </template>

    <!-- RecipesGrid se muestra cuando:
         1. Estamos viendo todas las recetas sin sección seleccionada O
         2. Cuando hemos hecho una búsqueda -->
    <RecipesGrid
      v-if="(mostrandoTodas && seccionVisible === null) || buscando"
      :recetas-filtradas="recetasFiltradas"
      :mostrandoTodas="mostrandoTodas"
      :carga="carga"
      @retry="obtenerTodasLasRecetas"
      @filtered-recipes="handleFilteredRecipes"
      :allRecipes="todasLasRecetas"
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
      buscando: false, // Nueva propiedad para controlar el estado de búsqueda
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
      sections: [
        {
          id: "nationality",
          label: "Nacionalidades",
          icon: "fas fa-globe-europe",
        },
        { id: "quick-easy", label: "Rápidas y Fáciles", icon: "fas fa-bolt" },
        { id: "meal-type", label: "Tipos de Comida", icon: "fas fa-utensils" },
        { id: "budget", label: "Económicas", icon: "fas fa-wallet" },
        { id: "top-rated", label: "Mejor Calificadas", icon: "fas fa-star" },
        { id: "recent", label: "Recientes", icon: "fas fa-clock" },
      ],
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

        // Usar length real de las recetas obtenidas
        this.totalRecetas = this.todasLasRecetas.length;
        this.mostrandoTodas = true;
        this.seccionVisible = null;
        this.buscando = false;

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
      this.recetasDestacadas = this.todasLasRecetas
        .filter((recipe) => recipe.destacada)
        .slice(0, 4);

      this.recetasMejorCalificadas = [...this.todasLasRecetas]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 6);

      this.recetasRecientes = [...this.todasLasRecetas]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 6);

      this.recetasPorNacionalidad = this.agruparPorNacionalidad();

      this.recetasFacilesRapidas = this.todasLasRecetas
        .filter(
          (recipe) =>
            recipe.dificultad === "Fácil" &&
            this.parseTime(recipe.duracion) <= 30
        )
        .slice(0, 6);

      this.recetasPorTipoComida = this.agruparPorTipoComida();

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
      this.seccionVisible = null;
      this.buscando = true; // Activamos el estado de búsqueda
    },
    handleFilteredRecipes(
      filteredRecipes,
      filtersActive = false,
      isSearchResult = false
    ) {
      // Este método se llama cuando RecipesGrid emite el evento filtered-recipes
      console.log(
        "Home: recibió recetas filtradas",
        filteredRecipes.length,
        "filtros activos:",
        filtersActive,
        "es resultado de búsqueda:",
        isSearchResult
      );

      this.recetas = filteredRecipes;

      // Si no hay filtros activos, pero es un resultado de búsqueda
      if (!filtersActive && isSearchResult) {
        console.log("Home: manteniendo resultados de búsqueda sin filtros");
        this.mostrandoTodas = false;
        this.buscando = true;
      }
      // Si no hay filtros activos y no es resultado de búsqueda, restaurar estado original
      else if (!filtersActive) {
        console.log("Home: restaurando estado original");
        this.mostrandoTodas = true;
        this.buscando = false;
      }
      // Si hay filtros activos y estábamos mostrando todas las recetas
      else if (filtersActive) {
        console.log("Home: cambiando a modo filtrado");
        this.mostrandoTodas = false;
        this.buscando = true;
      }
    },
    scrollToSection(sectionId) {
      if (this.seccionVisible === sectionId) {
        // Si la sección ya está seleccionada, deseleccionarla
        this.seccionVisible = null;
      } else {
        // De lo contrario, seleccionar la nueva sección
        this.seccionVisible = sectionId;
        this.buscando = false; // Salir del estado de búsqueda
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    },
    showAllRecipes() {
      this.seccionVisible = null;
      this.mostrandoTodas = true;
      this.buscando = false; // Al ver todas, salimos del estado de búsqueda
    },
  },
};
</script>

<style>
:root {
  --primary: #ff9f1c;
  --primary-dark: #e78c0e;
  --primary-light: #ffbf69;
  --primary-extra-light: #fff2e0;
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

/* Section Buttons Styles */
.section-navbar-container {
  width: 100%;
  top: 60px;
  z-index: 100;
  padding: 15px 0;
}

.section-buttons {
  display: flex;
  gap: 12px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 10px 20px;
  scrollbar-width: none;
  -ms-overflow-style: none;
  justify-content: center;
  align-items: center;
}

.section-buttons::-webkit-scrollbar {
  display: none;
}

.section-btn {
  display: inline-block;
  padding: 12px 24px;
  background: white;
  color: var(--primary);
  border: 2px solid var(--primary);
  border-radius: 30px;
  font-weight: 600;
  text-decoration: none;
  transition: var(--transition);
  text-align: center;
}

.section-btn i {
  font-size: 0.9rem;
}

.section-btn:hover {
  background-color: var(--gray-medium);
  color: var(--text-dark);
  transform: translateY(-2px);
  box-shadow: var(--shadow);
}

.section-btn.active {
  background-color: var(--primary);
  color: var(--white);
  box-shadow: var(--shadow);
}

.section-btn.active:hover {
  background-color: var(--primary-dark);
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
}

.view-all-btn {
  background-color: var(--primary-extra-light);
  color: var(--primary-dark);
  margin-left: auto;
}

.view-all-btn:hover {
  background-color: var(--primary-light);
  color: var(--text-dark);
}

/* Responsive Adjustments */
@media (max-width: 768px) {
  .section-buttons {
    gap: 8px;
    padding: 0 15px;
  }

  .section-btn {
    padding: 8px 14px;
    font-size: 0.85rem;
  }

  .section-btn i {
    font-size: 0.8rem;
  }
}

@media (max-width: 480px) {
  .section-btn span {
    display: none;
  }

  .section-btn i {
    font-size: 1rem;
    margin-right: 0;
  }

  .section-btn {
    padding: 10px 12px;
    border-radius: 50%;
    aspect-ratio: 1/1;
  }

  .view-all-btn {
    border-radius: var(--radius-lg);
    aspect-ratio: unset;
    padding: 10px 14px;
  }

  .view-all-btn i {
    margin-right: 0;
  }
}

/* Font Awesome icons */
@import url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css");
</style>
