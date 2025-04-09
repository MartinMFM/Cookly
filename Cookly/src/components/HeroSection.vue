<template>
  <section class="hero">
    <div class="hero-background">
      <div class="hero-overlay"></div>
      <div class="hero-pattern"></div>
      <img
        src="https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80"
        alt="Ingredientes frescos"
        class="hero-bg-image"
        loading="lazy"
      />
    </div>

    <div class="container hero-container">
      <div class="hero-content">
        <div class="hero-badge">
          <span>✨ Más de 1 millón de recetas creadas</span>
        </div>

        <h1 class="hero-title">
          <span class="hero-title-line">Descubre el placer de</span>
          <span class="hero-title-line highlight"
            >cocinar con lo que tienes</span
          >
        </h1>

        <p class="hero-subtitle">
          Transforma ingredientes simples en experiencias culinarias
          extraordinarias con nuestro buscador de recetas personalizadas.
        </p>

        <RecipeSearch
          @search="handleSearch"
          @show-all="mostrandoTodas = true"
        />

        <button
          class="btn-ver-todas"
          @click="mostrarTodasLasRecetas"
          v-if="!mostrandoTodas"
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
            <path d="M3 3h18v18H3z"></path>
            <path d="M7 7h10"></path>
            <path d="M7 12h10"></path>
            <path d="M7 17h10"></path>
          </svg>
          Ver todas las recetas
        </button>
      </div>

      <div class="hero-image-container">
        <div class="hero-image">
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1160&q=80"
            alt="Delicioso plato preparado"
            class="main-image"
            loading="lazy"
          />

          <div class="image-overlay"></div>

          <div class="recipe-count">
            <div class="count-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
                ></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </div>
            <div class="count-content">
              <span class="count-number">{{ totalRecetas }}+</span>
              <span class="count-label">Recetas disponibles</span>
            </div>
          </div>

          <div class="featured-tags">
            <span class="featured-tag">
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
              Popular
            </span>
            <span class="featured-tag">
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
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              Facil
            </span>
            <span class="featured-tag">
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
              20 min
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="hero-scroll-indicator">
      <span>Explora más</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <polyline points="7 13 12 18 17 13"></polyline>
        <polyline points="7 6 12 11 17 6"></polyline>
      </svg>
    </div>
  </section>
</template>

<script>
import RecipeSearch from "./RecipeSearch.vue";

export default {
  name: "HeroSection",
  components: {
    RecipeSearch,
  },
  props: {
    totalRecetas: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
      mostrandoTodas: true,
    };
  },
  methods: {
    mostrarTodasLasRecetas() {
      this.mostrandoTodas = true;
      this.$emit("show-all");
    },
    handleSearch(recetas) {
      this.mostrandoTodas = false;
      this.$emit("search", recetas);
    },
  },
};
</script>

<style scoped>
.hero {
  position: relative;
  padding: 50px 0 120px;
  overflow: hidden;
  color: #2a2a2a;
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    135deg,
    rgba(255, 249, 240, 0.95) 0%,
    rgba(255, 243, 230, 0.9) 100%
  );
  z-index: 1;
}

.hero-pattern {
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
  z-index: 1;
}

.hero-bg-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
  opacity: 0.15;
}

.hero-container {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
  z-index: 2;
}

.hero-content {
  max-width: 580px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(255, 159, 28, 0.2);
  border-radius: 50px;
  padding: 8px 16px;
  margin-bottom: 24px;
  font-size: 14px;
  font-weight: 500;
  color: #ff9f1c;
  box-shadow: 0 4px 15px rgba(255, 159, 28, 0.08);
}

.hero-title {
  font-size: 56px;
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 24px;
  color: #2a2a2a;
}

.hero-title-line {
  display: block;
}

.hero-title .highlight {
  color: #ff9f1c;
  position: relative;
  display: inline-block;
}

.hero-title .highlight::after {
  content: "";
  position: absolute;
  bottom: 8px;
  left: 0;
  width: 100%;
  height: 12px;
  background: rgba(255, 159, 28, 0.25);
  z-index: -1;
  border-radius: 4px;
}

.hero-subtitle {
  font-size: 18px;
  line-height: 1.6;
  color: #5a5a5a;
  margin-bottom: 32px;
  max-width: 90%;
}

.btn-ver-todas {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: transparent;
  border: 1px solid #ff9f1c;
  border-radius: 8px;
  color: #ff9f1c;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 16px;
}

.btn-ver-todas:hover {
  background: rgba(255, 159, 28, 0.1);
  transform: translateY(-1px);
}

.btn-ver-todas:active {
  transform: translateY(0);
}

.btn-ver-todas svg {
  transition: transform 0.3s ease;
}

.btn-ver-todas:hover svg {
  transform: scale(1.1);
}

.hero-image-container {
  position: relative;
  perspective: 1000px;
}

.hero-image {
  position: relative;
  height: 550px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
  transform-style: preserve-3d;
}

.hero-image::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 0.4) 100%
  );
  z-index: 1;
}

.main-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.hero-image:hover .main-image {
  transform: scale(1.03);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    135deg,
    rgba(255, 159, 28, 0.15) 0%,
    rgba(255, 159, 28, 0) 100%
  );
  z-index: 1;
}

.recipe-count {
  position: absolute;
  top: 24px;
  right: 24px;
  background: white;
  border-radius: 12px;
  padding: 14px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  z-index: 2;
}

.count-icon {
  width: 36px;
  height: 36px;
  background: #ff9f1c;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.count-icon svg {
  width: 18px;
  height: 18px;
}

.count-content {
  display: flex;
  flex-direction: column;
}

.count-number {
  font-size: 18px;
  font-weight: 700;
  color: #2a2a2a;
  line-height: 1;
}

.count-label {
  font-size: 12px;
  color: #8a8a8a;
  margin-top: 4px;
}

.featured-tags {
  position: absolute;
  bottom: 24px;
  left: 24px;
  display: flex;
  gap: 8px;
  z-index: 2;
}

.featured-tag {
  background: rgba(255, 255, 255, 0.9);
  padding: 8px 14px;
  border-radius: 50px;
  font-size: 13px;
  font-weight: 600;
  color: #2a2a2a;
  display: flex;
  align-items: center;
  gap: 6px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(4px);
}

.hero-scroll-indicator {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #8a8a8a;
  font-size: 14px;
  z-index: 2;
  animation: bounce 2s infinite;
}

.hero-scroll-indicator svg {
  color: #ff9f1c;
}

@keyframes bounce {
  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translateY(0) translateX(-50%);
  }
  40% {
    transform: translateY(-10px) translateX(-50%);
  }
  60% {
    transform: translateY(-5px) translateX(-50%);
  }
}

@media (max-width: 1200px) {
  .hero-title {
    font-size: 48px;
  }

  .hero-container {
    gap: 40px;
  }
}

@media (max-width: 992px) {
  .hero {
    padding: 80px 0;
  }

  .hero-container {
    grid-template-columns: 1fr;
  }

  .hero-content {
    max-width: 100%;
    text-align: center;
  }

  .hero-subtitle {
    max-width: 100%;
    margin-left: auto;
    margin-right: auto;
  }

  .hero-image-container {
    max-width: 600px;
    margin: 40px auto 0;
  }
}

@media (max-width: 768px) {
  .hero {
    padding: 60px 0 100px;
  }

  .hero-title {
    font-size: 36px;
  }

  .hero-subtitle {
    font-size: 16px;
  }

  .hero-image {
    height: 400px;
  }
}

@media (max-width: 576px) {
  .hero {
    padding: 50px 0 80px;
  }

  .hero-title {
    font-size: 32px;
  }

  .hero-badge {
    font-size: 12px;
  }

  .recipe-count {
    padding: 10px;
  }

  .count-icon {
    width: 30px;
    height: 30px;
  }

  .count-number {
    font-size: 16px;
  }
}
</style>
