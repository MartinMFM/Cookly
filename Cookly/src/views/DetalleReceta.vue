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
              {{ receta.notas || "No hay notas adicionales para esta receta." }}
            </p>
          </div>
        </section>
      </div>
      <!-- Sección de videos - CARRUSEL MEJORADO UX/UI -->
      <section
        class="video-gallery-section"
        v-if="receta.youtube && receta.youtube.length > 0 && userIsPremium"
      >
        <div class="container">
          <div class="section-header">
            <div class="section-title-container">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="title-icon"
              >
                <polygon points="23 7 16 12 23 17 23 7"></polygon>
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
              </svg>
              <div class="title-content">
                <h2 class="section-title">Aprende con Videos</h2>
                <p class="section-subtitle">
                  Encuentra inspiración con tutoriales paso a paso
                </p>
              </div>
            </div>

            <div class="video-counter" aria-live="polite">
              <span class="current">{{ activeVideoIndex + 1 }}</span>
              <span class="total">/ {{ receta.youtube.length }}</span>
            </div>
          </div>

          <!-- Videoteca interactiva -->
          <div class="video-media-player">
            <!-- Video principal con controles -->
            <div class="main-video-container" v-if="receta.youtube.length > 0">
              <div class="video-wrapper">
                <iframe
                  :src="getVideoEmbedUrl(receta.youtube[activeVideoIndex])"
                  frameborder="0"
                  allowfullscreen
                  loading="lazy"
                  referrerpolicy="no-referrer"
                  sandbox="allow-scripts allow-same-origin allow-presentation"
                  title="Tutorial de cocina en video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                ></iframe>

                <!-- Botones de navegación superpuestos -->
                <div class="video-nav-controls">
                  <button
                    class="nav-button prev"
                    @click="navigateVideo(-1)"
                    :disabled="activeVideoIndex === 0"
                    aria-label="Video anterior"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                  </button>

                  <button
                    class="nav-button next"
                    @click="navigateVideo(1)"
                    :disabled="activeVideoIndex === receta.youtube.length - 1"
                    aria-label="Video siguiente"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <!-- Título del video actual -->
            <div class="current-video-info" aria-live="polite">
              <div class="video-badge-container">
                <span class="video-badge"
                  >Video {{ activeVideoIndex + 1 }} de
                  {{ receta.youtube.length }}</span
                >
              </div>
              <h3 class="video-title">
                {{
                  receta.nombre
                    ? `${receta.nombre} - Tutorial ${activeVideoIndex + 1}`
                    : `Tutorial de cocina ${activeVideoIndex + 1}`
                }}
              </h3>
            </div>

            <!-- Carrusel de miniaturas con indicadores -->
            <div class="video-selection">
              <div class="thumbnails-scroll-wrapper">
                <div
                  class="scroll-indicator left"
                  @click="scrollThumbnails('left')"
                  v-if="showLeftScroll"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                  >
                    <circle cx="12" cy="12" r="10" fill="white" stroke="none" />
                    <polyline
                      points="14 8 10 12 14 16"
                      fill="none"
                      stroke="#ff9f1c"
                      stroke-width="2"
                    />
                  </svg>
                </div>

                <div class="thumbnails-scroll" ref="thumbnailsContainer">
                  <div
                    v-for="(video, index) in receta.youtube"
                    :key="index"
                    class="thumbnail-item"
                    :class="{ active: activeVideoIndex === index }"
                    @click="setActiveVideo(index)"
                    :ref="
                      (el) => {
                        if (el) thumbRefs[index] = el;
                      }
                    "
                  >
                    <div class="thumbnail-wrapper">
                      <img
                        :src="getVideoThumbnailUrl(video)"
                        :alt="`Tutorial ${index + 1} de la receta`"
                      />
                      <div class="play-overlay">
                        <div class="play-button">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            width="36"
                            height="36"
                          >
                            <circle
                              cx="12"
                              cy="12"
                              r="12"
                              fill="white"
                              opacity="0.9"
                            />
                            <polygon points="10 8 16 12 10 16" fill="#ff9f1c" />
                          </svg>
                        </div>
                      </div>
                      <div class="duration-badge">
                        {{ formatDuration(getRandomDuration(index)) }}
                      </div>
                    </div>
                    <div class="thumbnail-info">
                      <p class="thumbnail-title">Tutorial {{ index + 1 }}</p>
                      <span
                        class="thumbnail-category"
                        v-if="getCategoryForVideo(index)"
                      >
                        {{ getCategoryForVideo(index) }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <!-- Mensaje para no premium -->
      <section
        class="premium-message"
        v-if="
          receta.youtube && receta.youtube.length > 0 && !userIsPremium && user
        "
      >
        <div class="container">
          <div class="message-content">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="premium-icon"
            >
              <path
                d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2z"
              ></path>
            </svg>
            <h3>Videos tutoriales Premium</h3>
            <p>
              Accede a videos paso a paso exclusivos y muchas más ventajas con
              una cuenta Premium.
            </p>
            <button @click="$router.push('/saved')" class="upgrade-button">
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
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              Actualizar a Premium
            </button>
          </div>
        </div>
      </section>

      <!-- Mensaje para no logueados -->
      <section
        class="premium-message"
        v-if="receta.youtube && receta.youtube.length > 0 && !user"
      >
        <div class="container">
          <div class="message-content">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="premium-icon"
            >
              <path
                d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2z"
              ></path>
            </svg>
            <h3>Contenido exclusivo</h3>
            <p>
              Inicia sesión y actualiza a Premium para acceder a los videos
              tutoriales de esta receta.
            </p>
            <div class="auth-buttons">
              <button @click="$router.push('/login')" class="login-button">
                Iniciar sesión
              </button>
              <button
                @click="$router.push('/register')"
                class="register-button"
              >
                Registrarse
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer con acciones -->
    <footer class="recipe-actions">
      <button
        class="action-button print-button"
        @click="userIsPremium ? downloadRecipePDF($event) : showPremiumAlert()"
        :class="{ 'premium-locked': !userIsPremium }"
      >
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
        {{ userIsPremium ? "Descargar PDF" : "Descargar PDF (Premium)" }}
        <svg
          v-if="!userIsPremium"
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="premium-lock-icon"
        >
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <circle cx="12" cy="16" r="1"></circle>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
      </button>
      <button class="action-button share-button" @click="shareRecipe">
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
        {{ shareButtonText }}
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
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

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
      activeVideoIndex: 0,
      thumbRefs: [],
      showLeftScroll: false,
      showRightScroll: true,
      videoDurations: [], // Change this to store individual durations per video
      shareButtonText: "Compartir",
    };
  },
  methods: {
    getVideoEmbedUrl(url) {
      if (!url) return "";
      const videoId = url.split("v=")[1]?.split("&")[0];
      if (!videoId) return "";

      return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1&enablejsapi=0&origin=${encodeURIComponent(
        window.location.origin
      )}&widgetid=1&iv_load_policy=3&autoplay=0&mute=0`;
    },

    getVideoThumbnailUrl(url) {
      if (!url) return "";
      const videoId = url.split("v=")[1]?.split("&")[0];
      if (!videoId) return "";
      // Usar la miniatura de mayor calidad
      return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
    },

    setActiveVideo(index) {
      if (index >= 0 && index < this.receta.youtube.length) {
        this.activeVideoIndex = index;
        this.scrollToActiveThumb();
      }
    },

    navigateVideo(direction) {
      const newIndex = this.activeVideoIndex + direction;
      if (newIndex >= 0 && newIndex < this.receta.youtube.length) {
        this.setActiveVideo(newIndex);
      }
    },

    scrollToActiveThumb() {
      // Esperar a que el DOM se actualice
      this.$nextTick(() => {
        if (this.thumbRefs[this.activeVideoIndex]) {
          const container = this.$refs.thumbnailsContainer;
          const activeThumb = this.thumbRefs[this.activeVideoIndex];

          if (container && activeThumb) {
            // Determinar la posición central
            const containerWidth = container.offsetWidth;
            const thumbWidth = activeThumb.offsetWidth;
            const thumbLeft = activeThumb.offsetLeft;

            // Cálculo para centrar la miniatura activa
            const scrollPos = thumbLeft - containerWidth / 2 + thumbWidth / 2;

            // Aplicar scroll suave
            container.scrollTo({
              left: Math.max(0, scrollPos),
              behavior: "smooth",
            });

            // Actualizar indicadores de scroll
            this.updateScrollIndicators();
          }
        }
      });
    },

    scrollThumbnails(direction) {
      const container = this.$refs.thumbnailsContainer;
      if (!container) return;

      const scrollAmount = container.offsetWidth * 0.8; // 80% del ancho visible
      const scrollPos =
        direction === "left"
          ? container.scrollLeft - scrollAmount
          : container.scrollLeft + scrollAmount;

      container.scrollTo({
        left: scrollPos,
        behavior: "smooth",
      });
    },
    updateScrollIndicators() {
      const container = this.$refs.thumbnailsContainer;
      if (!container) return;

      this.showLeftScroll = container.scrollLeft > 20;
      this.showRightScroll =
        container.scrollLeft <
        container.scrollWidth - container.offsetWidth - 20;
    },
    getCategoryForVideo(index) {
      // Categorías predefinidas para videos de cocina
      const categories = [
        "Preparación",
        "Técnica básica",
        "Consejos",
        "Ingredientes",
        "Presentación",
        "Variaciones",
      ];

      // Asignar una categoría basada en el índice, pero de manera circular
      return categories[index % categories.length];
    },

    getRandomDuration(index) {
      // Generate unique duration for each video index if not already generated
      if (!this.videoDurations[index]) {
        const minutos = Math.floor(Math.random() * 8) + 2; // Entre 2 y 10 minutos
        const segundos = Math.floor(Math.random() * 60);
        this.videoDurations[index] = minutos * 60 + segundos;
      }
      return this.videoDurations[index];
    },

    formatDuration(seconds) {
      const min = Math.floor(seconds / 60);
      const sec = seconds % 60;
      return `${min}:${sec.toString().padStart(2, "0")}`;
    },

    getPointsFromStep(step) {
      if (!step) return [];
      return step.split("-").filter((point) => point.trim().length > 0);
    },
    getCategoryForVideo(index) {
      // Categorías predefinidas para videos de cocina
      const categories = [
        "Preparación",
        "Técnica básica",
        "Consejos",
        "Ingredientes",
        "Presentación",
        "Variaciones",
      ];

      // Asignar una categoría basada en el índice, pero de manera circular
      return categories[index % categories.length];
    }, // Función para agregar receta vista al localStorage (específica por usuario)
    addToViewedRecipes(receta) {
      try {
        // Solo procesar si hay un usuario autenticado
        if (!this.user || !this.user.uid) {
          console.log(
            "No hay usuario autenticado, no se guardará la receta vista"
          );
          return;
        }

        const userId = this.user.uid;
        const storageKey = `viewedRecipes_${userId}`;

        // Obtener recetas vistas existentes para este usuario
        const viewedRecipes = JSON.parse(
          localStorage.getItem(storageKey) || "[]"
        );

        // Crear objeto con datos básicos de la receta
        const recipeToSave = {
          id: receta.id,
          nombre: receta.nombre,
          imagen: receta.imagen,
          nacionalidad: receta.nacionalidad,
          duracion: receta.duracion,
          dificultad: receta.dificultad,
          viewedAt: new Date().toISOString(),
        };

        // Verificar si ya existe (por ID)
        const existingIndex = viewedRecipes.findIndex(
          (r) => r.id === receta.id
        );

        if (existingIndex !== -1) {
          // Si ya existe, actualizar la fecha de visualización
          viewedRecipes[existingIndex] = recipeToSave;
        } else {
          // Si no existe, agregarlo al principio del array
          viewedRecipes.unshift(recipeToSave);
        }

        // Mantener solo las últimas 50 recetas vistas para no sobrecargar localStorage
        const limitedRecipes = viewedRecipes.slice(0, 50);

        // Guardar en localStorage con clave específica del usuario
        localStorage.setItem(storageKey, JSON.stringify(limitedRecipes));

        console.log(
          `Receta agregada a vistas del usuario ${userId}:`,
          receta.nombre
        );
      } catch (error) {
        console.error("Error al guardar receta vista:", error);
      }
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

    // Función para limpiar caracteres especiales que causan problemas en PDF
    cleanText(text) {
      if (!text) return "";
      return (
        text
          .toString()
          // Acentos y tildes
          .replace(/[áàäâãå]/g, "a")
          .replace(/[éèëê]/g, "e")
          .replace(/[íìïî]/g, "i")
          .replace(/[óòöôõø]/g, "o")
          .replace(/[úùüû]/g, "u")
          .replace(/[ñ]/g, "n")
          .replace(/[ç]/g, "c")
          .replace(/[ÁÀÄÂÃÅ]/g, "A")
          .replace(/[ÉÈËÊ]/g, "E")
          .replace(/[ÍÌÏÎ]/g, "I")
          .replace(/[ÓÒÖÔÕØ]/g, "O")
          .replace(/[ÚÙÜÛ]/g, "U")
          .replace(/[Ñ]/g, "N")
          .replace(/[Ç]/g, "C")
          // Comillas y apostrofes
          .replace(/[""]/g, '"')
          .replace(/['']/g, "'")
          // Guiones especiales
          .replace(/[–—]/g, "-")
          // Otros caracteres problemáticos
          .replace(/[°]/g, "º")
          .replace(/[€]/g, "EUR")
          .replace(/[£]/g, "GBP")
          .replace(/[¢]/g, "c")
          // Fracciones comunes
          .replace(/½/g, "1/2")
          .replace(/¼/g, "1/4")
          .replace(/¾/g, "3/4")
          .replace(/⅓/g, "1/3")
          .replace(/⅔/g, "2/3")
          // Remover otros caracteres Unicode problemáticos
          .replace(/[^\x00-\x7F]/g, function (char) {
            // Si es un carácter que no podemos convertir, reemplazarlo con espacio
            return " ";
          })
          // Limpiar espacios múltiples
          .replace(/\s+/g, " ")
          .trim()
      );
    },

    async loadImageToPDF(pdf, margin, contentWidth, yPosition, checkNewPage) {
      return new Promise((resolve) => {
        const img = new Image();
        let resolved = false;

        const resolveOnce = (result) => {
          if (!resolved) {
            resolved = true;
            resolve(result);
          }
        };

        img.onload = () => {
          try {
            // Configurar dimensiones optimizadas
            const maxWidth = 100; // ancho máximo en mm (reducido para evitar problemas)
            const maxHeight = 70; // altura máxima en mm

            let width = img.naturalWidth || img.width;
            let height = img.naturalHeight || img.height;

            // Calcular escala para mantener proporciones
            const scale = Math.min(maxWidth / width, maxHeight / height);
            const finalWidth = width * scale;
            const finalHeight = height * scale;

            // Crear canvas simple
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");

            canvas.width = finalWidth * 2; // Factor menor para evitar problemas
            canvas.height = finalHeight * 2;

            ctx.scale(2, 2);
            ctx.drawImage(img, 0, 0, finalWidth, finalHeight);

            // Convertir a base64
            const imageData = canvas.toDataURL("image/jpeg", 0.8);

            // Centrar la imagen horizontalmente
            const imageX = margin + (contentWidth - finalWidth) / 2;

            // Verificar si necesitamos nueva página
            checkNewPage(finalHeight + 20);

            // Añadir marco decorativo
            pdf.setDrawColor(226, 124, 65);
            pdf.setLineWidth(0.5);
            pdf.rect(
              imageX - 2,
              yPosition - 2,
              finalWidth + 4,
              finalHeight + 4
            );

            // Añadir imagen al PDF
            pdf.addImage(
              imageData,
              "JPEG",
              imageX,
              yPosition,
              finalWidth,
              finalHeight
            );
            yPosition += finalHeight + 5; // Añadir etiqueta
            pdf.setFont("helvetica", "italic");
            pdf.setFontSize(9);
            pdf.setTextColor(100, 100, 100);
            const imageLabel = this.cleanText(this.receta.nombre);
            const labelWidth = pdf.getTextWidth(imageLabel);
            const labelX = margin + (contentWidth - labelWidth) / 2;
            pdf.text(imageLabel, labelX, yPosition);
            yPosition += 10;

            resolveOnce({ success: true, newYPosition: yPosition });
          } catch (canvasError) {
            console.warn("Error procesando imagen:", canvasError);
            resolveOnce({ success: false, newYPosition: yPosition });
          }
        };

        img.onerror = () => {
          console.warn("Error cargando imagen:", this.receta.imagen);
          resolveOnce({ success: false, newYPosition: yPosition });
        };

        // Timeout de seguridad
        setTimeout(() => {
          console.warn("Timeout cargando imagen");
          resolveOnce({ success: false, newYPosition: yPosition });
        }, 3000); // Reducido a 3 segundos

        // Intentar cargar la imagen sin crossOrigin para evitar problemas CORS
        try {
          img.src = this.receta.imagen;
        } catch (error) {
          console.warn("Error al asignar src:", error);
          resolveOnce({ success: false, newYPosition: yPosition });
        }
      });
    },

    // Método para mostrar alerta de contenido premium
    showPremiumAlert() {
      alert(
        "⭐ Esta función está disponible solo para usuarios Premium. ¡Actualiza tu cuenta para desbloquear todas las funciones!"
      );
    },

    // Método para compartir la receta (copiar URL)
    async shareRecipe() {
      try {
        const currentUrl = window.location.href;

        // Intentar usar la API moderna del portapapeles
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(currentUrl);
        } else {
          // Fallback para navegadores más antiguos
          const textArea = document.createElement("textarea");
          textArea.value = currentUrl;
          textArea.style.position = "fixed";
          textArea.style.left = "-999999px";
          textArea.style.top = "-999999px";
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          document.execCommand("copy");
          textArea.remove();
        }

        // Cambiar temporalmente el texto del botón
        this.shareButtonText = "¡URL Copiada!";
        setTimeout(() => {
          this.shareButtonText = "Compartir";
        }, 2000);
      } catch (error) {
        console.error("Error al copiar al portapapeles:", error);
        // Fallback: mostrar el URL en un prompt
        prompt(
          "Copia esta URL para compartir la receta:",
          window.location.href
        );
      }
    },

    async downloadRecipePDF(event) {
      const originalText = event.target.textContent;

      try {
        // Verificar que tenemos datos de la receta
        if (!this.receta || !this.receta.nombre) {
          alert(
            "No se pueden generar los datos de la receta. Por favor, recarga la pagina."
          );
          return;
        }

        // Mostrar indicador de carga
        event.target.innerHTML =
          '<span style="opacity: 0.7;">Generando PDF...</span>';
        event.target.disabled = true;
        event.target.style.cursor = "wait";

        // Actualizar mensaje si hay imagen
        if (this.receta.imagen) {
          event.target.innerHTML =
            '<span style="opacity: 0.7;">Cargando imagen y generando PDF...</span>';
        }

        // Crear un PDF con jsPDF
        const pdf = new jsPDF("p", "mm", "a4");
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const margin = 20;
        const contentWidth = pageWidth - 2 * margin;
        let yPosition = margin;

        // Función auxiliar para verificar si necesitamos nueva página
        const checkNewPage = (requiredSpace = 20) => {
          if (yPosition > pageHeight - requiredSpace) {
            pdf.addPage();
            yPosition = margin;
            return true;
          }
          return false;
        };

        // Header con logo conceptual (rectángulo naranja)
        pdf.setFillColor(226, 124, 65);
        pdf.rect(margin, yPosition, contentWidth, 8, "F");
        yPosition += 15;

        // Título principal - COOKLY
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(14);
        pdf.setTextColor(226, 124, 65);
        pdf.text("COOKLY", margin, yPosition);
        yPosition += 15; // Título de la receta
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(24);
        pdf.setTextColor(51, 51, 51);
        const titleLines = pdf.splitTextToSize(
          this.cleanText(this.receta.nombre),
          contentWidth
        );
        pdf.text(titleLines, margin, yPosition);
        yPosition += titleLines.length * 10 + 10; // Añadir imagen de la receta
        if (this.receta.imagen) {
          try {
            // Actualizar mensaje del botón
            event.target.innerHTML =
              '<span style="opacity: 0.7;">Cargando imagen...</span>';

            const imageLoaded = await this.loadImageToPDF(
              pdf,
              margin,
              contentWidth,
              yPosition,
              checkNewPage
            );

            if (imageLoaded.success) {
              yPosition = imageLoaded.newYPosition;
              console.log("Imagen añadida exitosamente al PDF");
            } else {
              console.log("Continuando generación de PDF sin imagen");
            }

            // Actualizar mensaje del botón
            event.target.innerHTML =
              '<span style="opacity: 0.7;">Finalizando PDF...</span>';
          } catch (error) {
            console.warn("Error al procesar imagen:", error);
          }
        }

        // Línea decorativa
        pdf.setDrawColor(226, 124, 65);
        pdf.setLineWidth(0.5);
        pdf.line(margin, yPosition, pageWidth - margin, yPosition);
        yPosition += 15;

        // Información básica en formato de tabla
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(11);
        pdf.setTextColor(80, 80, 80);
        const infoData = [
          [
            "Nacionalidad:",
            this.cleanText(this.receta.nacionalidad) || "No especificada",
          ],
          [
            "Tiempo de preparacion:",
            this.cleanText(this.receta.duracion) || "No especificado",
          ],
          [
            "Dificultad:",
            this.cleanText(this.receta.dificultad) || "No especificada",
          ],
          ["Valoracion:", `${this.receta.valoracion || "N/A"}/5 estrellas`],
          ["Porciones:", `${this.receta.porciones || 4} personas`],
        ];

        infoData.forEach(([label, value]) => {
          pdf.setFont("helvetica", "bold");
          pdf.text(label, margin, yPosition);
          pdf.setFont("helvetica", "normal");
          pdf.text(value, margin + 50, yPosition);
          yPosition += 7;
        });

        yPosition += 15;

        // Sección de ingredientes con estilo mejorado
        checkNewPage(30);
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(16);
        pdf.setTextColor(226, 124, 65);
        pdf.text(">>> INGREDIENTES <<<", margin, yPosition);
        yPosition += 10;

        // Fondo sutil para la sección de ingredientes
        pdf.setFillColor(250, 248, 245);
        const ingredientsHeight =
          (this.receta.ingredientes?.length || 0) * 7 + 20;
        pdf.rect(margin, yPosition, contentWidth, ingredientsHeight, "F");
        yPosition += 10;

        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(11);
        pdf.setTextColor(60, 60, 60); // Lista de ingredientes con viñetas mejoradas
        this.receta.ingredientes?.forEach((ingredient, index) => {
          checkNewPage();

          const bulletPoint = "•";
          pdf.setFont("helvetica", "bold");
          pdf.setTextColor(226, 124, 65);
          pdf.text(bulletPoint, margin + 5, yPosition);
          pdf.setFont("helvetica", "bold");
          pdf.setTextColor(60, 60, 60);
          pdf.text(this.cleanText(ingredient.cantidad), margin + 12, yPosition);

          pdf.setFont("helvetica", "normal");
          pdf.text(
            this.cleanText(ingredient.nombre),
            margin +
              12 +
              pdf.getTextWidth(this.cleanText(ingredient.cantidad)) +
              5,
            yPosition
          );

          yPosition += 7;
        });

        yPosition += 20;

        // Sección de instrucciones con estilo mejorado
        checkNewPage(30);
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(16);
        pdf.setTextColor(226, 124, 65);
        pdf.text(">>> PREPARACION <<<", margin, yPosition);
        yPosition += 15;

        // Lista de pasos con mejor formato
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(11);

        this.receta.pasos?.forEach((paso, index) => {
          checkNewPage(25);

          // Número del paso con círculo
          pdf.setFillColor(226, 124, 65);
          pdf.circle(margin + 8, yPosition - 2, 6, "F");

          pdf.setFont("helvetica", "bold");
          pdf.setTextColor(255, 255, 255);
          pdf.setFontSize(10);
          const stepNumber = (index + 1).toString();
          const numberWidth = pdf.getTextWidth(stepNumber);
          pdf.text(stepNumber, margin + 8 - numberWidth / 2, yPosition + 1); // Descripción del paso
          pdf.setFont("helvetica", "normal");
          pdf.setFontSize(11);
          pdf.setTextColor(60, 60, 60);
          const pasoLines = pdf.splitTextToSize(
            this.cleanText(paso),
            contentWidth - 25
          );
          pdf.text(pasoLines, margin + 20, yPosition);
          yPosition += pasoLines.length * 6 + 12;
        });

        // Footer mejorado
        yPosition = pageHeight - 30;

        // Línea decorativa en el footer
        pdf.setDrawColor(226, 124, 65);
        pdf.setLineWidth(0.5);
        pdf.line(margin, yPosition, pageWidth - margin, yPosition);
        yPosition += 10;

        pdf.setFont("helvetica", "italic");
        pdf.setFontSize(10);
        pdf.setTextColor(150, 150, 150);
        const footerText =
          "Generado por Cookly - Tu plataforma de recetas favorita";
        const footerWidth = pdf.getTextWidth(footerText);
        pdf.text(footerText, (pageWidth - footerWidth) / 2, yPosition);

        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(8);
        const dateText = `Descargado el ${new Date().toLocaleDateString(
          "es-ES"
        )}`;
        const dateWidth = pdf.getTextWidth(dateText);
        pdf.text(dateText, (pageWidth - dateWidth) / 2, yPosition + 8); // Descargar el PDF con nombre limpio
        const fileName = `Cookly_${this.cleanText(this.receta.nombre)
          .replace(/[^a-zA-Z0-9\s]/g, "")
          .replace(/\s+/g, "_")}.pdf`;
        pdf.save(fileName);

        // // Mostrar mensaje de éxito
        // setTimeout(() => {
        //   alert("Receta descargada exitosamente en formato PDF!");
        // }, 500);
      } catch (error) {
        console.error("Error al generar PDF:", error);
        alert("Error al generar el PDF. Por favor, intenta nuevamente.");
      } finally {
        // Restaurar el botón
        if (event?.target) {
          event.target.textContent = originalText || "Descargar PDF";
          event.target.disabled = false;
          event.target.style.cursor = "pointer";
        }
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
  watch: {
    "receta.youtube": {
      immediate: true,
      handler(newVideos) {
        if (newVideos && newVideos.length > 0) {
          // Pre-generate durations for all videos when youtube array changes
          this.videoDurations = [];
          for (let i = 0; i < newVideos.length; i++) {
            const minutos = Math.floor(Math.random() * 8) + 2; // Entre 2 y 10 minutos
            const segundos = Math.floor(Math.random() * 60);
            this.videoDurations[i] = minutos * 60 + segundos;
          }
        }
      },
    },
  },
  async created() {
    // Scroll automático al top de la página
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Asegurarse de que thumbRefs esté vacío antes de la creación
    this.thumbRefs = [];

    this.setupAuthListener();
    try {
      const recetaId = this.$route.params.id;
      const todasRecetas = await api.obtenerRecetas();
      this.receta = todasRecetas.find((r) => r.id == recetaId) || {};

      if (!this.receta.id) {
        this.error = "Receta no encontrada";
      } else {
        // Agregar receta a las vistas cuando se carga exitosamente
        this.addToViewedRecipes(this.receta);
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
  padding: 0 20px;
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

.action-button.print-button:hover {
  background: #fac881;
  border-color: #e2924a;
  color: #333;
}

.action-button.print-button:hover svg {
  color: #333;
}

.action-button svg {
  color: var(--gray-color);
}

/* Estilos para botón premium bloqueado */
.action-button.premium-locked {
  background: #f8f9fa;
  border-color: #e9ecef;
  color: #6c757d;
  opacity: 0.7;
  cursor: not-allowed;
  position: relative;
}

.action-button.premium-locked:hover {
  background: #f8f9fa;
  border-color: #e9ecef;
  transform: none;
}

.premium-lock-icon {
  color: #ffc107;
  margin-left: 4px;
}

/* Estilos para botón de compartir con feedback */
.action-button.share-button {
  transition: all 0.3s ease;
}

.action-button.share-button:hover {
  background: #e3f2fd;
  border-color: #2196f3;
  color: #1976d2;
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
} /* Sección de galería de videos - Diseño avanzado UX/UI */
.video-gallery-section {
  margin: 80px 0;
  padding: 40px 30px;
  background: white;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
  position: relative;
  overflow: hidden;
}

.video-gallery-section::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 8px;
  background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
  opacity: 0.7;
}

.video-gallery-section .container {
  max-width: 1200px;
  margin: 0 auto;
}

/* Encabezado y título de la sección */
.video-gallery-section .section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  flex-wrap: wrap;
}

.section-title-container {
  display: flex;
  align-items: center;
  gap: 16px;
}

.title-content {
  text-align: left;
}

.video-gallery-section .section-title {
  font-size: 1.8rem;
  color: var(--dark-color);
  margin-bottom: 4px;
  font-weight: 700;
  display: block;
}

.video-gallery-section .section-subtitle {
  color: var(--gray-color);
  font-size: 1rem;
  margin: 0;
}

.title-icon {
  color: #ff0000;
  flex-shrink: 0;
}

.video-counter {
  background: rgba(255, 159, 28, 0.1);
  padding: 8px 16px;
  border-radius: 50px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 4px;
}

.video-counter .current {
  color: var(--accent-color);
  font-size: 1.1rem;
}

.video-counter .total {
  color: var(--gray-color);
  font-size: 0.9rem;
}

/* Estructura del reproductor de video */
.video-media-player {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* Contenedor del video principal */
.main-video-container {
  position: relative;
  margin: 0 auto;
  width: 100%;
  max-width: 900px;
}

.video-wrapper {
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
  transition: transform 0.5s ease, box-shadow 0.5s ease;
  border: 5px solid white;
}

.video-wrapper:hover {
  transform: translateY(-8px) scale(1.01);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.3);
}

.video-wrapper iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
}

/* Controles de navegación superpuestos */
.video-nav-controls {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  pointer-events: none; /* Permite hacer clic en el video */
}

.nav-button {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: #fac881;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  pointer-events: auto; /* Habilita los clics en los botones */
  color: var(--accent-color);
}

.nav-button:hover {
  transform: scale(1.1);
  background: white;
}

.nav-button:active {
  transform: scale(0.95);
}

.nav-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: scale(1);
}

.nav-button svg {
  width: 24px;
  height: 24px;
  stroke-width: 3;
}

/* Información del video actual */
.current-video-info {
  text-align: center;
  margin-bottom: 20px;
}

/* Información del video actual */
.current-video-info {
  text-align: center;
  margin: 24px auto;
  max-width: 650px;
  position: relative;
  padding: 0 20px;
}

.video-badge-container {
  margin-bottom: 12px;
}

.video-badge {
  display: inline-block;
  background: #ff9800;
  color: white;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 6px 15px;
  border-radius: 50px;
  box-shadow: 0 4px 12px rgba(255, 107, 107, 0.2);
  letter-spacing: 0.5px;
  position: relative;
  z-index: 1;
  text-transform: uppercase;
}

.video-title {
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--dark-color);
  margin: 0;
  position: relative;
  display: inline-block;
}

.video-title::after {
  content: "";
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 4px;
  background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
  border-radius: 4px;
  opacity: 0.7;
}

/* Carrusel de miniaturas mejorado */
.video-selection {
  position: relative;
  margin: 0 auto;
  max-width: 1000px;
  width: 100%;
}

.thumbnails-scroll-wrapper {
  position: relative;
  margin: 0 10px;
}

.thumbnails-scroll {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding: 15px 10px;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none; /* Oculta scrollbar en Firefox */
}

.thumbnails-scroll::-webkit-scrollbar {
  display: none; /* Oculta scrollbar en Chrome/Safari */
}

/* Indicadores de scroll lateral */
.scroll-indicator {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  transition: all 0.3s ease;
}

.scroll-indicator:hover {
  transform: translateY(-50%) scale(1.1);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.scroll-indicator.left {
  left: -5px;
}

.scroll-indicator.right {
  right: -5px;
}

/* Estilos de elementos de miniatura */
.thumbnail-item {
  flex: 0 0 auto;
  width: 210px;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  border-radius: 12px;
  overflow: hidden;
  margin: 10px 0 15px;
  position: relative;
}

.thumbnail-item:hover {
  transform: translateY(-8px) scale(1.05);
  z-index: 2;
}

.thumbnail-item.active {
  transform: translateY(-12px) scale(1.08);
  z-index: 3;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
}

.thumbnail-item.active::before {
  content: "";
  position: absolute;
  bottom: -12px;
  left: 50%;
  transform: translateX(-50%);
  width: 50%;
  height: 6px;
  background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
  border-radius: 3px;
  z-index: 3;
}

.thumbnail-wrapper {
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
  overflow: hidden;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  background: #f0f0f0;
}

.thumbnail-wrapper img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.thumbnail-item:hover .thumbnail-wrapper img {
  transform: scale(1.05);
}

.thumbnail-item.active .thumbnail-wrapper img {
  transform: scale(1.05);
}

/* Superposiciones e indicadores */
.play-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.6) 0%, transparent 60%);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.thumbnail-item:hover .play-overlay {
  opacity: 1;
}

.thumbnail-item.active .play-overlay {
  opacity: 1;
  background: linear-gradient(
    to top,
    rgba(255, 159, 28, 0.6) 0%,
    transparent 60%
  );
}

.play-button {
  transform: scale(0.8);
  transition: transform 0.3s ease;
}

.thumbnail-item:hover .play-button {
  transform: scale(1);
}

.duration-badge {
  position: absolute;
  bottom: 8px;
  right: 8px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  font-size: 12px;
  padding: 3px 6px;
  border-radius: 4px;
  font-weight: 500;
  z-index: 2;
}

.thumbnail-info {
  padding: 12px 10px;
  background: white;
  border-bottom-left-radius: 10px;
  border-bottom-right-radius: 10px;
  border-top: 3px solid var(--accent-color);
  margin-top: -5px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.thumbnail-item:hover .thumbnail-info {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.thumbnail-title {
  font-size: 0.95rem;
  margin: 0;
  color: var(--dark-color);
  font-weight: 600;
  line-height: 1.3;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-bottom: 4px;
}

.thumbnail-category {
  display: block;
  font-size: 0.8rem;
  color: var(--gray-color);
  font-weight: 500;
  letter-spacing: 0.3px;
  text-transform: lowercase;
}

.premium-message {
  background: white;
  border-radius: var(--border-radius);
  padding: 40px 30px;
  margin: 60px 0;
  text-align: center;
  box-shadow: var(--box-shadow);
  border-top: 4px solid var(--accent-color);
}

.premium-message .container {
  max-width: 600px;
  margin: 0 auto;
}

.message-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.premium-icon {
  color: #ff9600;
  margin-bottom: 20px;
}

.premium-message h3 {
  font-size: 1.5rem;
  color: var(--dark-color);
  margin-bottom: 12px;
  font-weight: 700;
}

.premium-message p {
  color: var(--gray-color);
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 25px;
  max-width: 80%;
}

.upgrade-button {
  background: #ff9600;
  color: white !important;
  border: none;
  padding: 12px 24px;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 4px 15px rgba(255, 159, 28, 0.3);
}

.upgrade-button:hover {
  background: #ff6b6b;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 107, 107, 0.4);
}

.upgrade-button svg {
  stroke-width: 2.5;
  stroke: white !important;
  fill: none;
}

.auth-buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
  width: 100%;
}

.login-button {
  background: white;
  color: var(--accent-color);
  border: 2px solid var(--accent-color);
  padding: 10px 20px;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
}

.login-button:hover {
  background: rgba(255, 159, 28, 0.1);
}

.register-button {
  background: var(--accent-color);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
}

.register-button:hover {
  background: #ff8c00;
}

/* Responsive */
@media (max-width: 768px) {
  .premium-message {
    padding: 30px 20px;
    margin: 40px 0;
  }

  .premium-message p {
    max-width: 100%;
  }

  .auth-buttons {
    flex-direction: column;
    gap: 10px;
  }

  .login-button,
  .register-button {
    width: 100%;
  }
}

/* Responsive */
@media (max-width: 1024px) {
  .main-video-container {
    max-width: 1000px;
  }
}

@media (max-width: 768px) {
  .video-gallery-section {
    margin: 60px 0;
    padding: 20px;
  }

  .video-gallery-section .section-title {
    font-size: 1.8rem;
  }

  .thumbnail-item {
    width: 160px;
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

  .thumbnail-item {
    width: 140px;
  }
}
</style>
