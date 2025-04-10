<template>
  <div id="app">
    <router-view v-if="authStateLoaded" />
    <div v-else class="loading-screen">
      <div class="spinner"></div>
    </div>
  </div>
</template>

<script>
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";

export default {
  name: "App",
  data() {
    return {
      authStateLoaded: false,
    };
  },
  created() {
    onAuthStateChanged(auth, (user) => {
      this.authStateLoaded = true;
      if (
        !user &&
        this.$route.path !== "/login" &&
        this.$route.path !== "/register"
      ) {
        this.$router.push("/login");
      }
    });
  },
};
</script>

<style>
/* Estilos globales */
body {
  font-family: "Inter", sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f8f9fa;
}

.loading-screen {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.spinner {
  border: 4px solid rgba(255, 159, 28, 0.3);
  border-radius: 50%;
  border-top: 4px solid #ff9f1c;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
