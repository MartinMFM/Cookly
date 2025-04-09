import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  timeout: 5000,
});

export default {
  async obtenerRecetas() {
    try {
      const response = await api.get("/recetas");
      return response.data;
    } catch (error) {
      console.error("Error al obtener recetas:", error);
      return [];
    }
  },
  async buscarRecetasPorIngrediente(ingredients) {
    try {
      const response = await api.get("/recetas/filtrar", {
        params: {
          ingredientes: ingredients.join(","),
        },
      });
      console.log("Response data:", response); // Log the response data
      return response.data;
    } catch (error) {
      console.error("Error al buscar recetas:", error);
      return [];
    }
  },
};
