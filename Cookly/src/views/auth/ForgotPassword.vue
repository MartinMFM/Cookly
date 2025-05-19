<template>
  <div class="auth-container">
    <div class="auth-card">
      <h1 class="auth-title">RECUPERAR CONTRASEÑA</h1>
      
      <form @submit.prevent="handleResetPassword" class="auth-form">
        <div class="form-group">
          <label for="email">Correo Electrónico</label>
          <input 
            type="email" 
            id="email" 
            v-model="email" 
            placeholder="Ingresa tu correo registrado"
            required
          />
        </div>
        
        <div v-if="error" class="error-message">
          {{ error }}
        </div>
        
        <div v-if="successMessage" class="success-message">
          {{ successMessage }}
        </div>
        
        <button 
          type="submit" 
          class="auth-button"
          :disabled="loading"
        >
          <span v-if="!loading">Enviar enlace de recuperación</span>
          <span v-else>Enviando...</span>
        </button>
        
        <div class="auth-links">
          <router-link to="/login">Volver a Iniciar Sesión</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { getAuth, sendPasswordResetEmail } from "firebase/auth";

export default {
  name: 'ForgotPasswordView',
  data() {
    return {
      email: '',
      error: '',
      successMessage: '',
      loading: false
    }
  },
  methods: {
    async handleResetPassword() {
      this.error = '';
      this.successMessage = '';
      this.loading = true;
      
      try {
        const auth = getAuth();
        await sendPasswordResetEmail(auth, this.email);
        
        this.successMessage = `Se ha enviado un correo a ${this.email} con instrucciones para restablecer tu contraseña.`;
        this.email = '';
      } catch (error) {
        console.error('Error al enviar correo:', error);
        
        switch(error.code) {
          case 'auth/user-not-found':
            this.error = 'No existe una cuenta con este correo electrónico.';
            break;
          case 'auth/invalid-email':
            this.error = 'El correo electrónico no es válido.';
            break;
          default:
            this.error = 'Ocurrió un error al enviar el correo. Por favor intenta nuevamente.';
        }
      } finally {
        this.loading = false;
      }
    }
  }
}
</script>

<style scoped>
/* Usa los mismos estilos que en LoginView y RegisterView */
.success-message {
  color: #4CAF50;
  margin: 10px 0;
  padding: 12px;
  background: rgba(76, 175, 80, 0.1);
  border-radius: 6px;
  text-align: center;
  font-size: 14px;
}
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f8f9fa;
  padding: 20px;
}

.auth-card {
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 40px;
  width: 100%;
  max-width: 450px;
}

.auth-title {
  color: #333;
  text-align: center;
  margin-bottom: 30px;
  font-size: 24px;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-weight: 500;
  color: #555;
}

.form-group input {
  padding: 12px 15px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
  transition: all 0.3s;
}

.form-group input:focus {
  border-color: #ff9f1c;
  outline: none;
  box-shadow: 0 0 0 3px rgba(255, 159, 28, 0.2);
}

.auth-button {
  background-color: #ff9f1c;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s;
  margin-top: 10px;
}

.auth-button:hover {
  background-color: #e78c0e;
}

.auth-links {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-top: 15px;
  font-size: 14px;
}

.auth-links a {
  color: #ff9f1c;
  text-decoration: none;
}

.auth-links a:hover {
  text-decoration: underline;
}

.error-message {
  color: #ff4444;
  margin: 10px 0;
  padding: 12px;
  background: rgba(255, 68, 68, 0.05);
  border-radius: 6px;
  text-align: center;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.error-message i {
  font-size: 16px;
}

.field-error {
  color: #ff4444;
  font-size: 13px;
  margin-top: 4px;
  display: block;
}

.input-error {
  border-color: #ff4444 !important;
}

.input-error:focus {
  box-shadow: 0 0 0 3px rgba(255, 68, 68, 0.2) !important;
}

.auth-button i.fa-spinner {
  margin-right: 8px;
}

.auth-button:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

.password-input-wrapper {
  position: relative;
  width: 100%; 
}

.password-input-wrapper input {
  padding-right: 35px;
  width: 100%;
  box-sizing: border-box;
}

.password-toggle {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  color: #666;
  font-size: 16px;
}

.password-toggle:hover {
  color: #333;
}

.password-toggle i {
  display: block;
  width: 20px;
  height: 20px;
}

@media (max-width: 480px) {
  .auth-card {
    padding: 30px 20px;
  }
}
</style>