<template>
  <section class="top-rated-section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title"><span>⭐</span> Las mejor calificadas</h2>
        <router-link to="/top-recipes" class="view-all">
          Ver todas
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
        </router-link>
      </div>

      <div class="recipes-scroller">
        <RecipeCard
          v-for="recipe in recipes"
          :key="recipe.id"
          :recipe="recipe"
          show-rating
        />
      </div>
    </div>
  </section>
</template>

<script>
import RecipeCard from "../RecipeCard.vue";

export default {
  name: "TopRatedRecipes",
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
.top-rated-section {
  padding: 80px 0;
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
  margin-bottom: 2rem;
}

.section-title {
  font-size: 2.25rem;
  display: flex;
  align-items: center;
  gap: 12px;
}

.view-all {
  color: var(--primary);
  font-weight: 600;
  text-decoration: none;
  transition: var(--transition);
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.05rem;
}

.view-all:hover {
  color: var(--primary-dark);
  transform: translateX(3px);
}

.view-all svg {
  transition: var(--transition);
}

.view-all:hover svg {
  transform: translateX(3px);
}

.recipes-scroller {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 25px;
}

@media (max-width: 768px) {
  .top-rated-section {
    padding: 60px 0;
  }

  .section-title {
    font-size: 1.75rem;
  }

  .recipes-scroller {
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 20px;
  }

  .section-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .view-all {
    margin-bottom: 1rem;
  }
}
</style>
