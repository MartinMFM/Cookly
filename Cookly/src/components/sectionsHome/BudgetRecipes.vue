<template>
  <section class="budget-section">
    <div class="container">
      <h2 class="section-title">Recetas Económicas</h2>
      <p class="section-subtitle">
        Deliciosas opciones low-cost para cualquier ocasión
      </p>

      <div class="recipes-grid">
        <BudgetRecipeCard
          v-for="recipe in recipes"
          :key="recipe.id"
          :recipe="recipe"
        />
      </div>

      <router-link to="/recetas-economicas" class="view-all-button">
        Ver más recetas económicas
      </router-link>
    </div>
  </section>
</template>

<script>
import BudgetRecipeCard from "./BudgetRecipeCard.vue";

export default {
  name: "BudgetRecipes",
  components: { BudgetRecipeCard },
  props: {
    recipes: {
      type: Array,
      required: true,
    },
  },
};
</script>

<style scoped>
.budget-section {
  padding: 60px 0;
  background: linear-gradient(
    135deg,
    rgba(255, 249, 240, 0.95) 0%,
    rgba(255, 243, 230, 0.9) 100%
  );
}

.section-title {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.section-subtitle {
  color: var(--text-light);
  margin-bottom: 2rem;
}

.recipes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 25px;
  margin-bottom: 30px;
}

.view-all-button {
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

.view-all-button:hover {
  background: var(--primary);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 159, 28, 0.2);
}

@media (max-width: 768px) {
  .budget-section {
    padding: 40px 0;
  }

  .recipes-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  }

  .view-all-button {
    width: 100%;
  }
}
</style>
