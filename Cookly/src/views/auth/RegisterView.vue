<template>
  <div class="auth-container">
    <div class="auth-card">
      <h1 class="auth-title">REGISTRAR</h1>
        
        <form @submit.prevent="handleRegister" class="auth-form">
          <div class="form-group">
            <label for="name">Nombre</label>
            <input 
              type="text" 
              id="name" 
              v-model="registerForm.name" 
              placeholder="Ingresa tu nombre completo"
              required
            />
          </div>
          
          <div class="form-group">
            <label for="email">Correo Electrónico</label>
            <input 
              type="email" 
              id="email" 
              v-model="registerForm.email" 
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
                v-model="registerForm.password" 
                placeholder="Crea una contraseña (mínimo 6 caracteres)"
                required
                minlength="6"
              />
              <span class="password-toggle" @click="showPassword = !showPassword">
                <i v-if="showPassword" class="fas fa-eye-slash"></i>
                <i v-else class="fas fa-eye"></i>
              </span>
            </div>
          </div>
          
          <div class="form-group">
            <label for="confirmPassword">Confirmar Contraseña</label>
            <div class="password-input-wrapper">
              <input 
                :type="showConfirmPassword ? 'text' : 'password'"
                id="confirmPassword" 
                v-model="registerForm.confirmPassword" 
                placeholder="Confirma tu contraseña"
                required
                minlength="6"
              />
              <span class="password-toggle" @click="showConfirmPassword = !showConfirmPassword">
                <i v-if="showConfirmPassword" class="fas fa-eye-slash"></i>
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
            <span v-if="!authStore.loading">Registrarse</span>
            <span v-else>Creando cuenta...</span>
          </button>
          
          <div class="auth-links">
            <router-link to="/login">¿Ya tienes cuenta? Inicia sesión</router-link>
          </div>
        </form>
      </div>
    </div>
  </template>
  
<script>
import { useAuthStore } from '@/stores/auth';
import { mapStores } from 'pinia';

export default {
  name: 'RegisterView',
  data() {
    return {
      registerForm: {
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
      },
      showPassword: false,
      showConfirmPassword: false
    }
  },
  computed: {
    ...mapStores(useAuthStore)
  },
  methods: {
    async handleRegister() {
      if (this.registerForm.password !== this.registerForm.confirmPassword) {
        this.authStore.error = 'Las contraseñas no coinciden';
        return;
      }
      
      try {
        await this.authStore.register({
          name: this.registerForm.name,
          email: this.registerForm.email,
          password: this.registerForm.password
        });
        
        this.$router.push('/');
        
      } catch (error) {
        console.error('Error de registro:', error);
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
    text-align: center;
    font-size: 14px;
  }

  .auth-button:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
  }

  .password-input-wrapper {
    position: relative;
  }

  .password-input-wrapper input {
    padding-right: 35px;
    width: 100%;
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