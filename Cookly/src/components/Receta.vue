<template>
  <div class="receta">
    <h1>{{ receta.nombre }}</h1>
    <img :src="receta.imagen" :alt="receta.nombre" />
    <p><strong>Duración:</strong> {{ receta.duracion }}</p>
    <p><strong>Ingredientes:</strong></p>
    <ul>
      <li v-for="ingrediente in receta.ingredientes" :key="ingrediente.nombre">
        {{ ingrediente.nombre }} - {{ ingrediente.cantidad }}
      </li>
    </ul>
    <p><strong>Pasos:</strong></p>
    <ol>
      <li v-for="(paso, index) in receta.pasos" :key="index">{{ paso }}</li>
    </ol>
    <button @click="volver">Volver</button>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "Receta",
  data() {
    return {
      receta: {},
    };
  },
  async created() {
    const id = this.$route.params.id;
    const response = await axios.get(`http://localhost:3000/recetas/${id}`);
    this.receta = response.data;
  },
  methods: {
    volver() {
      this.$router.push({ name: "Home" });
    },
  },
};
</script>

<style scoped>
.receta {
  padding: 20px;
  max-width: 600px;
  margin: 0 auto;
}

img {
  width: 100%;
  border-radius: 8px;
}

button {
  padding: 10px 20px;
  background-color: #42b983;
  color: white;
  border: none;
  cursor: pointer;
  margin-top: 20px;
}

button:hover {
  background-color: #369f6e;
}
</style>
