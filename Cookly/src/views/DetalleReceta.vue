<template>
  <div class="recipe-detail-container">
    <!-- Header con navegación -->
    <header class="recipe-header">
      <nav class="recipe-nav">
        <button class="back-button" @click="$router.go(-1)">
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
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <span>Volver al listado</span>
        </button>
      </nav>

      <!-- Información principal de la receta -->
      <div class="recipe-hero">
        <div class="recipe-meta-container">
          <div class="recipe-badge">{{ receta.nacionalidad }}</div>
          <h1 class="recipe-title">{{ receta.nombre }}</h1>

          <div class="recipe-meta-grid">
            <div class="meta-item">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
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
              <div>
                <span class="meta-label">Tiempo</span>
                <span class="meta-value">{{ receta.duracion }}</span>
              </div>
            </div>

            <div class="meta-item">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                ></path>
              </svg>
              <div>
                <span class="meta-label">Dificultad</span>
                <span class="meta-value">{{ receta.dificultad }}</span>
              </div>
            </div>

            <div class="meta-item">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"
                ></path>
                <line x1="7" y1="7" x2="7.01" y2="7"></line>
              </svg>
              <div>
                <span class="meta-label">Valoración</span>
                <span class="meta-value">{{ receta.valoracion }}/5</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Imagen como fondo del hero -->
        <div class="recipe-image-container">
          <img :src="receta.imagen" :alt="receta.nombre" class="recipe-image" />
        </div>
      </div>
    </header>

    <!-- Contenido principal -->
    <main class="recipe-content">
      <div class="recipe-columns">
        <!-- Columna de ingredientes -->
        <section class="ingredients-section">
          <div class="section-header">
            <h2 class="section-title">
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
                  d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2 2V6l-3-4z"
                ></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              Ingredientes
            </h2>
            <p class="serving-size">
              Para {{ receta.porciones || "4" }} personas
            </p>
          </div>

          <div class="ingredients-table">
            <div class="table-header">
              <div class="header-cell quantity">Cantidad</div>
              <div class="header-cell ingredient">Ingrediente</div>
            </div>
            <div class="table-body">
              <div
                v-for="(ingredient, index) in receta.ingredientes"
                :key="index"
                class="table-row"
              >
                <div class="cell quantity">{{ ingredient.cantidad }}</div>
                <div class="cell ingredient">{{ ingredient.nombre }}</div>
              </div>
            </div>
          </div>

          <button class="save-recipe-button" @click="handleSaveRecipe">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
              ></path>
            </svg>
            {{ userIsPremium ? "Guardar receta" : "Guardar receta (Premium)" }}
          </button>
        </section>

        <!-- Columna de instrucciones -->
        <section class="instructions-section">
          <div class="section-header">
            <h2 class="section-title">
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
                  d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2 2V8z"
                ></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
              Preparación
            </h2>
          </div>

          <div class="steps-container">
            <div
              v-for="(step, index) in receta.pasos"
              :key="index"
              class="step-card"
              :style="{ '--delay': index * 0.1 + 's' }"
            >
              <div class="step-header">
                <div class="step-number">{{ index + 1 }}</div>
                <h3 class="step-title">Paso {{ index + 1 }}</h3>
              </div>
              <div class="step-content">
                <p
                  v-for="(point, pointIndex) in getPointsFromStep(step)"
                  :key="pointIndex"
                  class="step-text"
                >
                  {{ point }}
                </p>
              </div>
            </div>
          </div>

          <div class="recipe-notes">
            <h3 class="notes-title">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 20h9"></path>
                <path
                  d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"
                ></path>
              </svg>
              Notas del chef
            </h3>
            <p class="notes-content">
              Puedes añadir un toque de limón al final para realzar los sabores.
              Sirve caliente.
            </p>
          </div>
        </section>
      </div>
      <!-- Sección de videos - NUEVA ESTRUCTURA -->
      <section
        class="video-gallery-section"
        v-if="receta.youtube && receta.youtube.length > 0"
      >
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">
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
                <polygon points="23 7 16 12 23 17 23 7"></polygon>
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
              </svg>
              Tutoriales en Video
            </h2>
            <p class="section-subtitle">
              Aprende diferentes técnicas para preparar esta receta
            </p>
          </div>

          <div class="video-carousel">
            <div class="video-viewport">
              <div
                class="video-slide"
                v-for="(video, index) in receta.youtube"
                :key="index"
                :class="{ active: currentVideoIndex === index }"
              >
                <div class="video-wrapper">
                  <iframe
                    :src="getEmbedUrl(video)"
                    frameborder="0"
                    allowfullscreen
                    referrerpolicy="origin"
                    loading="lazy"
                    sandbox="allow-scripts allow-same-origin allow-presentation"
                  ></iframe>
                </div>
              </div>
            </div>

            <div class="carousel-controls">
              <button
                class="control-button prev"
                @click="prevVideo"
                :disabled="currentVideoIndex === 0"
                aria-label="Video anterior"
              >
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
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>

              <div class="video-pagination">
                <span class="current-index">{{ currentVideoIndex + 1 }}</span>
                <span class="divider">/</span>
                <span class="total-videos">{{ receta.youtube.length }}</span>
              </div>

              <button
                class="control-button next"
                @click="nextVideo"
                :disabled="currentVideoIndex === receta.youtube.length - 1"
                aria-label="Siguiente video"
              >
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
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </div>

            <div class="video-thumbnails">
              <button
                v-for="(video, index) in receta.youtube"
                :key="index"
                class="thumbnail-button"
                :class="{ active: currentVideoIndex === index }"
                @click="currentVideoIndex = index"
                :aria-label="'Ver video ' + (index + 1)"
              >
                <img
                  :src="getThumbnailUrl(video)"
                  :alt="'Miniatura del video ' + (index + 1)"
                  class="thumbnail-image"
                />
                <div class="play-icon">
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
                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                  </svg>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer con acciones -->
    <footer class="recipe-actions">
      <button class="action-button print-button">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="6 9 6 2 18 2 18 9"></polyline>
          <path
            d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"
          ></path>
          <rect x="6" y="14" width="12" height="8"></rect>
        </svg>
        Imprimir
      </button>
      <button class="action-button share-button">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="18" cy="5" r="3"></circle>
          <circle cx="6" cy="12" r="3"></circle>
          <circle cx="18" cy="19" r="3"></circle>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
        </svg>
        Compartir
      </button>
    </footer>
  </div>
</template>

<script>
import api from "@/services/api";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  collection,
} from "firebase/firestore";

export default {
  name: "RecipeDetail",
  data() {
    return {
      receta: {},
      loading: true,
      error: null,
      userIsPremium: false,
      authListener: null,
      user: null,
      currentVideoIndex: 0,
    };
  },
  methods: {
    getEmbedUrl(url) {
      const videoId = url.split("v=")[1]?.split("&")[0];
      if (!videoId) return "";

      // Parámetros para minimizar errores CORS y mejorar privacidad
      return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&enablejsapi=0&origin=${encodeURIComponent(
        window.location.origin
      )}&widgetid=1&iv_load_policy=3`;
    },

    getThumbnailUrl(url) {
      const videoId = url.split("v=")[1]?.split("&")[0];
      return `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
    },

    nextVideo() {
      if (this.currentVideoIndex < this.receta.youtube.length - 1) {
        this.currentVideoIndex++;
      }
    },

    prevVideo() {
      if (this.currentVideoIndex > 0) {
        this.currentVideoIndex--;
      }
    },
    getPointsFromStep(step) {
      if (!step) return [];
      return step.split("-").filter((point) => point.trim().length > 0);
    },

    async handleSaveRecipe() {
      try {
        if (!this.user) {
          alert("Debes iniciar sesión para guardar recetas");
          this.$router.push("/login");
          return;
        }

        if (!this.userIsPremium) {
          alert(
            'Necesitas ser usuario Premium para guardar recetas. Actualiza tu cuenta en la sección "Guardados".'
          );
          this.$router.push("/saved");
          return;
        }

        const db = getFirestore();
        const savedRecipeRef = doc(collection(db, "savedRecipes"));

        const recipeData = {
          id: this.receta.id || "",
          nombre: this.receta.nombre || "Sin nombre",
          imagen: this.receta.imagen || "",
          nacionalidad: this.receta.nacionalidad || "",
          duracion: this.receta.duracion || "",
          dificultad: this.receta.dificultad || "",
          ingredientes: this.receta.ingredientes || [],
          pasos: this.receta.pasos || [],
          porciones: this.receta.porciones || 4,
        };

        await setDoc(savedRecipeRef, {
          userId: this.user.uid,
          recipe: recipeData,
          savedAt: new Date(),
        });

        alert("✅ Receta guardada correctamente");
      } catch (error) {
        console.error("Error detallado al guardar:", error);
        alert(
          `Error al guardar: ${error.message || "Por favor intenta nuevamente"}`
        );
      }
    },

    async setupAuthListener() {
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
  },
  async created() {
    this.setupAuthListener();

    try {
      const recetaId = this.$route.params.id;
      const todasRecetas = await api.obtenerRecetas();
      this.receta = todasRecetas.find((r) => r.id == recetaId) || {};

      if (!this.receta.id) {
        this.error = "Receta no encontrada";
      }
    } catch (error) {
      this.error = "Error al cargar la receta";
      console.error(error);
    } finally {
      this.loading = false;
    }
  },
  beforeUnmount() {
    if (this.authListener) {
      this.authListener();
    }
  },
};
</script>

<style scoped>
/* Variables de diseño */
:root {
  --primary-color: #ff6b6b;
  --secondary-color: #4ecdc4;
  --accent-color: #ff9f1c;
  --dark-color: #2a2a2a;
  --light-color: #f7fff7;
  --gray-color: #6a6a6a;
  --light-gray: #f0f0f0;
  --lighter-gray: #f8f8f8;
  --border-radius: 12px;
  --box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  --transition: all 0.3s ease;
}

/* Estilos base */
.recipe-detail-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0;
  font-family: "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
  color: var(--dark-color);
  line-height: 1.6;
}

/* Header y navegación */
.recipe-header {
  position: relative;
  margin-bottom: 40px;
}

.recipe-nav {
  padding: 20px 0;
  position: relative;
  z-index: 2;
}

.back-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: 50px;
  padding: 10px 16px 10px 12px;
  color: var(--primary-color);
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.back-button:hover {
  background: white;
  transform: translateX(-4px);
}

.back-button svg {
  stroke-width: 2.5;
}

/* Hero section */
.recipe-hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 400px;
  max-height: 600px;
  border-radius: var(--border-radius);
  overflow: hidden;
  box-shadow: var(--box-shadow);
}

.recipe-meta-container {
  background: white;
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.recipe-badge {
  display: inline-block;
  background: #fce297;
  color: black;
  padding: 6px 12px;
  border-radius: 50px;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 16px;
  align-self: flex-start;
}

.recipe-title {
  font-size: 2.5rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 24px;
  color: var(--dark-color);
}

.recipe-meta-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.meta-item svg {
  color: var(--accent-color);
  flex-shrink: 0;
}

.meta-label {
  display: block;
  font-size: 12px;
  color: var(--gray-color);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.meta-value {
  font-weight: 600;
  color: var(--dark-color);
}
.recipe-image-container {
  position: relative;
  border-radius: var(--border-radius); /* Bordes redondeados */
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15); /* Sombra más pronunciada */
  transition: transform 0.3s ease, box-shadow 0.3s ease; /* Animación suave */
}

.recipe-image-container::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
}

.recipe-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease; /* Animación de escala */
}

.recipe-image-container:hover .recipe-image {
  transform: scale(1.1); /* Efecto de zoom al pasar el cursor */
}

.recipe-image-container:hover {
  transform: translateY(-5px); /* Elevar ligeramente el contenedor */
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2); /* Sombra más intensa al pasar el cursor */
}
/* Contenido principal */
.recipe-content {
  padding: 0 20px;
}

.recipe-columns {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 40px;
}

/* Sección de ingredientes */
.ingredients-section {
  background: white;
  border-radius: var(--border-radius);
  padding: 30px;
  box-shadow: var(--box-shadow);
  align-self: start;
  top: 20px;
}

.section-header {
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 2px solid var(--light-gray);
}

.section-title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.section-title svg {
  color: var(--accent-color);
}

.serving-size {
  color: var(--gray-color);
  font-size: 14px;
}

/* Tabla de ingredientes */
.ingredients-table {
  margin-bottom: 24px;
  border-radius: var(--border-radius);
  overflow: hidden;
  border: 1px solid var(--light-gray);
}

.table-header {
  display: flex;
  background: var(--lighter-gray);
  font-weight: 600;
  text-transform: uppercase;
  font-size: 13px;
  letter-spacing: 0.5px;
  color: var(--gray-color);
}

.header-cell {
  padding: 12px 16px;
}

.header-cell.quantity {
  width: 120px;
  border-right: 1px solid var(--light-gray);
}

.header-cell.ingredient {
  flex: 1;
}

.table-body {
  background: white;
}

.table-row {
  display: flex;
  border-bottom: 1px solid var(--light-gray);
}

.table-row:last-child {
  border-bottom: none;
}

.cell {
  padding: 12px 16px;
}

.cell.quantity {
  width: 120px;
  border-right: 1px solid var(--light-gray);
  font-weight: 500;
  color: var(--primary-color);
}

.cell.ingredient {
  flex: 1;
}

.save-recipe-button {
  width: 100%;
  background: #fac881;
  color: black;
  border: none;
  border-radius: var(--border-radius);
  padding: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transition: var(--transition);
}

.save-recipe-button:hover {
  background: #ff9f1c;
  transform: translateY(-2px);
}

/* Sección de instrucciones */
.instructions-section {
  background: white;
  border-radius: var(--border-radius);
  padding: 30px;
  box-shadow: var(--box-shadow);
}

.instructions-list {
  list-style: none;
  padding: 0;
  margin: 0 0 32px 0;
  counter-reset: step-counter;
}

.instruction-step {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
  counter-increment: step-counter;
  position: relative;
}

.step-number {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: var(--accent-color);
  color: white;
  border-radius: 50%;
  font-weight: 700;
  font-size: 14px;
  flex-shrink: 0;
}

.step-content {
  padding-top: 4px;
  flex: 1;
}

.step-text {
  margin-bottom: 8px;
  font-weight: 500;
}

.step-points {
  list-style-type: none;
  padding-left: 0;
  margin-top: 8px;
}

.point-item {
  position: relative;
  padding-left: 20px;
  margin-bottom: 8px;
  line-height: 1.5;
}

.point-item::before {
  content: "•";
  position: absolute;
  left: 0;
  color: var(--accent-color);
  font-size: 1.2em;
}
.steps-container {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 32px;
}

.step-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border-left: 4px solid var(--accent-color);
  transition: all 0.4s ease;
  animation: fadeInUp 0.6s ease-out both;
  animation-delay: var(--delay);
  border: 1px solid #f1f0f0;
}

.step-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.step-header {
  display: flex;
  align-items: center;
  gap: 16px;
  border-bottom: 1px dashed var(--light-gray);
}

.step-number {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: var(--accent-color);
  color: black;
  border-radius: 50%;
  font-weight: 700;
  font-size: 18px;
  flex-shrink: 0;
  box-shadow: 0 4px 8px rgba(255, 159, 28, 0.3);
}

.step-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--dark-color);
  margin: 0;
}

.step-content {
  padding-left: 52px; /* Alineación con el número */
}

.step-text {
  margin-bottom: 12px;
  line-height: 1.6;
  position: relative;
  padding-left: 20px;
}

.step-text:last-child {
  margin-bottom: 0;
}

.step-text::before {
  content: "";
  position: absolute;
  left: 0;
  top: 10px;
  width: 8px;
  height: 8px;
  background: var(--accent-color);
  border-radius: 50%;
}

/* Animaciones */
@keyframes fadeInUp {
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
  .step-header {
    gap: 12px;
  }

  .step-number {
    width: 30px;
    height: 30px;
    font-size: 16px;
  }

  .step-title {
    font-size: 1rem;
  }

  .step-content {
    padding-left: 46px;
  }
}

@media (max-width: 480px) {
  .step-card {
    padding: 16px;
  }

  .step-content {
    padding-left: 0;
  }

  .step-text {
    padding-left: 24px;
  }

  .step-text::before {
    top: 8px;
  }
}

.recipe-notes {
  background: #fff9f0;
  border-left: 4px solid var(--accent-color);
  padding: 16px 20px;
  border-radius: 0 var(--border-radius) var(--border-radius) 0;
}

.notes-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1rem;
  margin-bottom: 8px;
  color: var(--dark-color);
}

.notes-title svg {
  color: var(--accent-color);
}

.notes-content {
  color: var(--gray-color);
  font-size: 15px;
  line-height: 1.6;
}

/* Footer de acciones */
.recipe-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
  padding: 40px 0;
}

.action-button {
  display: flex;
  align-items: center;
  gap: 8px;
  background: white;
  border: 1px solid var(--light-gray);
  border-radius: 50px;
  padding: 12px 24px;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
}

.action-button:hover {
  background: var(--light-gray);
}

.action-button svg {
  color: var(--gray-color);
}

.save-recipe-button {
  width: 100%;
  background: #fac881;
  color: black;
  border: none;
  border-radius: var(--border-radius);
  padding: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transition: var(--transition);
}

.save-recipe-button:hover {
  background: #ff9f1c;
  transform: translateY(-2px);
}

/* Responsive */
@media (max-width: 1024px) {
  .recipe-hero {
    grid-template-columns: 1fr;
  }

  .recipe-meta-container {
    order: 2;
    padding: 30px 20px;
  }

  .recipe-image-container {
    order: 1;
    height: 300px;
  }

  .recipe-columns {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .ingredients-section {
    position: static;
  }
}

@media (max-width: 768px) {
  .recipe-title {
    font-size: 2rem;
  }

  .recipe-meta-grid {
    grid-template-columns: 1fr;
  }

  .recipe-actions {
    flex-direction: column;
    align-items: center;
  }

  .action-button {
    width: 100%;
    max-width: 300px;
    justify-content: center;
  }

  .header-cell.quantity,
  .cell.quantity {
    width: 100px;
  }
}
.video-gallery-section {
  margin: 80px 0;
  padding: 30px;
  background: white;
}

.video-gallery-section .container {
  max-width: 1200px;
  margin: 0 auto;
}

.video-gallery-section .section-header {
  text-align: center;
  margin-bottom: 40px;
}

.video-gallery-section .section-title {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 2rem;
  color: var(--dark-color);
  margin-bottom: 12px;
  position: relative;
  padding-bottom: 12px;
}

.video-gallery-section .section-title:after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 3px;
  background: var(--accent-color);
}

.video-gallery-section .section-title svg {
  color: #ff0000;
}

.video-gallery-section .section-subtitle {
  color: var(--gray-color);
  font-size: 1.1rem;
  max-width: 600px;
  margin: 0 auto;
}

/* Carrusel de videos */
.video-carousel {
  position: relative;
  margin: 0 auto;
  max-width: 1000px;
}

.video-viewport {
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  margin-bottom: 30px;
}

.video-slide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: opacity 0.6s ease;
}

.video-slide.active {
  opacity: 1;
}

.video-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
}

.video-wrapper iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
}

/* Controles del carrusel */
.carousel-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 30px;
  margin-bottom: 30px;
}

.control-button {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: white;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.control-button:hover:not(:disabled) {
  background: #f8f8f8;
  transform: scale(1.1);
}

.control-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.control-button svg {
  stroke-width: 2.5;
}

.video-pagination {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: "Segoe UI", sans-serif;
  font-size: 1.2rem;
  color: var(--dark-color);
}

.video-pagination .current-index {
  font-weight: 700;
  color: #ff0000;
}

.video-pagination .divider {
  opacity: 0.6;
}

/* Miniaturas de videos */
.video-thumbnails {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  padding: 0 20px;
}

.thumbnail-button {
  position: relative;
  width: 120px;
  height: 90px;
  border-radius: 8px;
  overflow: hidden;
  border: none;
  padding: 0;
  cursor: pointer;
  transition: all 0.3s ease;
  background: transparent;
}

.thumbnail-button:hover {
  transform: translateY(-5px);
}

.thumbnail-button.active {
  box-shadow: 0 0 0 3px #ff0000;
}

.thumbnail-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.play-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 36px;
  height: 36px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.thumbnail-button:hover .play-icon {
  opacity: 1;
}

.play-icon svg {
  color: #ff0000;
  margin-left: 2px;
}

/* Responsive */
@media (max-width: 1024px) {
  .video-viewport {
    max-width: 800px;
    margin: 0 auto 30px;
  }
}

@media (max-width: 768px) {
  .video-gallery-section {
    margin: 60px 0;
  }

  .video-gallery-section .section-title {
    font-size: 1.8rem;
  }

  .thumbnail-button {
    width: 100px;
    height: 75px;
  }

  .carousel-controls {
    gap: 20px;
  }

  .control-button {
    width: 44px;
    height: 44px;
  }
}

@media (max-width: 480px) {
  .video-gallery-section .section-title {
    font-size: 1.5rem;
    flex-direction: column;
    gap: 8px;
    padding-bottom: 8px;
  }

  .video-gallery-section .section-title:after {
    width: 60px;
  }

  .video-gallery-section .section-subtitle {
    font-size: 1rem;
  }

  .thumbnail-button {
    width: 80px;
    height: 60px;
  }

  .video-pagination {
    font-size: 1rem;
  }

  .play-icon {
    width: 28px;
    height: 28px;
  }

  .play-icon svg {
    width: 14px;
    height: 14px;
  }
}
</style>
