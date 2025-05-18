<template>
  <section class="nationality-section" id="recetas-nacionalidad">
    <div class="container">
      <h2 class="section-title">Recetas por Nacionalidad</h2>
      <div class="nationality-grid">
        <div
          v-for="group in recipes"
          :key="group.nacionalidad"
          class="nationality-group"
        >
          <h3 class="nationality-title">{{ group.nacionalidad }}</h3>
          <div class="recipes-scroller">
            <RecipeCard
              v-for="recipe in group.recetas"
              :key="recipe.id"
              :recipe="recipe"
            />
          </div>
          <router-link
            :to="`/nacionalidad/${group.nacionalidad.toLowerCase()}`"
            class="view-all"
          >
            Ver todas las recetas {{ group.nacionalidad }}
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import RecipeCard from "../RecipeCard.vue";

export default {
  name: "NationalityRecipes",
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
.nationality-section {
  padding: 60px 0;
  background: linear-gradient(
    135deg,
    rgba(255, 249, 240, 0.95) 0%,
    rgba(255, 243, 230, 0.9) 100%
  );
}

.nationality-grid {
  display: grid;
  gap: 40px;
}

.nationality-group {
  border-bottom: 1px solid #eee;
  padding-bottom: 30px;
}

.nationality-title {
  font-size: 1.5rem;
  margin-bottom: 20px;
  color: var(--text-dark);
}

.recipes-scroller {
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
  .nationality-section {
    padding: 40px 0;
  }

  .recipes-scroller {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }
}
</style>
