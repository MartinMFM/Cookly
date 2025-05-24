<template>
  <div class="recipe-card">
    <div class="recipe-image-container">
      <div
        class="recipe-image"
        :style="{ backgroundImage: `url(${recipe.imagen})` }"
      >
        <div class="recipe-badges">
          <span class="badge-time">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            {{ recipe.duracion }}
          </span>
          <span class="badge-rating">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polygon
                points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
              ></polygon>
            </svg>
            {{ recipe.valoracion }}
          </span>
        </div>
      </div>
    </div>

    <div class="recipe-content">
      <div class="recipe-header">
        <h3 class="recipe-title">{{ recipe.nombre }}</h3>
        <span class="recipe-difficulty">
          {{ recipe.dificultad }}
        </span>
      </div>

      <div class="recipe-ingredients">
        <h4>Ingredientes principales:</h4>
        <ul>
          <li
            v-for="(ingredient, index) in recipe.ingredientes.slice(0, 3)"
            :key="index"
          >
            {{ ingredient.nombre }} ({{ ingredient.cantidad }})
          </li>
        </ul>
      </div>

      <button
        class="view-recipe-btn"
        @click="$router.push(`/receta/${recipe.id}`)"
      >
        Ver receta completa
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
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "RecipeCard",
  props: {
    recipe: {
      type: Object,
      required: true,
    },
  },
};
</script>

<style scoped>
.recipe-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  display: flex;
  flex-direction: column;
  height: 100%;
}

.recipe-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
}

.recipe-image-container {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.recipe-image {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  transition: transform 0.5s ease;
}

.recipe-card:hover .recipe-image {
  transform: scale(1.05);
}

.recipe-badges {
  position: absolute;
  top: 15px;
  right: 15px;
  display: flex;
  align-items: end;
  flex-direction: column;
  gap: 8px;
  min-width: 100px;
}

.badge-time,
.badge-rating {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 10px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 50px;
  font-size: 12px;
  font-weight: 600;
  color: #4a4a4a;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(4px);
}

.badge-time svg,
.badge-rating svg {
  color: #ff9f1c;
  flex-shrink: 0;
}

.recipe-content {
  padding: 24px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.recipe-header {
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.recipe-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #2a2a2a;
  margin: 0;
  flex: 1;
}

.recipe-difficulty {
  font-size: 0.75rem;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 4px;
  background: #f5f5f5;
  color: #6a6a6a;
  text-transform: capitalize;
}

.recipe-ingredients {
  margin-bottom: 20px;
}

.recipe-ingredients h4 {
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 10px;
  color: #4a4a4a;
}

.recipe-ingredients ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.recipe-ingredients li {
  font-size: 0.8125rem;
  color: #6a6a6a;
  margin-bottom: 6px;
  padding-left: 16px;
  position: relative;
  line-height: 1.5;
}

.recipe-ingredients li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.5em;
  width: 6px;
  height: 6px;
  background: #ff9f1c;
  border-radius: 50%;
}

.view-recipe-btn {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  background: #ff9f1c;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.view-recipe-btn:hover {
  background: #e78c0e;
  transform: translateY(-2px);
}

.view-recipe-btn svg {
  transition: transform 0.3s ease;
}

.view-recipe-btn:hover svg {
  transform: translateX(3px);
}
</style>
