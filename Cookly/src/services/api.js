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
      console.log("🔍 API: Buscando recetas por ingredientes");
      console.log("📝 API: Ingredientes recibidos:", ingredients);
      console.log("🔧 API: Filtros recibidos:", filters);

      const response = await api.get("/recetas/filtrar", {
        params: {
          ingredientes: ingredients.join(","),
        },
      });

      console.log("📡 API: Respuesta del servidor:", response.status);
      console.log("📊 API: Datos recibidos:", response.data?.length, "recetas");

      const recetas = response.data;

      // Aplicar los filtros localmente
      const recetasFiltradas = recetas.filter((receta) => {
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

      console.log(
        "✅ API: Recetas después de filtros:",
        recetasFiltradas.length
      );
      return recetasFiltradas;
    } catch (error) {
      console.error("❌ API: Error al buscar recetas:", error);
      return [];
    }
  },

  async crearReceta(recetaData) {
    try {
      const response = await api.post("/recetas", recetaData);
      return response.data;
    } catch (error) {
      console.error("Error al crear receta:", error);
      throw error;
    }
  },

  async actualizarReceta(id, recetaData) {
    try {
      const response = await api.put(`/recetas/${id}`, recetaData);
      return response.data;
    } catch (error) {
      console.error("Error al actualizar receta:", error);
      throw error;
    }
  },

  async eliminarReceta(id) {
    try {
      const response = await api.delete(`/recetas/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error al eliminar receta:", error);
      throw error;
    }
  },
};
