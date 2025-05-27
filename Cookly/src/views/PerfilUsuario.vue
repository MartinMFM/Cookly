<template>
  <AppHeader />
  <main class="profile-bg">
    <div class="container">
      <!-- Loader mientras se cargan datos -->
      <div v-if="isLoading" class="loading-spinner">
        <div class="spinner"></div>
        <span>Cargando perfil...</span>
      </div>

      <!-- Contenido del perfil -->
      <section v-else class="profile-card fade-in">
        <!-- Header con foto -->
        <div class="profile-header slide-in-down">
          <div class="avatar-wrapper">
            <img
              class="profile-avatar pulse"
              :src="userPhoto"
              alt="Foto de perfil"
            />
          </div>

          <div class="profile-info">
            <h2 class="profile-name text-reveal">{{ userName }}</h2>
            <p class="profile-bio fade-in-delay">
              Amante de la comida italiana 🍝
            </p>
          </div>
        </div>
        <!-- Estadísticas -->
        <div class="stats-container slide-in-up">
          <div class="stat-card count-animation">
            <span class="stat-number">{{ savedRecipesCount }}</span>
            <span class="stat-label">Guardados</span>
          </div>

          <div class="stat-card count-animation">
            <span class="stat-number">{{ viewedRecipesCount }}</span>
            <span class="stat-label">Recetas vistas</span>
          </div>
        </div>

        <!-- Preferencias -->
        <div class="profile-section stagger-in">
          <h3 class="section-title">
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
              class="icon-bounce"
            >
              <polygon
                points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
              />
            </svg>
            Preferencias
          </h3>

          <ul class="preferences-list">
            <li class="stagger-item">
              <span class="preference-icon wiggle">🌮</span>
              <div>
                <span class="preference-label">Cocina favorita</span>
                <span class="preference-value">Mexicana</span>
              </div>
            </li>
            <li class="stagger-item">
              <span class="preference-icon wiggle">🥗</span>
              <div>
                <span class="preference-label">Dieta</span>
                <span class="preference-value">Vegetariana</span>
              </div>
            </li>
            <li class="stagger-item">
              <span class="preference-icon wiggle">🥑</span>
              <div>
                <span class="preference-label">Ingredientes favoritos</span>
                <span class="preference-value">Aguacate, tomate, maíz</span>
              </div>
            </li>
          </ul>
        </div>

        <!-- Acciones -->
        <div class="profile-actions slide-in-up-delay">
          <button class="btn-primary btn-animate">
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
              <path
                d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"
              />
            </svg>
            <span class="btn-text">Editar perfil</span>
          </button>

          <button class="btn-secondary btn-animate">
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
              <circle cx="12" cy="12" r="3" />
              <path
                d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
              />
            </svg>
            <span class="btn-text">Configuración de cuenta</span>
          </button>
        </div>

        <div class="logout-container fade-in-delay-2">
          <button class="btn-logout">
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
              class="icon-rotate"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            Borrar cuenta
          </button>
        </div>

        <!-- Elemento decorativo -->
        <div class="decoration-blob"></div>
      </section>
    </div>
  </main>
  <AppFooter />
</template>

<script setup>
import AppHeader from "@/components/Header.vue";
import AppFooter from "@/components/AppFooter.vue";
import { ref, onMounted } from "vue";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import {
  getFirestore,
  doc,
  getDoc,
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";

// Datos de usuario
const userName = ref("Usuario");
const userBio = ref("");
const userPhoto = ref("");
const isLoading = ref(true);

// Datos de estadísticas
const savedRecipesCount = ref(0);
const viewedRecipesCount = ref(0);

// Cargar datos del usuario
onMounted(() => {
  const auth = getAuth();
  const unsubscribe = onAuthStateChanged(auth, async (user) => {
    if (user) {
      // Si hay usuario autenticado
      userName.value = user.displayName || "Usuario";
      userPhoto.value =
        user.photoURL ||
        "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png";

      // Intentar obtener más datos desde Firestore
      try {
        const db = getFirestore();
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
          // Si hay datos adicionales en Firestore
          if (!userName.value || userName.value === "Usuario") {
            userName.value = userDoc.data().name || "Usuario";
          }
          userBio.value =
            userDoc.data().bio || "Amante de la comida italiana 🍝";
        } // Cargar recetas guardadas
        await loadSavedRecipes(user.uid, db);

        // Cargar recetas vistas
        loadViewedRecipes(user.uid);
      } catch (error) {
        console.error("Error al cargar datos del usuario:", error);
      }
    }
    isLoading.value = false;
  });

  // Limpiar el listener cuando el componente se desmonta
  return () => unsubscribe();
});

// Función para cargar recetas guardadas
const loadSavedRecipes = async (userId, db) => {
  try {
    const savedQuery = query(
      collection(db, "savedRecipes"),
      where("userId", "==", userId)
    );

    const savedSnapshot = await getDocs(savedQuery);
    savedRecipesCount.value = savedSnapshot.size;
  } catch (error) {
    console.error("Error al cargar recetas guardadas:", error);
    savedRecipesCount.value = 0;
  }
};

// Función para cargar recetas vistas desde localStorage
const loadViewedRecipes = (userId) => {
  try {
    const viewedRecipes = JSON.parse(
      localStorage.getItem(`viewedRecipes_${userId}`) || "[]"
    );
    viewedRecipesCount.value = viewedRecipes.length;
  } catch (error) {
    console.error("Error al cargar recetas vistas:", error);
    viewedRecipesCount.value = 0;
  }
};
</script>

<style scoped>
/* Animaciones generales */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideInDown {
  from {
    transform: translateY(-30px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes slideInUp {
  from {
    transform: translateY(30px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes countUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0% {
    transform: scale(1);
    box-shadow: 0 6px 15px rgba(255, 159, 28, 0.2);
  }
  50% {
    transform: scale(1.03);
    box-shadow: 0 8px 20px rgba(255, 159, 28, 0.3);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 6px 15px rgba(255, 159, 28, 0.2);
  }
}

@keyframes wiggle {
  0% {
    transform: rotate(0deg);
  }
  25% {
    transform: rotate(5deg);
  }
  50% {
    transform: rotate(0eg);
  }
  75% {
    transform: rotate(-5deg);
  }
  100% {
    transform: rotate(0deg);
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

@keyframes blobMove {
  0% {
    transform: translate(0, 0) rotate(0deg);
    border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  }
  33% {
    transform: translate(5px, 5px) rotate(5deg);
    border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
  }
  66% {
    transform: translate(-5px, 3px) rotate(-3deg);
    border-radius: 40% 60% 30% 70% / 60% 40% 70% 30%;
  }
  100% {
    transform: translate(0, 0) rotate(0deg);
    border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  }
}

@keyframes textReveal {
  0% {
    background-position: -100%;
  }
  100% {
    background-position: 100%;
  }
}

/* Clases de animación */
.fade-in {
  animation: fadeIn 0.8s ease-in-out forwards;
}

.fade-in-delay {
  opacity: 0;
  animation: fadeIn 0.8s ease-in-out 0.3s forwards;
}

.fade-in-delay-2 {
  opacity: 0;
  animation: fadeIn 0.8s ease-in-out 0.6s forwards;
}

.slide-in-down {
  animation: slideInDown 0.7s ease-out forwards;
}

.slide-in-up {
  opacity: 0;
  animation: slideInUp 0.7s ease-out 0.2s forwards;
}

.slide-in-up-delay {
  opacity: 0;
  animation: slideInUp 0.7s ease-out 0.4s forwards;
}

.pulse {
  animation: pulse 3s ease-in-out infinite;
}

.count-animation .stat-number {
  animation: countUp 0.8s ease-out forwards;
  opacity: 0;
}

.wiggle:hover {
  animation: wiggle 0.5s ease-in-out;
}

.icon-rotate:hover {
  animation: rotate 0.8s ease-in-out;
}

.icon-bounce:hover {
  animation: bounce 0.6s ease-in-out infinite;
}

.stagger-in {
  opacity: 0;
  animation: fadeIn 0.8s ease-in-out 0.3s forwards;
}

.stagger-item {
  opacity: 0;
}

.stagger-item:nth-child(1) {
  animation: fadeIn 0.5s ease-out 0.4s forwards;
}

.stagger-item:nth-child(2) {
  animation: fadeIn 0.5s ease-out 0.6s forwards;
}

.stagger-item:nth-child(3) {
  animation: fadeIn 0.5s ease-out 0.8s forwards;
}

.animate-in {
  opacity: 0;
  transform: scale(0);
  animation: fadeIn 0.3s ease-in-out 1s forwards,
    slideInDown 0.5s ease-out 1s forwards;
}

.text-reveal {
  background: linear-gradient(90deg, transparent, #ff9f1c, transparent);
  background-size: 200% 100%;
  background-position: -100%;
  animation: textReveal 1.5s ease-in-out forwards;
}

.btn-animate {
  overflow: hidden;
  position: relative;
}

.btn-animate .btn-text {
  position: relative;
  z-index: 2;
}

.btn-animate::before {
  content: "";
  position: absolute;
  left: -100%;
  top: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.2);
  transition: all 0.4s ease;
  z-index: 1;
}

.btn-animate:hover::before {
  left: 100%;
}

/* Elemento decorativo */
.decoration-blob {
  position: absolute;
  width: 200px;
  height: 200px;
  background: rgba(255, 159, 28, 0.03);
  border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  bottom: -50px;
  right: -50px;
  z-index: 0;
  animation: blobMove 15s ease-in-out infinite;
}

/* Estilos base */
.profile-bg {
  background: #fafafa;
  min-height: 100vh;
  padding: 5vh 0 10vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.profile-card {
  background: #fff;
  max-width: 900px;
  margin: 20px auto;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(255, 159, 28, 0.08),
    0 1px 5px rgba(0, 0, 0, 0.03);
  padding: 36px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  position: relative;
  overflow: hidden;
}

.profile-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 16px;
  position: relative;
  padding-bottom: 16px;
  z-index: 1;
}

.avatar-wrapper {
  position: relative;
  display: inline-flex;
  border-radius: 50%;
  width: 120px;
  height: 120px;
  justify-content: center;
  align-items: center;
}

.profile-avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: 4px solid #ff9f1c;
  object-fit: cover;
  box-shadow: 0 6px 15px rgba(255, 159, 28, 0.2);
  transition: transform 0.3s ease;
  aspect-ratio: 1/1;
  display: block;
}

.profile-info {
  width: 100%;
  z-index: 1;
}

.profile-name {
  font-size: 1.8rem;
  font-weight: 700;
  background: linear-gradient(90deg, #ff9f1c 0%, #ff8c00 100%);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  text-transform: capitalize;
  margin-bottom: 6px;
}

.profile-bio {
  color: #777;
  font-size: 1rem;
  font-weight: 400;
}

.stats-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  position: relative;
  z-index: 1;
}

.stat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px 16px;
  background-color: #fff8f0;
  border-radius: 16px;
  text-align: center;
  transition: transform 0.2s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 3px 8px rgba(255, 159, 28, 0.1);
}

.stat-number {
  color: #ff9f1c;
  font-size: 2rem;
  font-weight: 700;
  line-height: 1;
  margin-bottom: 8px;
  display: block;
}

.stat-label {
  color: #777;
  font-size: 0.9rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.profile-section {
  padding: 10px 0;
  position: relative;
  z-index: 1;
}

.section-title {
  color: #444;
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-title svg {
  color: #ff9f1c;
}

.preferences-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.preferences-list li {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 10px 0;
  border-bottom: 1px solid #f4f4f4;
  transition: transform 0.3s ease;
}

.preferences-list li:hover {
  transform: translateX(5px);
}

.preferences-list li:last-child {
  border-bottom: none;
}

.preference-icon {
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: #fff8f0;
  border-radius: 12px;
}

.preference-label {
  display: block;
  color: #888;
  font-size: 0.8rem;
  margin-bottom: 3px;
}

.preference-value {
  display: block;
  color: #444;
  font-weight: 600;
  font-size: 1.05rem;
}

.profile-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  position: relative;
  z-index: 1;
}

button {
  border: none;
  border-radius: 12px;
  padding: 16px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: all 0.25s cubic-bezier(0.17, 0.67, 0.83, 0.67);
}

.btn-primary {
  background: linear-gradient(90deg, #ff9f1c 0%, #ff8c00 100%);
  color: #fff;
  box-shadow: 0 4px 15px rgba(255, 159, 28, 0.25);
}

.btn-primary:hover {
  box-shadow: 0 6px 20px rgba(255, 159, 28, 0.35);
  transform: translateY(-2px);
}

.btn-secondary {
  background: #fff;
  color: #555;
  border: 1px solid #eee;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
}

.btn-secondary:hover {
  background: #f9f9f9;
  border-color: #ddd;
  transform: translateY(-2px);
}

.logout-container {
  margin-top: 10px;
  display: flex;
  justify-content: center;
  position: relative;
  z-index: 1;
}

.btn-logout {
  background: transparent;
  color: #ff5252;
  font-size: 0.95rem;
  padding: 8px 16px;
  opacity: 0.8;
}

.btn-logout:hover {
  background: rgba(255, 82, 82, 0.08);
  opacity: 1;
}

@media (min-width: 640px) {
  .profile-header {
    flex-direction: row;
    text-align: left;
    gap: 24px;
    padding-bottom: 20px;
  }

  .profile-avatar {
    width: 110px;
    height: 110px;
  }
  .avatar-wrapper {
    width: 110px;
    height: 110px;
  }
}
</style>
