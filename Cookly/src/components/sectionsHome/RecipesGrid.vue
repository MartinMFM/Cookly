<template>
  <div class="recipes-section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">
          <span class="results-count">{{ recetasFiltradas.length }}</span>
          {{ mostrandoTodas ? "Todas las recetas" : "Recetas encontradas" }}
        </h2>
        <div class="filters-container">
          <button
            @click="userIsPremium ? toggleFilters() : showPremiumAlert()"
            class="filter-toggle-btn"
            :class="{
              active: showFilters && userIsPremium,
              'premium-locked': !userIsPremium,
            }"
            aria-label="Mostrar filtros avanzados"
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
              <polygon
                points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"
              ></polygon>
            </svg>
            Filtros {{ !userIsPremium ? "(Premium)" : "" }}
            <svg
              v-if="!userIsPremium"
              class="premium-lock-icon"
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
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <circle cx="12" cy="7" r="4"></circle>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            <span
              class="active-filters-badge"
              v-if="activeFiltersCount > 0 && userIsPremium"
            >
              {{ activeFiltersCount }}
            </span>
          </button>

          <transition name="slide-fade">
            <div v-if="showFilters && userIsPremium" class="filters-dropdown">
              <div class="filters-header">
                <h3>Filtros avanzados</h3>
                <button @click="resetFilters" class="reset-filters-btn">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38" />
                  </svg>
                  Reiniciar
                </button>
              </div>

              <div class="filters-body">
                <!-- Tiempo de preparación -->
                <div class="filter-group">
                  <label>Tiempo de preparación</label>
                  <div class="filter-options">
                    <label class="filter-option">
                      <input
                        type="checkbox"
                        v-model="filters.quickMeal"
                        @change="handleCheckboxChange('quickMeal')"
                      />
                      <span>Rápido (< 30 min)</span>
                    </label>
                    <label class="filter-option">
                      <input
                        type="checkbox"
                        v-model="filters.mediumTime"
                        @change="handleCheckboxChange('mediumTime')"
                      />
                      <span>Medio (30-60 min)</span>
                    </label>
                    <label class="filter-option">
                      <input
                        type="checkbox"
                        v-model="filters.longTime"
                        @change="handleCheckboxChange('longTime')"
                      />
                      <span>Elaborado (> 60 min)</span>
                    </label>
                  </div>
                </div>

                <!-- Tipo de dieta -->
                <div class="filter-group">
                  <label>Tipo de dieta</label>
                  <div class="filter-options">
                    <label class="filter-option">
                      <input
                        type="checkbox"
                        v-model="filters.vegetarian"
                        @change="handleCheckboxChange('vegetarian')"
                      />
                      <span>Vegetariana</span>
                    </label>
                    <label class="filter-option">
                      <input
                        type="checkbox"
                        v-model="filters.vegan"
                        @change="handleCheckboxChange('vegan')"
                      />
                      <span>Vegana</span>
                    </label>
                  </div>
                </div>

                <!-- Dificultad -->
                <div class="filter-group">
                  <label>Dificultad</label>
                  <div class="filter-options difficulty-options">
                    <button
                      class="difficulty-btn"
                      :class="{ active: filters.difficulty === 'Fácil' }"
                      @click="setDifficulty('Fácil')"
                    >
                      Fácil
                    </button>
                    <button
                      class="difficulty-btn"
                      :class="{ active: filters.difficulty === 'Media' }"
                      @click="setDifficulty('Media')"
                    >
                      Media
                    </button>
                    <button
                      class="difficulty-btn"
                      :class="{ active: filters.difficulty === 'Difícil' }"
                      @click="setDifficulty('Difícil')"
                    >
                      Difícil
                    </button>
                  </div>
                </div>

                <!-- Nacionalidad -->
                <div class="filter-group">
                  <label>Nacionalidad</label>
                  <select
                    v-model="filters.nationality"
                    class="nationality-select"
                    @change="handleSelectChange('nationality')"
                  >
                    <option value="">Todas las cocinas</option>
                    <option
                      v-for="nationality in availableNationalities"
                      :key="nationality"
                      :value="nationality"
                    >
                      {{ nationality }}
                    </option>
                  </select>
                </div>
              </div>
              <div class="filters-footer">
                <button
                  @click="applyAndCommitFilters"
                  class="apply-filters-btn"
                >
                  <span>Ver {{ filteredCount }} resultados</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path d="M5 12h14"></path>
                    <path d="M12 5l7 7-7 7"></path>
                  </svg>
                </button>
              </div>
            </div>
          </transition>
        </div>
      </div>

      <div v-if="recetasFiltradas.length > 0" class="recipes-grid">
        <RecipeCard
          v-for="recipe in recetasFiltradas"
          :key="recipe.id"
          :recipe="recipe"
        />
      </div>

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
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
        </div>
        <h3 class="no-results-title">No hay recetas disponibles</h3>
        <p class="no-results-message">
          Lo sentimos, no hemos podido cargar las recetas en este momento.
        </p>
        <button class="no-results-button" @click="$emit('retry')">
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
            <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
            <path d="M3 3v5h5"></path>
            <path
              d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"
            ></path>
            <path d="M16 16h5v5"></path>
          </svg>
          Reintentar
        </button>
      </div>

      <div v-else class="loading-recipes">
        <div v-for="n in 6" :key="n" class="loading-card"></div>
      </div>
    </div>
  </div>
</template>

<script>
import RecipeCard from "../RecipeCard.vue";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { getFirestore, doc, getDoc, setDoc } from "firebase/firestore";

export default {
  name: "RecipesGrid",
  components: {
    RecipeCard,
  },
  props: {
    recetasFiltradas: {
      type: Array,
      default: () => [],
    },
    mostrandoTodas: {
      type: Boolean,
      default: true,
    },
    carga: {
      type: Boolean,
      default: false,
    },
    allRecipes: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      showFilters: false,
      user: null,
      userIsPremium: false,
      authListener: null,
      filters: {
        quickMeal: false,
        mediumTime: false,
        longTime: false,
        vegetarian: false,
        vegan: false,
        difficulty: "",
        nationality: "",
      },
      availableNationalities: [],
      originalRecipes: [],
      originalSearchResults: [],
      searchResults: [],
      filteredRecipes: [],
      filteredCount: 0,
      wasSearching: false,
    };
  },
  computed: {
    activeFiltersCount() {
      let count = 0;
      if (this.filters.quickMeal) count++;
      if (this.filters.mediumTime) count++;
      if (this.filters.longTime) count++;
      if (this.filters.vegetarian) count++;
      if (this.filters.vegan) count++;
      if (this.filters.difficulty) count++;
      if (this.filters.nationality) count++;
      return count;
    },
  },
  created() {
    this.initFilters();

    // Set up authentication listener for premium status
    const auth = getAuth();
    this.authListener = onAuthStateChanged(auth, async (user) => {
      this.user = user;
      if (user) {
        const db = getFirestore();
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
          this.userIsPremium = userDoc.data().isPremium || false;
        } else {
          await setDoc(doc(db, "users", user.uid), {
            isPremium: false,
            createdAt: new Date(),
          });
          this.userIsPremium = false;
        }
      } else {
        this.userIsPremium = false;
      }
    });
  },
  beforeUnmount() {
    // Clean up auth listener
    if (this.authListener) {
      this.authListener();
    }
  },
  watch: {
    recetasFiltradas: {
      immediate: true,
      handler(newRecetas) {
        console.log("RecipesGrid: recibió nuevas recetas", newRecetas.length);

        // Si estamos mostrando todas las recetas o si es la primera carga
        if (this.mostrandoTodas) {
          this.originalRecipes = [...newRecetas];
          this.searchResults = [...newRecetas];
          this.originalSearchResults = [...newRecetas];
          console.log(
            "RecipesGrid: mostrando todas, guardando como originalRecipes y originalSearchResults",
            newRecetas.length
          );
        } else {
          if (!this.wasSearching) {
            console.log(
              "RecipesGrid: guardando nuevos resultados de búsqueda originales",
              newRecetas.length
            );
            this.originalSearchResults = [...newRecetas];
          } else {
            console.log(
              "RecipesGrid: ya estaba buscando, manteniendo originalSearchResults",
              this.originalSearchResults.length
            );
          }

          this.searchResults = [...newRecetas];
          this.wasSearching = true;
        }

        this.filteredRecipes = [...newRecetas];
        this.filteredCount = newRecetas.length;
        this.extractNationalities();

        // Log del estado actual para depuración
        console.log(
          "RecipesGrid estado: originalRecipes:",
          this.originalRecipes.length,
          "originalSearchResults:",
          this.originalSearchResults.length,
          "searchResults:",
          this.searchResults.length
        );
      },
    },
    mostrandoTodas: {
      immediate: true,
      handler(value) {
        console.log("RecipesGrid: mostrandoTodas cambió a", value);
        this.wasSearching = !value;
      },
    },
  },
  methods: {
    showPremiumAlert() {
      alert(
        `🔒 Los filtros avanzados están disponibles solo para usuarios Premium.\n\n¡Actualiza tu cuenta para acceder a todas las características!`
      );
    },
    toggleFilters() {
      this.showFilters = !this.showFilters;
      console.log(
        "RecipesGrid: toggle filtros",
        this.showFilters ? "mostrados" : "ocultados"
      );
    },
    initFilters() {
      // Reset filtros e inicializar con valores correctos
      this.filters = {
        quickMeal: false,
        mediumTime: false,
        longTime: false,
        vegetarian: false,
        vegan: false,
        difficulty: "",
        nationality: "",
      };

      this.filteredRecipes = [];
      this.originalRecipes = [...this.recetasFiltradas];
      this.originalSearchResults = [...this.recetasFiltradas]; // También inicializar resultados de búsqueda originales
      this.searchResults = [...this.recetasFiltradas]; // También inicializar searchResults
      this.filteredCount = this.recetasFiltradas.length;
      this.extractNationalities();
      console.log(
        "RecipesGrid: filtros inicializados, originalSearchResults establecido",
        this.originalSearchResults.length
      );
    },
    extractNationalities() {
      // Extraer todas las nacionalidades únicas de las recetas
      const nationalities = new Set();
      this.originalRecipes.forEach((recipe) => {
        if (recipe.nacionalidad) {
          nationalities.add(recipe.nacionalidad);
        }
      });
      this.availableNationalities = [...nationalities].sort();
      console.log(
        "RecipesGrid: nacionalidades extraídas",
        this.availableNationalities
      );
    },
    resetFilters() {
      // Resetear todos los filtros
      this.filters = {
        quickMeal: false,
        mediumTime: false,
        longTime: false,
        vegetarian: false,
        vegan: false,
        difficulty: "",
        nationality: "",
      }; // Si estamos en contexto de búsqueda, restaurar los resultados ORIGINALES de búsqueda
      // De lo contrario, restaurar todas las recetas
      if (this.wasSearching && this.originalSearchResults.length > 0) {
        console.log(
          "Filtros reseteados, restaurando resultados ORIGINALES de búsqueda"
        );
        this.filteredRecipes = [...this.originalSearchResults];
        this.searchResults = [...this.originalSearchResults]; // Restaurar searchResults a su valor original
        this.filteredCount = this.originalSearchResults.length;

        // Forzar una copia profunda para asegurar que se detecten los cambios
        const copiaResultados = JSON.parse(
          JSON.stringify(this.originalSearchResults)
        );
        this.$emit("filtered-recipes", copiaResultados, false, true);
      } else {
        console.log("Filtros reseteados, restaurando todas las recetas");
        this.filteredRecipes = [...this.originalRecipes];
        this.searchResults = [...this.originalRecipes]; // Restaurar searchResults a su valor original
        this.filteredCount = this.originalRecipes.length;

        // Forzar una copia profunda para asegurar que se detecten los cambios
        const copiaOriginal = JSON.parse(JSON.stringify(this.originalRecipes));
        this.$emit("filtered-recipes", copiaOriginal, false, false);
      }
    },
    setDifficulty(difficulty) {
      const previousDifficulty = this.filters.difficulty;

      // Toggle: si ya está seleccionado, deseleccionar
      if (this.filters.difficulty === difficulty) {
        console.log("RecipesGrid: deseleccionando dificultad", difficulty);
        this.filters.difficulty = "";
      } else {
        console.log("RecipesGrid: seleccionando dificultad", difficulty);
        this.filters.difficulty = difficulty;
      }

      // Aplicar filtros solo si hubo un cambio
      if (previousDifficulty !== this.filters.difficulty) {
        this.applyFilters();
      }
    },
    handleCheckboxChange(filterName) {
      console.log(
        `RecipesGrid: checkbox ${filterName} cambiado a ${this.filters[filterName]}`
      );
      this.applyFilters();
    },

    handleSelectChange(filterName) {
      console.log(
        `RecipesGrid: select ${filterName} cambiado a "${this.filters[filterName]}"`
      );
      this.applyFilters();
    },
    applyFilters() {
      // Guardar estado anterior de filtros para comparación
      const prevActiveFiltersCount = this.activeFiltersCount;

      // Verificar si hay algún filtro activo actualmente
      const anyFilterActive =
        this.filters.quickMeal ||
        this.filters.mediumTime ||
        this.filters.longTime ||
        this.filters.vegetarian ||
        this.filters.vegan ||
        this.filters.difficulty !== "" ||
        this.filters.nationality !== ""; // Log del estado antes de aplicar filtros para depuración
      console.log(
        "RecipesGrid antes de aplicar filtros: originalRecipes:",
        this.originalRecipes.length,
        "originalSearchResults:",
        this.originalSearchResults.length,
        "searchResults:",
        this.searchResults.length,
        "wasSearching:",
        this.wasSearching
      );

      // Si no hay filtros activos, mantener el contexto adecuado
      if (!anyFilterActive) {
        // Si venimos de una búsqueda, volvemos a mostrar los resultados ORIGINALES de la búsqueda
        if (this.wasSearching && this.originalSearchResults.length > 0) {
          console.log(
            "No hay filtros activos, regresando a los resultados ORIGINALES de búsqueda",
            this.originalSearchResults.length
          );
          this.filteredCount = this.originalSearchResults.length;
          this.filteredRecipes = [...this.originalSearchResults];
          this.searchResults = [...this.originalSearchResults]; // Restaurar searchResults a su valor original

          // Forzar una copia profunda para asegurar que se detecten los cambios en Vue
          const copiaResultados = JSON.parse(
            JSON.stringify(this.originalSearchResults)
          );

          // Emitir con un valor especial para indicar que regresamos a resultados de búsqueda
          this.$emit("filtered-recipes", copiaResultados, false, true); // false=no hay filtros, true=es resultado de búsqueda
        } else {
          console.log("No hay filtros activos, mostrando todas las recetas");
          this.filteredCount = this.originalRecipes.length;
          this.filteredRecipes = [...this.originalRecipes];
          this.searchResults = [...this.originalRecipes]; // Restaurar searchResults a su valor original

          const copiaOriginal = JSON.parse(
            JSON.stringify(this.originalRecipes)
          );

          this.$emit("filtered-recipes", copiaOriginal, false, false); // false=no hay filtros, false=no es resultado de búsqueda
        }
        return;
      } // Si hay filtros activos, aplicarlos a la colección adecuada
      // Usamos los resultados ORIGINALES de búsqueda si estamos en contexto de búsqueda, de lo contrario usamos todas las recetas
      let filtered = this.wasSearching
        ? [...this.originalSearchResults]
        : [...this.originalRecipes];
      if (
        this.filters.quickMeal ||
        this.filters.mediumTime ||
        this.filters.longTime
      ) {
        const timeFiltered = [];

        // Aplicar cada filtro de tiempo individualmente y unir resultados
        if (this.filters.quickMeal) {
          const quickRecipes = filtered.filter((recipe) => {
            const duration = this.getRecipeDuration(recipe);
            return duration < 30;
          });
          timeFiltered.push(...quickRecipes);
          console.log(
            "RecipesGrid: filtro rápido aplicado",
            quickRecipes.length
          );
        }

        if (this.filters.mediumTime) {
          const mediumRecipes = filtered.filter((recipe) => {
            const duration = this.getRecipeDuration(recipe);
            return duration >= 30 && duration <= 60;
          });
          timeFiltered.push(...mediumRecipes);
          console.log(
            "RecipesGrid: filtro medio aplicado",
            mediumRecipes.length
          );
        }

        if (this.filters.longTime) {
          const longRecipes = filtered.filter((recipe) => {
            const duration = this.getRecipeDuration(recipe);
            return duration > 60;
          });
          timeFiltered.push(...longRecipes);
          console.log("RecipesGrid: filtro largo aplicado", longRecipes.length);
        }

        // Eliminar duplicados usando un objeto para mantener solo uno por ID
        const uniqueRecipes = {};
        timeFiltered.forEach((recipe) => {
          uniqueRecipes[recipe.id] = recipe;
        });
        filtered = Object.values(uniqueRecipes);
        console.log(
          "RecipesGrid: filtro de tiempo aplicado, resultados:",
          filtered.length
        );
      }

      // Filtrar por tipo de dieta
      if (this.filters.vegetarian) {
        filtered = filtered.filter((recipe) => recipe.vegetariana);
      }

      if (this.filters.vegan) {
        filtered = filtered.filter((recipe) => recipe.vegana);
      }

      // Filtrar por dificultad
      if (this.filters.difficulty) {
        filtered = filtered.filter(
          (recipe) => recipe.dificultad === this.filters.difficulty
        );
      }

      // Filtrar por nacionalidad
      if (this.filters.nationality) {
        filtered = filtered.filter(
          (recipe) => recipe.nacionalidad === this.filters.nationality
        );
      } // Guardar los resultados filtrados
      this.filteredRecipes = filtered;
      this.filteredCount = filtered.length;

      console.log(
        "RecipesGrid: se aplicaron filtros, resultados:",
        filtered.length
      );

      // Verificar si realmente hay resultados después de filtrar
      if (filtered.length === 0 && this.originalRecipes.length > 0) {
        console.warn(
          "RecipesGrid: los filtros no devolvieron resultados, mostrando mensaje"
        );
      }

      const copiaFiltrada = JSON.parse(JSON.stringify(filtered));

      this.$emit("filtered-recipes", copiaFiltrada, true, this.wasSearching);
    },

    applyAndCommitFilters() {
      console.log("RecipesGrid: aplicando y confirmando filtros");
      this.applyFilters();
      this.showFilters = false; // Cerrar el panel de filtros después de aplicar
    },
    getRecipeDuration(recipe) {
      if (!recipe.duracion) return 0;

      const durationStr = recipe.duracion.toLowerCase();
      let totalMinutes = 0;

      // Extraer horas si existen (patrón: "X hora(s)")
      const hoursMatch = durationStr.match(/(\d+)\s*hora/);
      if (hoursMatch) {
        const hours = parseInt(hoursMatch[1], 10);
        totalMinutes += hours * 60;
      }

      // Extraer minutos si existen (patrón: "X minuto(s)")
      const minutesMatch = durationStr.match(/(\d+)\s*minuto/);
      if (minutesMatch) {
        const minutes = parseInt(minutesMatch[1], 10);
        totalMinutes += minutes;
      }

      return totalMinutes;
    },
  },
};
</script>

<style scoped>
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

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2.5rem;
  flex-wrap: wrap;
  gap: 16px;
}

.section-title {
  font-size: 2.25rem;
  font-weight: 700;
  color: #2a2a2a;
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 0;
}

.section-title .results-count {
  color: #ff9f1c;
  font-size: 2.5rem;
}

/* Estilos para el contenedor de filtros */
.filters-container {
  position: relative;
}

.filter-toggle-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: #fff;
  border: 1px solid #e2e2e2;
  border-radius: 8px;
  padding: 10px 16px;
  font-weight: 600;
  font-size: 0.95rem;
  color: #555;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-toggle-btn:hover,
.filter-toggle-btn.active {
  border-color: #ff9f1c;
  color: #ff9f1c;
  background-color: rgba(255, 159, 28, 0.05);
}

.filter-toggle-btn svg {
  transition: transform 0.3s ease;
}

.filter-toggle-btn.active svg {
  transform: rotate(180deg);
}

/* Premium locked styles */
.premium-locked {
  opacity: 0.7;
  cursor: not-allowed !important;
  position: relative;
}

.premium-locked:hover {
  border-color: #ff9f1c !important;
  color: #ff9f1c !important;
  background-color: rgba(255, 159, 28, 0.05) !important;
}

.premium-lock-icon {
  color: #999;
  margin-left: 4px;
}

.premium-locked:hover .premium-lock-icon {
  color: #ff9f1c;
}

.active-filters-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #ff9f1c;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  font-size: 0.75rem;
  font-weight: bold;
  margin-left: 6px;
}

/* Estilos para el panel de filtros */
.filters-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 320px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  z-index: 100;
  overflow: hidden;
}

.filters-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #f0f0f0;
}

.filters-header h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
  color: #2a2a2a;
}

.reset-filters-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  color: #888;
  font-size: 0.85rem;
  cursor: pointer;
  padding: 5px 8px;
  border-radius: 4px;
  transition: all 0.2s ease;
}

.reset-filters-btn:hover {
  background: #f5f5f5;
  color: #555;
}

.filters-body {
  padding: 16px 20px;
  max-height: 400px;
  overflow-y: auto;
}

.filter-group {
  margin-bottom: 20px;
}

.filter-group:last-child {
  margin-bottom: 0;
}

.filter-group > label {
  display: block;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
  font-size: 0.95rem;
}

.filter-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.filter-option {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.9rem;
  color: #444;
  cursor: pointer;
}

.filter-option input[type="checkbox"] {
  width: 18px;
  height: 18px;
  accent-color: #ff9f1c;
  cursor: pointer;
}

/* Estilo para los botones de dificultad */
.difficulty-options {
  display: flex;
  gap: 8px;
}

.difficulty-btn {
  flex: 1;
  padding: 8px 0;
  background: #f5f5f5;
  border: 1px solid #e2e2e2;
  border-radius: 6px;
  font-size: 0.9rem;
  color: #555;
  cursor: pointer;
  transition: all 0.2s ease;
}

.difficulty-btn:hover {
  background: #eee;
}

.difficulty-btn.active {
  background: #ff9f1c;
  color: white;
  border-color: #ff9f1c;
}

/* Estilo para el select de nacionalidad */
.nationality-select {
  width: 100%;
  padding: 10px;
  border: 1px solid #e2e2e2;
  border-radius: 6px;
  background: white;
  color: #444;
  font-size: 0.95rem;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 10px center;
  background-size: 14px;
}

.nationality-select:focus {
  border-color: #ff9f1c;
  outline: none;
}

/* Footer de filtros */
.filters-footer {
  padding: 16px 20px;
  border-top: 1px solid #f0f0f0;
  text-align: right;
}

.apply-filters-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: #ff9f1c;
  border: none;
  border-radius: 6px;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.apply-filters-btn:hover {
  background: #e78c0e;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 159, 28, 0.2);
}

.apply-filters-btn:active {
  transform: translateY(0);
}

/* Animación de despliegue */
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.2s ease-in;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}

.recipes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
}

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
  .section-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .filters-dropdown {
    width: 100%;
    left: 0;
    right: auto;
  }

  .filter-toggle-btn {
    width: 100%;
    justify-content: space-between;
  }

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
