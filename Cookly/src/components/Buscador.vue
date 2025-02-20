<template>
  <div class="buscador">
    <input
      type="text"
      v-model="ingredientes"
      placeholder="Ingresa los ingredientes (separados por comas)"
    />
    <button @click="buscarRecetas">Buscar Recetas</button>

    <div v-if="recetas.length > 0" class="recetas-grid">
      <RecetaCard
        v-for="receta in recetas"
        :key="receta.id"
        :receta="receta"
        @ver-detalle="verDetalle"
      />
    </div>
    <p v-else>No se encontraron recetas.</p>
  </div>
</template>

<script>
import axios from "axios";
import RecetaCard from "./RecetaCard.vue";

export default {
  name: "Buscador",
  components: {
    RecetaCard,
  },
  data() {
    return {
      ingredientes: "",
      recetas: [],
    };
  },
  methods: {
    async buscarRecetas() {
      try {
        const response = await axios.get(
          "http://localhost:3000/recetas/filtrar",
          {
            params: {
              ingredientes: this.ingredientes,
            },
          }
        );
        this.recetas = response.data;
      } catch (error) {
        console.error("Error al buscar recetas:", error);
      }
    },
    verDetalle(id) {
      this.$router.push({ name: "Receta", params: { id } });
    },
  },
};
</script>

<style scoped>
.buscador {
  margin: 20px auto;
  max-width: 600px;
}

input {
  padding: 10px;
  width: 80%;
  margin-right: 10px;
}

button {
  padding: 10px 20px;
  background-color: #42b983;
  color: white;
  border: none;
  cursor: pointer;
}

button:hover {
  background-color: #369f6e;
}

.recetas-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 20px;
}
</style>
