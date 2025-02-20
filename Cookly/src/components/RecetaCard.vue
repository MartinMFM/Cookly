<template>
  <div class="receta-card" @click="verDetalle">
    <img :src="receta.imagen" :alt="receta.nombre" />
    <h2>{{ receta.nombre }}</h2>
    <p>{{ receta.duracion }}</p>
  </div>
</template>

<script>
export default {
  name: "RecetaCard",
  props: {
    receta: {
      type: Object,
      required: true,
    },
  },
  methods: {
    verDetalle() {
      this.$emit("ver-detalle", this.receta.id);
    },
  },
};
</script>

<style scoped>
.receta-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 10px;
  text-align: center;
  cursor: pointer;
  transition: transform 0.2s;
}

.receta-card:hover {
  transform: scale(1.05);
}

img {
  width: 100%;
  border-radius: 8px;
}

h2 {
  margin: 10px 0;
  font-size: 1.2em;
}

p {
  color: #666;
}
</style>
