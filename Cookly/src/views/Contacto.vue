<template>
  <AppHeader />
  <main class="contact-bg">
    <div class="container">
      <!-- Hero Section -->
      <section class="contact-hero fade-in">
        <div class="hero-content">
          <h1 class="hero-title">¡Ponte en Contacto!</h1>
          <p class="hero-subtitle">
            Estamos aquí para ayudarte. Contáctanos y te responderemos lo antes
            posible.
          </p>
        </div>
        <div class="hero-decoration">
          <div class="floating-element">📞</div>
          <div class="floating-element">✉️</div>
          <div class="floating-element">📍</div>
        </div>
      </section>

      <!-- Contact Cards -->
      <section class="contact-cards slide-in-up">
        <div class="cards-grid">
          <!-- Email Card -->
          <div class="contact-card email-card">
            <div class="card-icon">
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
              >
                <path
                  d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                ></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </div>
            <h3>Email</h3>
            <p>Envíanos un correo electrónico</p>
            <a href="mailto:contacto@cookly.com" class="contact-link">
              contacto@cookly.com
            </a>
          </div>

          <!-- Phone Card -->
          <div class="contact-card phone-card">
            <div class="card-icon">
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
              >
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                ></path>
              </svg>
            </div>
            <h3>Teléfono</h3>
            <p>Llámanos de lunes a viernes</p>
            <a href="tel:+34912345678" class="contact-link">
              +34 912 345 678
            </a>
          </div>

          <!-- Location Card -->
          <div class="contact-card location-card">
            <div class="card-icon">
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
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
            <h3>Ubicación</h3>
            <p>Visítanos en nuestra oficina</p>
            <address class="contact-link">
              Juan de Dios Batiz No. 310 pte<br />
              80220 Culiacán, Sinaloa, México
            </address>
          </div>

          <!-- Social Media Card -->
          <div class="contact-card social-card">
            <div class="card-icon">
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
              >
                <path
                  d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
                ></path>
              </svg>
            </div>
            <h3>Redes Sociales</h3>
            <p>Síguenos en nuestras redes</p>
            <div class="social-links">
              <a href="#" class="social-link facebook">Facebook</a>
              <a href="#" class="social-link instagram">Instagram</a>
              <a href="#" class="social-link twitter">Twitter</a>
            </div>
          </div>
        </div>
      </section>

      <!-- Contact Form -->
      <section class="contact-form-section slide-in-up-delay">
        <div class="form-container">
          <div class="form-header">
            <h2>Envíanos un Mensaje</h2>
            <p>
              ¿Tienes alguna pregunta o sugerencia? Nos encantaría escucharte.
            </p>
          </div>

          <form @submit.prevent="submitForm" class="contact-form">
            <div class="form-row">
              <div class="form-group">
                <label for="name">Nombre *</label>
                <input
                  type="text"
                  id="name"
                  v-model="form.name"
                  required
                  placeholder="Tu nombre completo"
                />
              </div>
              <div class="form-group">
                <label for="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  v-model="form.email"
                  required
                  placeholder="tu@email.com"
                />
              </div>
            </div>

            <div class="form-group">
              <label for="subject">Asunto *</label>
              <select id="subject" v-model="form.subject" required>
                <option value="">Selecciona un tema</option>
                <option value="consulta-general">Consulta General</option>
                <option value="sugerencia-receta">Sugerencia de Receta</option>
                <option value="problema-tecnico">Problema Técnico</option>
                <option value="colaboracion">Colaboración</option>
                <option value="otro">Otro</option>
              </select>
            </div>

            <div class="form-group">
              <label for="message">Mensaje *</label>
              <textarea
                id="message"
                v-model="form.message"
                required
                rows="6"
                placeholder="Escribe tu mensaje aquí..."
              ></textarea>
            </div>

            <button type="submit" class="submit-btn" :disabled="isSubmitting">
              <span v-if="!isSubmitting">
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
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22,2 15,22 11,13 2,9 22,2"></polygon>
                </svg>
                Enviar Mensaje
              </span>
              <span v-else>Enviando...</span>
            </button>
          </form>
        </div>
      </section>

      <!-- FAQ Section -->
      <section class="faq-section slide-in-up-delay-2">
        <div class="faq-container">
          <h2>Preguntas Frecuentes</h2>
          <div class="faq-list">
            <div class="faq-item" v-for="(faq, index) in faqs" :key="index">
              <button
                class="faq-question"
                @click="toggleFaq(index)"
                :class="{ active: faq.isOpen }"
              >
                {{ faq.question }}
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
                  :class="{ rotate: faq.isOpen }"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              <div class="faq-answer" v-show="faq.isOpen">
                <p>{{ faq.answer }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>
  <AppFooter />
</template>

<script setup>
import AppHeader from "@/components/Header.vue";
import AppFooter from "@/components/AppFooter.vue";
import { ref, reactive } from "vue";

// Formulario de contacto
const form = reactive({
  name: "",
  email: "",
  subject: "",
  message: "",
});

const isSubmitting = ref(false);

// FAQ datos
const faqs = ref([
  {
    question: "¿Cómo puedo guardar mis recetas favoritas?",
    answer:
      "Puedes guardar recetas creando una cuenta e iniciando sesión. Luego, simplemente haz clic en el botón de 'guardar' en cualquier receta.",
    isOpen: false,
  },
  {
    question: "¿Las recetas son gratuitas?",
    answer:
      "La mayoría de las recetas son gratuitas, pero algunas funciones como videos o información detallada pueden estar limitadas para usuarios sin cuenta premium.",
    isOpen: false,
  },
  {
    question: "¿Puedo enviar mis propias recetas?",
    answer:
      "¡Por supuesto! Estamos siempre interesados en nuevas recetas. Puedes enviarnos tus recetas a través del formulario de contacto.",
    isOpen: false,
  },
  {
    question: "¿Cómo puedo cambiar mis preferencias alimentarias?",
    answer:
      "Puedes actualizar tus preferencias alimentarias desde tu perfil de usuario. Ve a 'Mi Perfil' > 'Editar Perfil' y actualiza tus preferencias.",
    isOpen: false,
  },
  {
    question: "¿Tienen recetas para dietas especiales?",
    answer:
      "Sí, tenemos recetas para diversas dietas incluyendo vegetariana, vegana, sin gluten, keto, y más. Puedes filtrar por tipo de dieta en la búsqueda.",
    isOpen: false,
  },
]);

// Métodos
const submitForm = async () => {
  isSubmitting.value = true;

  try {
    // Simular envío del formulario
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Aquí iría la lógica real para enviar el formulario
    console.log("Formulario enviado:", form);

    // Mostrar mensaje de éxito
    alert("¡Mensaje enviado correctamente! Te responderemos pronto.");

    // Limpiar formulario
    form.name = "";
    form.email = "";
    form.subject = "";
    form.message = "";
  } catch (error) {
    console.error("Error al enviar formulario:", error);
    alert("Error al enviar el mensaje. Por favor, inténtalo de nuevo.");
  } finally {
    isSubmitting.value = false;
  }
};

const toggleFaq = (index) => {
  faqs.value[index].isOpen = !faqs.value[index].isOpen;
};
</script>

<style scoped>
/* Animaciones */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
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

@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

.fade-in {
  animation: fadeIn 0.8s ease-out;
}

.slide-in-up {
  opacity: 0;
  animation: slideInUp 0.8s ease-out 0.3s forwards;
}

.slide-in-up-delay {
  opacity: 0;
  animation: slideInUp 0.8s ease-out 0.6s forwards;
}

.slide-in-up-delay-2 {
  opacity: 0;
  animation: slideInUp 0.8s ease-out 0.9s forwards;
}

/* Estilos principales */
.contact-bg {
  background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Hero Section */
.contact-hero {
  padding: 80px 0;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.hero-content h1 {
  font-size: 3rem;
  font-weight: 700;
  background: linear-gradient(90deg, #ff9f1c 0%, #ff8c00 100%);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  margin-bottom: 20px;
}

.hero-content p {
  font-size: 1.2rem;
  color: #666;
  max-width: 600px;
  margin: 0 auto;
}

.hero-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 0;
}

.floating-element {
  position: absolute;
  font-size: 2rem;
  opacity: 0.1;
  animation: float 3s ease-in-out infinite;
}

.floating-element:nth-child(1) {
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.floating-element:nth-child(2) {
  top: 60%;
  right: 15%;
  animation-delay: 1s;
}

.floating-element:nth-child(3) {
  top: 40%;
  left: 80%;
  animation-delay: 2s;
}

/* Contact Cards */
.contact-cards {
  padding: 60px 0;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
}

.contact-card {
  background: #fff;
  padding: 40px 30px;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.contact-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 35px rgba(255, 159, 28, 0.15);
  border-color: #ff9f1c;
}

.card-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ff9f1c, #ff8c00);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  color: white;
}

.contact-card h3 {
  font-size: 1.4rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
}

.contact-card p {
  color: #666;
  margin-bottom: 15px;
}

.contact-link {
  color: #ff9f1c;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
}

.contact-link:hover {
  color: #ff8c00;
  text-decoration: underline;
}

.social-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.social-link {
  color: #ff9f1c;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 20px;
  background: rgba(255, 159, 28, 0.1);
  transition: all 0.3s ease;
}

.social-link:hover {
  background: #ff9f1c;
  color: white;
  transform: translateX(5px);
}

/* Contact Form */
.contact-form-section {
  padding: 60px 0;
}

.form-container {
  max-width: 800px;
  margin: 0 auto;
  background: #fff;
  padding: 50px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.form-header {
  text-align: center;
  margin-bottom: 40px;
}

.form-header h2 {
  font-size: 2.2rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
}

.form-header p {
  color: #666;
  font-size: 1.1rem;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  font-weight: 500;
  color: #333;
  margin-bottom: 8px;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 15px 18px;
  border: 2px solid #e5e5e5;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #fff;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #ff9f1c;
  box-shadow: 0 0 0 3px rgba(255, 159, 28, 0.1);
}

.form-group textarea {
  resize: vertical;
  min-height: 120px;
}

.submit-btn {
  background: linear-gradient(90deg, #ff9f1c 0%, #ff8c00 100%);
  color: white;
  border: none;
  padding: 18px 30px;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  align-self: flex-start;
}

.submit-btn:hover:not(:disabled) {
  box-shadow: 0 8px 25px rgba(255, 159, 28, 0.3);
  transform: translateY(-2px);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

/* FAQ Section */
.faq-section {
  padding: 60px 0 100px;
}

.faq-container {
  max-width: 800px;
  margin: 0 auto;
}

.faq-container h2 {
  text-align: center;
  font-size: 2.2rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 40px;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.faq-item {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.faq-question {
  width: 100%;
  padding: 25px 30px;
  border: none;
  background: none;
  text-align: left;
  font-size: 1.1rem;
  font-weight: 500;
  color: #333;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.3s ease;
}

.faq-question:hover,
.faq-question.active {
  background: rgba(255, 159, 28, 0.05);
  color: #ff9f1c;
}

.faq-question svg {
  transition: transform 0.3s ease;
}

.faq-question svg.rotate {
  transform: rotate(180deg);
}

.faq-answer {
  padding: 0 30px 25px;
  color: #666;
  line-height: 1.6;
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 2.2rem;
  }

  .cards-grid {
    grid-template-columns: 1fr;
  }

  .form-container {
    padding: 30px 25px;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .contact-card {
    padding: 30px 20px;
  }

  .faq-question {
    padding: 20px;
    font-size: 1rem;
  }

  .faq-answer {
    padding: 0 20px 20px;
  }
}

@media (max-width: 480px) {
  .hero-content h1 {
    font-size: 1.8rem;
  }

  .form-header h2 {
    font-size: 1.8rem;
  }

  .contact-card {
    padding: 25px 15px;
  }
}
</style>
