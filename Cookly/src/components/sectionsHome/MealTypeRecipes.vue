<template>
  <section class="mealtype-section">
    <div class="container">
      <h2 class="section-title">Por Tipo de Comida</h2>
      <div class="mealtype-tabs">
        <button
          v-for="tab in tabs"
          :key="tab.tipo"
          @click="activeTab = tab.tipo"
          :class="{ active: activeTab === tab.tipo }"
          class="tab-button"
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="tab-content">
        <div
          v-for="tab in tabs"
          :key="tab.tipo"
          v-show="activeTab === tab.tipo"
        >
          <div class="recipes-grid">
            <RecipeCard
              v-for="recipe in tab.recetas"
              :key="recipe.id"
              :recipe="recipe"
            />
          </div>
          <router-link
            :to="`/tipo-comida/${tab.tipo.toLowerCase()}`"
            class="view-all"
          >
            Ver todas las recetas de {{ tab.label.toLowerCase() }}
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import RecipeCard from "../RecipeCard.vue";

export default {
  name: "MealTypeRecipes",
  components: { RecipeCard },
  props: {
    recipes: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      activeTab: null,
    };
  },
  computed: {
    tabs() {
      return this.recipes.map((group) => ({
        tipo: group.tipo,
        label: this.formatLabel(group.tipo),
        recetas: group.recetas,
      }));
    },
  },
  created() {
    if (this.recipes.length > 0) {
      this.activeTab = this.recipes[0].tipo;
    }
  },
  watch: {
    recipes: {
      immediate: true,
      handler(newRecipes) {
        if (newRecipes.length > 0 && !this.activeTab) {
          this.activeTab = newRecipes[0].tipo; // Selecciona la primera pestaña si no hay una activa
        }
      },
    },
  },
  methods: {
    formatLabel(tipo) {
      const labels = {
        Principal: "Platos Principales",
        Entrante: "Entrantes",
        Postre: "Postres",
        Acompañamiento: "Acompañamientos",
      };
      return labels[tipo] || tipo;
    },
  },
};
</script>

<style scoped>
.mealtype-section {
  padding: 60px 0;
  background: linear-gradient(
    135deg,
    rgba(255, 249, 240, 0.95) 0%,
    rgba(255, 243, 230, 0.9) 100%
  );
}

.mealtype-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
  overflow-x: auto;
  padding-bottom: 10px;
}

.tab-button {
  padding: 10px 20px;
  background: var(--gray-light);
  border: none;
  border-radius: 30px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: var(--transition);
}

.tab-button:hover {
  background: #e0e0e0;
}

.tab-button.active {
  background: var(--primary);
  color: white;
}

.recipes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.view-all {
  display: inline-block;
  color: var(--primary);
  font-weight: 600;
  text-decoration: none;
  transition: var(--transition);
}

.view-all:hover {
  color: var(--primary-dark);
  text-decoration: underline;
}

@media (max-width: 768px) {
  .mealtype-section {
    padding: 40px 0;
  }

  .mealtype-tabs {
    gap: 8px;
  }

  .tab-button {
    padding: 8px 16px;
    font-size: 0.9rem;
  }
}
</style>
