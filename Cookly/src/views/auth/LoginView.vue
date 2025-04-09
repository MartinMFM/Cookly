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
            :class="{ 'input-error': errors.email }"
            @input="clearError('email')"
          />
          <span v-if="errors.email" class="field-error">{{
            errors.email
          }}</span>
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
              :class="{ 'input-error': errors.password }"
              @input="clearError('password')"
            />
            <span class="password-toggle" @click="showPassword = !showPassword">
              <i v-if="showPassword" class="fas fa-eye-slash"></i>
              <i v-else class="fas fa-eye"></i>
            </span>
          </div>
          <span v-if="errors.password" class="field-error">{{
            errors.password
          }}</span>
        </div>

        <div v-if="authError" class="error-message">
          <i class="fas fa-exclamation-circle"></i>
          {{ authError }}
        </div>

        <button type="submit" class="auth-button" :disabled="loading">
          <span v-if="!loading">Iniciar Sesión</span>
          <span v-else>
            <i class="fas fa-spinner fa-spin"></i> Procesando...
          </span>
        </button>

        <div class="auth-links">
          <router-link to="/register"
            >¿No tienes cuenta? Regístrate</router-link
          >
          <router-link to="/forgot-password">Recuperar Contraseña</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from "@/stores/auth";
import { mapStores } from "pinia";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

export default {
  name: "LoginView",
  data() {
    return {
      loginForm: {
        email: "",
        password: "",
      },
      showPassword: false,
      loading: false,
      authError: "",
      errors: {
        email: "",
        password: "",
      },
    };
  },
  computed: {
    ...mapStores(useAuthStore),
  },
  methods: {
    async handleLogin() {
      // Validación básica del formulario
      if (!this.validateForm()) return;

      this.loading = true;
      this.authError = "";

      try {
        const auth = getAuth();
        await signInWithEmailAndPassword(
          auth,
          this.loginForm.email,
          this.loginForm.password
        );

        // Si es exitoso, redirigir
        this.$router.push("/");
      } catch (error) {
        this.handleAuthError(error);
      } finally {
        this.loading = false;
      }
    },

    validateForm() {
      let isValid = true;
      this.errors = { email: "", password: "" };

      if (!this.loginForm.email) {
        this.errors.email = "El correo electrónico es requerido";
        isValid = false;
      } else if (!/\S+@\S+\.\S+/.test(this.loginForm.email)) {
        this.errors.email = "Ingresa un correo electrónico válido";
        isValid = false;
      }

      if (!this.loginForm.password) {
        this.errors.password = "La contraseña es requerida";
        isValid = false;
      } else if (this.loginForm.password.length < 6) {
        this.errors.password = "La contraseña debe tener al menos 6 caracteres";
        isValid = false;
      }

      return isValid;
    },

    handleAuthError(error) {
      switch (error.code) {
        case "auth/invalid-email":
          this.errors.email = "Ingresa un correo electrónico válido";
          break;
        case "auth/user-disabled":
          this.authError = "Esta cuenta ha sido deshabilitada";
          break;
        case "auth/user-not-found":
          this.authError = "No existe una cuenta con este correo";
          break;
        case "auth/wrong-password":
          this.authError = "Correo o contraseña incorrectos";
          break;
        case "auth/too-many-requests":
          this.authError =
            "Demasiados intentos fallidos. Intenta más tarde o restablece tu contraseña";
          break;
        case "auth/network-request-failed":
          this.authError = "Error de conexión. Verifica tu internet";
          break;
        default:
          this.authError = "Error al iniciar sesión. Intenta nuevamente";
          console.error("Error de autenticación:", error);
      }
    },

    clearError(field) {
      this.errors[field] = "";
      if (field === "email" || field === "password") {
        this.authError = "";
      }
    },
  },
};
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
  width: 100%; /* Asegura que el ancho sea igual al del input de correo */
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
