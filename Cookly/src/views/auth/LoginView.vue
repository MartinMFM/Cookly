<template>
  <div class="auth-container">
    <div class="auth-card">
      <h1 class="auth-title">INICIO DE SESIÓN</h1>
      
      <form @submit.prevent="handleLogin" class="auth-form">
        <div class="form-group">
          <label for="email">Correo Electrónico</label>
          <input 
            type="email" 
            id="email" 
            v-model="loginForm.email" 
            placeholder="Ingresa tu correo"
            required
          />
        </div>
        
        <div class="form-group">
          <label for="password">Contraseña</label>
          <div class="password-input-wrapper">
            <input 
              :type="showPassword ? 'text' : 'password'"
              id="password" 
              v-model="loginForm.password" 
              placeholder="Ingresa tu contraseña"
              required
            />
            <span class="password-toggle" @click="showPassword = !showPassword">
              <i v-if="showPassword" class="fas fa-eye-slash"></i>
              <i v-else class="fas fa-eye"></i>
            </span>
          </div>
        </div>
        
        <div v-if="authStore.error" class="error-message">
          {{ authStore.error }}
        </div>
        
        <button 
          type="submit" 
          class="auth-button"
          :disabled="authStore.loading"
        >
          <span v-if="!authStore.loading">Iniciar Sesión</span>
          <span v-else>Procesando...</span>
        </button>
        
        <div class="auth-links">
          <router-link to="/register">¿No tienes cuenta? Regístrate</router-link>
          <router-link to="/forgot-password">Recuperar Contraseña</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth';
import { mapStores } from 'pinia';

export default {
  name: 'LoginView',
  data() {
    return {
      loginForm: {
        email: '',
        password: ''
      },
      showPassword: false
    }
  },
  computed: {
    ...mapStores(useAuthStore)
  },
  methods: {
    async handleLogin() {
      try {
        const success = await this.authStore.login(this.loginForm);
        if (success) {
          this.$router.push('/');
        }
      } catch (error) {
        console.error('Error de autenticación:', error);
      }
    }
  }
}
</script>

<style scoped>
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
