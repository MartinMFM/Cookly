<template>
  <div class="recipes-section">
    <div class="container">
      <h2 class="section-title">
        <span class="results-count">{{ recetasFiltradas.length }}</span>
        {{ mostrandoTodas ? "Todas las recetas" : "Recetas encontradas" }}
      </h2>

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

.section-title {
  font-size: 2.25rem;
  font-weight: 700;
  margin-bottom: 2.5rem;
  color: #2a2a2a;
  display: flex;
  align-items: center;
  gap: 12px;
}

.section-title .results-count {
  color: #ff9f1c;
  font-size: 2.5rem;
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

@media (max-width: 768px) {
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
