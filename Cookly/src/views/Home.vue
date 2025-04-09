<template>
  <div class="cookly-app">
    <AppHeader />
    <HeroSection
      :total-recetas="totalRecetas"
      @search="handleSearch"
      @show-all="mostrandoTodas = true"
    />
    <RecipesGrid
      :recetas-filtradas="recetasFiltradas"
      :mostrandoTodas="mostrandoTodas"
      :carga="carga"
      @retry="obtenerTodasLasRecetas"
    />
  </div>
</template>

<script>
import api from "@/services/api";
import AppHeader from "@/components/Header.vue";
import HeroSection from "@/components/HeroSection.vue";
import RecipesGrid from "@/components/RecipesGrid.vue";

export default {
  name: "CooklyHome",
  components: {
    AppHeader,
    HeroSection,
    RecipesGrid,
  },
  data() {
    return {
      recetas: [], // Recetas encontradas en búsqueda
      todasLasRecetas: [], // Todas las recetas disponibles
      mostrandoTodas: true, // Mostrar todas las recetas por defecto
      carga: false,
      error: null,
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
    this.obtenerTodasLasRecetas(); // Cargar todas las recetas al inicio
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
    handleSearch(recetasEncontradas) {
      this.recetas = recetasEncontradas;
      this.mostrandoTodas = false;
    },
  },
};
</script>

<style>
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
</style>
