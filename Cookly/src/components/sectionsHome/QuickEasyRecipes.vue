<template>
  <section class="quick-section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Fáciles y Rápidas</h2>
        <router-link to="/faciles-rapidas" class="view-all">
          Ver todas
        </router-link>
      </div>
      <div class="recipes-grid">
        <RecipeCard
          v-for="recipe in recipes"
          :key="recipe.id"
          :recipe="recipe"
          show-time
        />
      </div>
    </div>
  </section>
</template>

<script>
import RecipeCard from "../RecipeCard.vue";

export default {
  name: "QuickEasyRecipes",
  components: { RecipeCard },
  props: {
    recipes: {
      type: Array,
      required: true,
    },
  },
};
</script>

<style scoped>
.quick-section {
  padding: 60px 0;
  background: linear-gradient(
    135deg,
    rgba(255, 249, 240, 0.95) 0%,
    rgba(255, 243, 230, 0.9) 100%
  );
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.section-title {
  font-size: 2rem;
}

.view-all {
  color: var(--primary);
  font-weight: 600;
  text-decoration: none;
  transition: var(--transition);
}

.view-all:hover {
  color: var(--primary-dark);
  text-decoration: underline;
}

.recipes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 25px;
}

@media (max-width: 768px) {
  .quick-section {
    padding: 40px 0;
  }

  .section-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }

  .recipes-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  }
}
</style>
