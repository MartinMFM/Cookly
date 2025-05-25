<template>
  <div class="about-page">
    <AppHeader />
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-container">
        <div class="hero-content">
          <h1 class="hero-title">
            <span class="title-line">Sobre</span>
            <span class="title-line highlight"
              >Cook<span class="accent">ly</span></span
            >
          </h1>
          <p class="hero-subtitle">
            Conectando corazones a través de la cocina, una receta a la vez
          </p>
          <div class="hero-stats">
            <div class="stat">
              <span class="stat-number">{{ totalRecetas }}</span>
              <span class="stat-label">Recetas</span>
            </div>
            <div class="stat">
              <span class="stat-number">1,250+</span>
              <span class="stat-label">Usuarios</span>
            </div>
            <div class="stat">
              <span class="stat-number">15+</span>
              <span class="stat-label">Países</span>
            </div>
          </div>
        </div>
        <div class="hero-visual">
          <div
            class="floating-card"
            v-for="n in 3"
            :key="n"
            :class="`card-${n}`"
          >
            <div class="recipe-preview">
              <div class="recipe-image"></div>
              <div class="recipe-info">
                <div class="recipe-title"></div>
                <div class="recipe-rating">
                  <span v-for="i in 5" :key="i" class="star">★</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="scroll-indicator">
        <div
          class="scroll-arrow"
          style="
            border: none;
            font-size: 2.2rem;
            color: white;
            background: none;
            box-shadow: none;
            text-align: center;
          "
        >
          ↓
        </div>
      </div>
    </section>

    <!-- Mission Section -->
    <section class="mission-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Nuestra Misión</h2>
          <div class="title-underline"></div>
        </div>
        <div class="mission-content">
          <div class="mission-text">
            <h3>Democratizar la cocina mundial</h3>
            <p>
              En Cookly creemos que la comida es el lenguaje universal que
              conecta culturas, familias y comunidades. Nuestra misión es hacer
              que las mejores recetas del mundo sean accesibles para todos, sin
              importar su nivel de experiencia culinaria.
            </p>
            <div class="mission-values">
              <div class="value-item">
                <div class="value-icon">🌍</div>
                <h4>Global</h4>
                <p>Recetas auténticas de todo el mundo</p>
              </div>
              <div class="value-item">
                <div class="value-icon">🧑‍🍳</div>
                <h4>Inclusivo</h4>
                <p>Para todos los niveles culinarios</p>
              </div>
              <div class="value-item">
                <div class="value-icon">❤️</div>
                <h4>Apasionado</h4>
                <p>Amor por la comida y la comunidad</p>
              </div>
            </div>
          </div>
          <div class="mission-visual">
            <div class="world-map">
              <div class="global-network">
                <div class="network-lines">
                  <div class="connection-line line-1"></div>
                  <div class="connection-line line-2"></div>
                  <div class="connection-line line-3"></div>
                  <div class="connection-line line-4"></div>
                </div>
                <div class="cuisine-icons">
                  <div class="cuisine-icon icon-1">🍕</div>
                  <div class="cuisine-icon icon-2">🍜</div>
                  <div class="cuisine-icon icon-3">🌮</div>
                  <div class="cuisine-icon icon-4">🍝</div>
                  <div class="cuisine-icon icon-5">🥘</div>
                </div>
                <div class="center-logo">
                  <div class="logo-circle">
                    <span>🍳</span>
                    <div class="pulse-ring"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Vision Section -->
    <section class="vision-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Nuestra Visión</h2>
          <div class="title-underline"></div>
        </div>
        <div class="vision-content">
          <div class="vision-main">
            <h3>Un mundo donde cocinar sea una celebración</h3>
            <p class="vision-statement">
              Imaginamos un futuro donde cada hogar se convierta en un espacio
              de creatividad culinaria, donde las tradiciones gastronómicas se
              preserven y evolucionen, y donde la cocina sea un puente que una a
              las personas sin importar sus diferencias.
            </p>
          </div>
          <div class="vision-pillars">
            <div class="pillar">
              <div class="pillar-icon">🌟</div>
              <h4>Innovación Culinaria</h4>
              <p>
                Ser la plataforma líder que inspire y empodere a las personas a
                explorar nuevos sabores y técnicas
              </p>
            </div>
            <div class="pillar">
              <div class="pillar-icon">🤝</div>
              <h4>Comunidad Global</h4>
              <p>
                Crear la comunidad gastronómica más grande y diversa del mundo,
                donde cada receta cuente una historia
              </p>
            </div>
            <div class="pillar">
              <div class="pillar-icon">🎯</div>
              <h4>Accesibilidad Total</h4>
              <p>
                Hacer que la cocina de calidad sea accesible para todos,
                eliminando barreras y democratizando el conocimiento culinario
              </p>
            </div>
          </div>
          <div class="vision-quote">
            <blockquote>
              "En 2030, queremos que Cookly sea sinónimo de inspiración
              culinaria, donde cada persona encuentre su pasión por cocinar y
              compartir."
            </blockquote>
            <cite>— Equipo Fundador de Cookly</cite>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="team-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Nuestro Equipo</h2>
          <div class="title-underline"></div>
          <p class="section-subtitle">
            Conoce a las personas apasionadas que hacen posible Cookly
          </p>
        </div>
        <div class="team-grid">
          <div
            class="team-member"
            v-for="(member, index) in teamMembers"
            :key="index"
          >
            <div class="member-photo">
              <div class="photo-placeholder">{{ member.initials }}</div>
              <div class="social-links">
                <a href="#" class="social-link">📧</a>
                <a href="#" class="social-link">💼</a>
              </div>
            </div>
            <div class="member-info">
              <h3>{{ member.name }}</h3>
              <p class="member-role">{{ member.role }}</p>
              <p class="member-description">{{ member.description }}</p>
              <div class="member-skills">
                <span
                  v-for="skill in member.skills"
                  :key="skill"
                  class="skill-tag"
                >
                  {{ skill }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Funcionalidades de Cookly</h2>
          <div class="title-underline"></div>
        </div>
        <div class="features-grid">
          <div
            class="feature-card"
            v-for="(feature, index) in features"
            :key="index"
          >
            <div class="feature-icon">{{ feature.icon }}</div>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.description }}</p>
            <div class="feature-highlight">{{ feature.highlight }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2>¿Listo para comenzar tu aventura culinaria?</h2>
          <p>
            Únete a miles de cocineros que ya descubren nuevos sabores cada día
          </p>
          <div class="cta-buttons">
            <button class="btn-primary" @click="$router.push('/register')">
              Crear Cuenta Gratis
            </button>
            <button class="btn-secondary" @click="$router.push('/')">
              Explorar Recetas
            </button>
          </div>
        </div>
        <div class="cta-background">
          <div class="floating-elements">
            <div
              class="floating-element"
              v-for="n in 6"
              :key="n"
              :class="`element-${n}`"
            >
              {{ ["🍕", "🍜", "🥘", "🍰", "🥗", "🍳"][n - 1] }}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import AppHeader from "@/components/Header.vue";
import api from "@/services/api";

export default {
  name: "About",
  components: {
    AppHeader,
  },
  data() {
    return {
      totalRecetas: 0,
      teamMembers: [
        {
          name: "Octavio",
          role: "CEO",
          description:
            "Programador con experiencia en desarrollo de aplicaciones web.",
          skills: ["Liderazgo", "FrontEnd", "Backend"],
          initials: "JO",
        },
        {
          name: "Martin",
          role: "CEO",
          description:
            "Programador especializado en aplicaciones web y diseño de interfaces.",
          skills: ["Backend", "FrontEnd", "UX/UI"],
          initials: "MF",
        },
        {
          name: "Astrid",
          role: "CEO & API Lead",
          description: "Programadora con experiencia en desarrollo de APIs.",
          skills: ["Backend", "API", "Node.js"],
          initials: "AM",
        },
      ],
      features: [
        {
          icon: "🔍",
          title: "Búsqueda por Ingredientes",
          description:
            "Encuentra recetas usando los ingredientes que tienes en casa.",
          highlight: `${this.totalRecetas} recetas disponibles`,
        },
        {
          icon: "🥗",
          title: "Filtros Dietéticos",
          description:
            "Filtra recetas vegetarianas, veganas y sin gluten según tus necesidades.",
          highlight: "3 tipos de filtros",
        },
        {
          icon: "📄",
          title: "Descarga en PDF",
          description:
            "Descarga tus recetas favoritas en formato PDF para consultarlas sin conexión.",
          highlight: "Exporta y comparte fácilmente",
        },
        {
          icon: "❤️",
          title: "Recetas Favoritas",
          description:
            "Guarda tus recetas preferidas para acceder a ellas fácilmente.",
          highlight: "Acceso rápido",
        },
        {
          icon: "⭐",
          title: "Sistema de Valoración",
          description:
            "Ve las valoraciones de cada receta y descubre las más populares.",
          highlight: "Calificación por estrellas",
        },
        {
          icon: "🌍",
          title: "Cocina Internacional",
          description:
            "Explora recetas auténticas de diferentes países y culturas.",
          highlight: "Variedad global",
        },
      ],
    };
  },
  async created() {
    await this.obtenerNumeroRecetas();
  },
  mounted() {
    this.initAnimations();
  },
  methods: {
    async obtenerNumeroRecetas() {
      try {
        const recetas = await api.obtenerRecetas();
        this.totalRecetas = recetas.length;

        // Actualizar el highlight de la primera feature
        this.features[0].highlight = `${this.totalRecetas} recetas disponibles`;
      } catch (error) {
        console.error("Error al obtener el número de recetas:", error);
        this.totalRecetas = 0;
      }
    },
    initAnimations() {
      // Intersection Observer for scroll animations
      const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      }, observerOptions); // Observe all animatable elements
      document
        .querySelectorAll(
          ".team-member, .feature-card, .mission-text, .mission-visual"
        )
        .forEach((el) => {
          observer.observe(el);
        });
    },
  },
};
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.about-page {
  min-height: 100vh;
  overflow-x: hidden;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Hero Section */
.hero-section {
  background: linear-gradient(135deg, #ff9800 0%, #f57c00 50%, #e65100 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  color: white;
  overflow: hidden;
}

.hero-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
  position: relative;
  z-index: 2;
}

.hero-title {
  font-size: 4rem;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 20px;
}

.title-line {
  display: block;
  color: #d7d7d7;
}

.highlight {
  color: #fff;
}

.accent {
  color: #000;
}

.hero-subtitle {
  font-size: 1.3rem;
  opacity: 0.9;
  margin-bottom: 40px;
  line-height: 1.6;
}

.hero-stats {
  display: flex;
  gap: 30px;
}

.stat {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 2rem;
  font-weight: 700;
  color: #fff;
}

.stat-label {
  font-size: 0.9rem;
  opacity: 0.8;
}

.hero-visual {
  position: relative;
  height: 500px;
}

.floating-card {
  position: absolute;
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  animation: float 6s ease-in-out infinite;
}

.floating-card.card-1 {
  top: 50px;
  left: 20px;
  animation-delay: 0s;
}

.floating-card.card-2 {
  top: 150px;
  right: 40px;
  animation-delay: 2s;
}

.floating-card.card-3 {
  bottom: 80px;
  left: 60px;
  animation-delay: 4s;
}

.recipe-preview {
  width: 200px;
}

.recipe-image {
  height: 120px;
  background: linear-gradient(45deg, #ff9800, #f57c00);
  border-radius: 8px;
  margin-bottom: 12px;
}

.recipe-title {
  height: 12px;
  background: #e0e0e0;
  border-radius: 6px;
  margin-bottom: 8px;
}

.recipe-rating {
  display: flex;
  gap: 2px;
}

.star {
  color: #ff9800;
  font-size: 14px;
}

.scroll-indicator {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
}

.scroll-arrow {
  width: 30px;
  height: 30px;
  border-right: 2px solid white;
  border-bottom: 2px solid white;
  transform: rotate(45deg);
  animation: bounce 2s infinite;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

@keyframes bounce {
  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translateX(-50%) translateY(0);
  }
  40% {
    transform: translateX(-50%) translateY(-10px);
  }
  60% {
    transform: translateX(-50%) translateY(-5px);
  }
}

/* Section Styles */
.section-header {
  text-align: center;
  margin-bottom: 60px;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 15px;
}

.title-underline {
  width: 60px;
  height: 4px;
  background: linear-gradient(90deg, #ff9800, #f57c00);
  margin: 0 auto 20px;
  border-radius: 2px;
}

.section-subtitle {
  font-size: 1.1rem;
  color: #666;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

/* Mission Section */
.mission-section {
  padding: 100px 0;
  background: #f8f9fa;
}

.mission-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.mission-text h3 {
  font-size: 1.8rem;
  color: #333;
  margin-bottom: 20px;
}

.mission-text p {
  font-size: 1.1rem;
  line-height: 1.7;
  color: #666;
  margin-bottom: 40px;
}

.mission-values {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.value-item {
  text-align: center;
}

.value-icon {
  font-size: 2.5rem;
  margin-bottom: 15px;
}

.value-item h4 {
  font-size: 1.2rem;
  color: #333;
  margin-bottom: 8px;
}

.value-item p {
  font-size: 0.9rem;
  color: #666;
}

.mission-visual {
  position: relative;
  height: 400px;
}

.world-map {
  width: 100%;
  height: 100%;
  background: linear-gradient(rgba(79, 195, 247, 0.8), rgba(2, 119, 189, 0.8)),
    url("https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Equirectangular_projection_SW.jpg/1024px-Equirectangular_projection_SW.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: 16px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.world-map::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(
      circle at 25% 35%,
      rgba(255, 255, 255, 0.08) 2px,
      transparent 2px
    ),
    radial-gradient(
      circle at 75% 25%,
      rgba(255, 255, 255, 0.06) 3px,
      transparent 3px
    ),
    radial-gradient(
      circle at 45% 65%,
      rgba(255, 255, 255, 0.1) 2px,
      transparent 2px
    ),
    radial-gradient(
      circle at 85% 75%,
      rgba(255, 255, 255, 0.07) 4px,
      transparent 4px
    );
  background-size: 120px 120px, 150px 150px, 100px 100px, 130px 130px;
  animation: mapTwinkle 6s ease-in-out infinite;
}

.global-network {
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
}

.network-lines {
  position: absolute;
  width: 100%;
  height: 100%;
}

.connection-line {
  position: absolute;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.3),
    transparent
  );
  height: 2px;
  animation: dataFlow 4s ease-in-out infinite;
}

.line-1 {
  top: 30%;
  left: 15%;
  width: 35%;
  transform: rotate(25deg);
  animation-delay: 0s;
}

.line-2 {
  top: 45%;
  right: 20%;
  width: 40%;
  transform: rotate(-15deg);
  animation-delay: 1s;
}

.line-3 {
  bottom: 35%;
  left: 25%;
  width: 30%;
  transform: rotate(-35deg);
  animation-delay: 2s;
}

.line-4 {
  top: 60%;
  left: 40%;
  width: 25%;
  transform: rotate(45deg);
  animation-delay: 3s;
}

.cuisine-icons {
  position: absolute;
  width: 100%;
  height: 100%;
}

.cuisine-icon {
  position: absolute;
  font-size: 2rem;
  background: rgba(255, 255, 255, 0.15);
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);
  animation: float 3s ease-in-out infinite;
  transition: all 0.3s ease;
}

.cuisine-icon:hover {
  background: rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-5px) scale(1.1);
}

.icon-1 {
  top: 20%;
  left: 15%;
  animation-delay: 0s;
}

.icon-2 {
  top: 25%;
  right: 20%;
  animation-delay: 0.5s;
}

.icon-3 {
  top: 35%;
  left: 5%;
  animation-delay: 1s;
}

.icon-4 {
  top: 45%;
  right: 5%;
  animation-delay: 1.5s;
}

.icon-5 {
  bottom: 30%;
  left: 20%;
  animation-delay: 2s;
}

.center-logo {
  position: relative;
  z-index: 3;
}

.logo-circle {
  width: 80px;
  height: 80px;
  background: rgba(255, 255, 255, 0.2);
  border: 3px solid rgba(255, 255, 255, 0.4);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  backdrop-filter: blur(15px);
  position: relative;
  animation: centerPulse 2s ease-in-out infinite;
}

.pulse-ring {
  position: absolute;
  top: -10px;
  left: -10px;
  right: -10px;
  bottom: -10px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  animation: ringPulse 3s ease-in-out infinite;
}

@keyframes mapTwinkle {
  0%,
  100% {
    opacity: 0.6;
  }
  50% {
    opacity: 0.9;
  }
}

@keyframes dataFlow {
  0% {
    opacity: 0;
    transform: scaleX(0);
  }
  50% {
    opacity: 1;
    transform: scaleX(1);
  }
  100% {
    opacity: 0;
    transform: scaleX(0);
  }
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes centerPulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

@keyframes ringPulse {
  0% {
    transform: scale(1);
    opacity: 0.6;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.3;
  }
  100% {
    transform: scale(1.4);
    opacity: 0;
  }
}

/* Vision Section */
.vision-section {
  padding: 100px 0;
  background: white;
  position: relative;
  overflow: hidden;
}

.vision-section::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(
      circle at 20% 30%,
      rgba(255, 152, 0, 0.03) 2px,
      transparent 2px
    ),
    radial-gradient(
      circle at 80% 70%,
      rgba(255, 152, 0, 0.02) 3px,
      transparent 3px
    ),
    radial-gradient(
      circle at 40% 80%,
      rgba(255, 152, 0, 0.01) 2px,
      transparent 2px
    );
  background-size: 150px 150px, 200px 200px, 120px 120px;
  pointer-events: none;
}

.vision-content {
  position: relative;
  z-index: 2;
}

.vision-main {
  text-align: center;
  margin-bottom: 60px;
  animation: fadeInUp 0.8s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.vision-main h3 {
  font-size: 2.2rem;
  margin-bottom: 20px;
  font-weight: 600;
  color: #333;
}

.vision-statement {
  font-size: 1.2rem;
  line-height: 1.8;
  max-width: 800px;
  margin: 0 auto;
  color: #666;
}

.vision-pillars {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
  margin-bottom: 60px;
}

.pillar {
  background: #f8f9fa;
  padding: 30px;
  border-radius: 16px;
  border: 1px solid #e9ecef;
  text-align: center;
  transition: all 0.3s ease;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
  animation: fadeInUp 0.8s ease-out;
  animation-fill-mode: both;
}

.pillar:nth-child(1) {
  animation-delay: 0.1s;
}
.pillar:nth-child(2) {
  animation-delay: 0.2s;
}
.pillar:nth-child(3) {
  animation-delay: 0.3s;
}

.pillar:hover {
  transform: translateY(-10px);
  background: white;
  border-color: #dee2e6;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
}

.pillar-icon {
  font-size: 3rem;
  margin-bottom: 20px;
  animation: float 3s ease-in-out infinite;
}

.pillar:nth-child(2) .pillar-icon {
  animation-delay: 0.5s;
}

.pillar:nth-child(3) .pillar-icon {
  animation-delay: 1s;
}

.pillar h4 {
  font-size: 1.4rem;
  margin-bottom: 15px;
  font-weight: 600;
  color: #333;
}

.pillar p {
  line-height: 1.6;
  color: #666;
}

.vision-quote {
  text-align: center;
  max-width: 700px;
  margin: 0 auto;
  background: #f8f9fa;
  padding: 40px;
  border-radius: 16px;
  border: 1px solid #e9ecef;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
}

.vision-quote blockquote {
  font-size: 1.3rem;
  font-style: italic;
  line-height: 1.7;
  margin-bottom: 20px;
  position: relative;
  padding: 0 40px;
  color: #333;
}

.vision-quote blockquote::before,
.vision-quote blockquote::after {
  content: '"';
  font-size: 3rem;
  position: absolute;
  opacity: 0.3;
  font-family: serif;
  color: #ff9800;
}

.vision-quote blockquote::before {
  top: -10px;
  left: 0;
}

.vision-quote blockquote::after {
  bottom: -30px;
  right: 0;
}

.vision-quote cite {
  font-size: 1rem;
  color: #666;
  font-style: normal;
}

@keyframes visionSparkle {
  0%,
  100% {
    opacity: 1;
    transform: translateY(0px);
  }
  50% {
    opacity: 0.7;
    transform: translateY(-10px);
  }
}

/* Team Section */
.team-section {
  padding: 100px 0;
  background: #f8f9fa;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 40px;
}

.team-member {
  background: white;
  border-radius: 16px;
  padding: 30px;
  text-align: center;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  opacity: 0;
  transform: translateY(30px);
}

.team-member.animate-in {
  opacity: 1;
  transform: translateY(0);
}

.team-member:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
}

.member-photo {
  position: relative;
  width: 120px;
  height: 120px;
  margin: 0 auto 20px;
}

.photo-placeholder {
  width: 120px;
  height: 120px;
  background: linear-gradient(135deg, #ff9800, #f57c00);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  font-weight: 700;
  color: white;
}

.social-links {
  position: absolute;
  bottom: -10px;
  right: -10px;
  display: flex;
  gap: 8px;
}

.social-link {
  width: 32px;
  height: 32px;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.social-link:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.member-info h3 {
  font-size: 1.3rem;
  color: #333;
  margin-bottom: 5px;
}

.member-role {
  color: #ff9800;
  font-weight: 600;
  margin-bottom: 15px;
}

.member-description {
  color: #666;
  font-size: 0.95rem;
  line-height: 1.5;
  margin-bottom: 20px;
}

.member-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}

.skill-tag {
  background: #fff3e0;
  color: #e65100;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

/* Features Section */
.features-section {
  padding: 100px 0;
  background: white;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
}

.feature-card {
  background: #f8f9fa;
  border-radius: 16px;
  padding: 40px 30px;
  text-align: center;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  opacity: 0;
  transform: translateY(30px);
}

.feature-card.animate-in {
  opacity: 1;
  transform: translateY(0);
}

.feature-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 152, 0, 0.05),
    transparent
  );
  transition: left 0.6s ease;
}

.feature-card:hover::before {
  left: 100%;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(255, 152, 0, 0.15);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 20px;
}

.feature-card h3 {
  font-size: 1.4rem;
  color: #333;
  margin-bottom: 15px;
}

.feature-card p {
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
}

.feature-highlight {
  background: linear-gradient(135deg, #ff9800, #f57c00);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
  display: inline-block;
}

/* CTA Section */
.cta-section {
  background: linear-gradient(135deg, #ff9800 0%, #f57c00 50%, #e65100 100%);
  padding: 100px 0;
  color: white;
  position: relative;
  overflow: hidden;
}

.cta-content {
  text-align: center;
  position: relative;
  z-index: 2;
}

.cta-content h2 {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 20px;
}

.cta-content p {
  font-size: 1.2rem;
  opacity: 0.9;
  margin-bottom: 40px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.cta-buttons {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-primary,
.btn-secondary {
  padding: 15px 30px;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 200px;
}

.btn-primary {
  background: white;
  color: #ff9800;
}

.btn-primary:hover {
  background: #f5f5f5;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.btn-secondary {
  background: transparent;
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-2px);
}

.cta-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.floating-elements {
  position: relative;
  width: 100%;
  height: 100%;
}

.floating-element {
  position: absolute;
  font-size: 2rem;
  opacity: 0.1;
  animation: floatRandom 8s ease-in-out infinite;
}

.element-1 {
  top: 10%;
  left: 10%;
  animation-delay: 0s;
}
.element-2 {
  top: 20%;
  right: 15%;
  animation-delay: 1s;
}
.element-3 {
  top: 70%;
  left: 5%;
  animation-delay: 2s;
}
.element-4 {
  bottom: 20%;
  right: 10%;
  animation-delay: 3s;
}
.element-5 {
  top: 50%;
  left: 80%;
  animation-delay: 4s;
}
.element-6 {
  bottom: 40%;
  left: 20%;
  animation-delay: 5s;
}

@keyframes floatRandom {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }
  25% {
    transform: translateY(-20px) rotate(5deg);
  }
  50% {
    transform: translateY(-10px) rotate(-3deg);
  }
  75% {
    transform: translateY(-15px) rotate(2deg);
  }
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero-container {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 40px;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .hero-stats {
    justify-content: center;
  }
  .mission-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .mission-values {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .vision-pillars {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .vision-main h3 {
    font-size: 1.8rem;
  }

  .vision-statement {
    font-size: 1.1rem;
  }

  .vision-quote blockquote {
    font-size: 1.1rem;
    padding: 0 20px;
  }

  .section-title {
    font-size: 2rem;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }

  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }

  .cta-content h2 {
    font-size: 2rem;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 15px;
  }

  .hero-title {
    font-size: 2rem;
  }

  .hero-subtitle {
    font-size: 1.1rem;
  }
  .section-title {
    font-size: 1.8rem;
  }

  .vision-main h3 {
    font-size: 1.6rem;
  }

  .vision-statement {
    font-size: 1rem;
  }

  .pillar {
    padding: 25px 20px;
  }

  .pillar h4 {
    font-size: 1.2rem;
  }

  .vision-quote blockquote {
    font-size: 1rem;
    padding: 0 15px;
  }

  .feature-card,
  .team-member {
    padding: 25px 20px;
  }
}

/* Accessibility */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Focus styles for keyboard navigation */
button:focus,
.social-link:focus {
  outline: 2px solid #ff9800;
  outline-offset: 2px;
}
</style>
