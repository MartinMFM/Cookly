<template>
  <article class="budget-recipe-card">
    <router-link :to="`/receta/${recipe.id}`" class="recipe-link">
      <div class="recipe-image">
        <img :src="recipe.imagen" :alt="recipe.nombre" />
        <div class="budget-badge">💰 Económica</div>
      </div>

      <div class="recipe-content">
        <h3 class="recipe-title">{{ recipe.nombre }}</h3>

        <div class="recipe-meta">
          <span class="recipe-time"> ⏱️ {{ recipe.duracion }} </span>
          <span class="recipe-difficulty">
            {{ recipe.dificultad }}
          </span>
        </div>

        <p class="recipe-description">
          {{ recipe.ingredientes.length }} ingredientes principales
        </p>
      </div>
    </router-link>
  </article>
</template>

<script>
export default {
  name: "BudgetRecipeCard",
  props: {
    recipe: {
      type: Object,
      required: true,
    },
  },
};
</script>

<style scoped>
.budget-recipe-card {
  background: linear-gradient(
    135deg,
    rgba(255, 249, 240, 0.95) 0%,
    rgba(255, 243, 230, 0.9) 100%
  );
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: var(--transition);
}

.budget-recipe-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.recipe-link {
  text-decoration: none;
  color: inherit;
  display: block;
  height: 100%;
}

.recipe-image {
  position: relative;
  height: 180px;
  overflow: hidden;
}

.recipe-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.budget-recipe-card:hover .recipe-image img {
  transform: scale(1.05);
}

.budget-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(0, 128, 0, 0.9);
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
}

.recipe-content {
  padding: 15px;
}

.recipe-title {
  font-size: 1.1rem;
  margin-bottom: 10px;
  color: var(--text-dark);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.recipe-meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  color: var(--text-light);
  margin-bottom: 10px;
}

.recipe-description {
  font-size: 0.9rem;
  color: var(--text-medium);
  margin-top: 5px;
}

@media (max-width: 768px) {
  .recipe-image {
    height: 150px;
  }

  .recipe-content {
    padding: 12px;
  }
}
</style>
