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
  async buscarRecetasPorIngrediente(ingredients, filters) {
    try {
      const response = await api.get("/recetas/filtrar", {
        params: {
          ingredientes: ingredients.join(","),
        },
      });

      const recetas = response.data;

      // Aplicar los filtros localmente
      return recetas.filter((receta) => {
        // Filtro vegetariano
        if (filters.vegetariano && !receta.vegetariana) {
          return false;
        }

        // Filtro vegano
        if (filters.vegano && !receta.vegana) {
          return false;
        }

        // Filtro sin gluten
        if (filters.sinGluten) {
          // Verificar alergenos
          if (
            Array.isArray(receta.alergenos) && // Verificar que alergenos sea un array
            receta.alergenos.some(
              (alergeno) => alergeno.toLowerCase().includes("gluten") // Verificar si contiene "gluten"
            )
          ) {
            return false;
          }
        }

        return true;
      });
    } catch (error) {
      console.error("Error al buscar recetas:", error);
      return [];
    }
  },
};
