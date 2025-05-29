<template>
  <div class="buscador-ingredientes">
    <div class="encabezado-busqueda">
      <h3 class="titulo-busqueda">¿Qué ingredientes tienes?</h3>
      <div class="tips-busqueda">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="16" x2="12" y2="12"></line>
          <line x1="12" y1="8" x2="12.01" y2="8"></line>
        </svg>
        <span>Separa con comas o presiona Enter</span>
      </div>
    </div>

    <div class="etiquetas-busqueda">
      <span
        v-for="(ingredient, index) in ingredientes"
        :key="index"
        class="etiqueda-ingrediente"
      >
        {{ ingredient }}
        <button class="remover-etiqueta" @click="removerIngredientes(index)">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </span>
    </div>

    <div class="cont-entrada-busqueda">
      <div class="icono-entrada">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"></path>
          <path d="M8.5 8.5v.01"></path>
          <path d="M16 15.5v.01"></path>
          <path d="M12 12v.01"></path>
          <path d="M11 17v.01"></path>
          <path d="M7 14v.01"></path>
        </svg>
      </div>
      <input
        type="text"
        v-model="ingredienteActual"
        @keypress="handleKeyPress"
        placeholder="Ej: tomate, cebolla, pollo..."
        class="ingredient-input"
      />
      <button
        class="btn-buscador-recetas"
        @click="buscarRecetas"
        :disabled="ingredientes.length === 0 || carga"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        {{ carga ? "Buscando..." : "Buscar Recetas" }}
      </button>
    </div>

    <div v-if="error" class="error-message">
      {{ error }}
    </div>

    <div class="search-footer">
      <div class="dietary-filters">
        <label class="filter-option">
          <input type="checkbox" v-model="filters.vegetariano" />
          <span class="custom-checkbox"></span>
          Vegetariano
        </label>
        <label class="filter-option">
          <input type="checkbox" v-model="filters.vegano" />
          <span class="custom-checkbox"></span>
          Vegano
        </label>
        <label class="filter-option">
          <input type="checkbox" v-model="filters.sinGluten" />
          <span class="custom-checkbox"></span>
          Sin gluten
        </label>
      </div>
    </div>

    <div class="popular-ingredients">
      <div class="popular-header">
        <span class="popular-label">Ingredientes populares:</span>
      </div>
      <div class="ingredient-pills">
        <button
          v-for="(ingredient, index) in popularIngredients"
          :key="index"
          class="ingredient-pill"
          @click="addPopularIngredient(ingredient)"
        >
          <span class="pill-icon">{{ getIngredientIcon(ingredient) }}</span>
          {{ ingredient }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import api from "@/services/api";

export default {
  name: "RecipeSearch",
  data() {
    return {
      ingredientes: [],
      ingredienteActual: "",
      carga: false,
      error: null,
      popularIngredients: [
        "Tomate",
        "Cebolla",
        "Ajo",
        "Pasta",
        "Queso",
        "Pollo",
        "Arroz",
        "Huevo",
        "Leche",
        "Pan",
      ],
      filters: {
        vegetariano: false,
        vegano: false,
        sinGluten: false,
      },
    };
  },
  watch: {
    // Watch for changes in filters and trigger a new search
    filters: {
      handler() {
        // Solo buscar si hay ingredientes seleccionados
        if (this.ingredientes.length > 0) {
          this.buscarRecetas();
        }
      },
      deep: true, // Watch nested properties in the filters object
    },
  },
  methods: {
    handleKeyPress(event) {
      if (event.key === "Enter" || event.key === ",") {
        event.preventDefault();
        this.agregarIngrediente();
      }
    },
    agregarIngrediente() {
      const ingrediente = this.ingredienteActual.trim();
      if (ingrediente && !this.ingredientes.includes(ingrediente)) {
        this.ingredientes.push(ingrediente);
        this.ingredienteActual = "";
      }
    },
    removerIngredientes(index) {
      this.ingredientes.splice(index, 1);
    },
    addPopularIngredient(ingredient) {
      if (!this.ingredientes.includes(ingredient)) {
        this.ingredientes.push(ingredient);
        const button = event.target.closest(".ingredient-pill");
        if (button) {
          button.classList.add("added");
          setTimeout(() => button.classList.remove("added"), 300);
        }
      }
    },
    getIngredientIcon(ingredient) {
      const icons = {
        Tomate: "🍅",
        Cebolla: "🧅",
        Ajo: "🧄",
        Pasta: "🍝",
        Queso: "🧀",
        Pollo: "🍗",
        Arroz: "🍚",
        Huevo: "🥚",
        Leche: "🥛",
        Pan: "🍞",
      };
      return icons[ingredient] || "🌿";
    },
    async buscarRecetas() {
      console.log("🔍 Iniciando búsqueda...");
      console.log("📝 Ingredientes:", this.ingredientes);
      console.log("🔧 Filtros:", this.filters);

      // Verificar que hay ingredientes
      if (this.ingredientes.length === 0) {
        console.log("❌ No hay ingredientes para buscar");
        this.error =
          "Por favor agrega al menos un ingrediente para buscar recetas.";
        return;
      }

      this.carga = true;
      this.error = null;

      try {
        console.log("📡 Realizando llamada a la API...");
        const recetasEncontradas = await api.buscarRecetasPorIngrediente(
          this.ingredientes,
          this.filters // Pasar los filtros al servicio API
        );
        console.log("✅ Recetas encontradas:", recetasEncontradas.length);
        console.log("📊 Datos de recetas:", recetasEncontradas);

        this.$emit("search", recetasEncontradas);
        console.log("🚀 Evento 'search' emitido");
      } catch (error) {
        console.error("❌ Error al buscar recetas:", error);
        this.error =
          "Ocurrió un error al buscar recetas. Por favor intenta nuevamente.";
      } finally {
        this.carga = false;
        console.log("🏁 Búsqueda finalizada");
      }
    },
  },
};
</script>

<style scoped>
.buscador-ingredientes {
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05), 0 2px 6px rgba(0, 0, 0, 0.02);
  padding: 24px;
  margin-bottom: 32px;
  border: 1px solid rgba(0, 0, 0, 0.03);
}

.encabezado-busqueda {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.titulo-busqueda {
  font-size: 18px;
  font-weight: 600;
  color: #2a2a2a;
  margin: 0;
}

.tips-busqueda {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #8a8a8a;
}

.tips-busqueda svg {
  color: #c5c5c5;
}

.etiquetas-busqueda {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.etiqueda-ingrediente {
  display: inline-flex;
  align-items: center;
  background: #ff9f1c;
  color: white;
  font-size: 14px;
  font-weight: 500;
  padding: 8px 14px;
  border-radius: 50px;
  box-shadow: 0 2px 4px rgba(255, 159, 28, 0.2);
}

.remover-etiqueta {
  background: none;
  border: none;
  color: white;
  margin-left: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.8;
  transition: all 0.2s ease;
}

.remover-etiqueta:hover {
  opacity: 1;
}

.remover-etiqueta svg {
  width: 12px;
  height: 12px;
}

.cont-entrada-busqueda {
  display: flex;
  gap: 12px;
  position: relative;
}

.icono-entrada {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #c5c5c5;
}

.ingredient-input {
  flex: 1;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  padding: 14px 16px 14px 44px;
  font-size: 15px;
  outline: none;
  transition: all 0.3s ease;
  background: #fcfcfc;
}

.ingredient-input:focus {
  border-color: #ff9f1c;
  box-shadow: 0 0 0 3px rgba(255, 159, 28, 0.15);
  background: white;
}

.btn-buscador-recetas {
  background: #ff9f1c;
  color: white;
  border: none;
  border-radius: 12px;
  padding: 0 24px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(255, 159, 28, 0.25);
}

.btn-buscador-recetas:hover {
  background: #e78c0e;
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(255, 159, 28, 0.3);
}

.btn-buscador-recetas:active {
  transform: translateY(0);
}

.search-footer {
  margin-top: 16px;
}

.dietary-filters {
  display: flex;
  gap: 16px;
}

.filter-option {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #6a6a6a;
  cursor: pointer;
  position: relative;
}

.filter-option input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
}

.custom-checkbox {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
  background: white;
  position: relative;
  transition: all 0.2s ease;
}

.filter-option input:checked ~ .custom-checkbox {
  background: #ff9f1c;
  border-color: #ff9f1c;
}

.filter-option input:checked ~ .custom-checkbox::after {
  content: "";
  position: absolute;
  left: 5px;
  top: 2px;
  width: 4px;
  height: 8px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.error-message {
  color: #e74c3c;
  font-size: 14px;
  margin-top: 12px;
  text-align: center;
}

.popular-ingredients {
  margin-top: 8px;
}

.popular-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.popular-label {
  font-size: 14px;
  color: #6a6a6a;
  font-weight: 500;
}

.ingredient-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ingredient-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  background: rgba(255, 159, 28, 0.1);
  border-radius: 50px;
  font-size: 13px;
  color: #ff9f1c;
  text-decoration: none;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 159, 28, 0.15);
  cursor: pointer;
  margin: 2px;
  border: none;
  outline: none;
}

.ingredient-pill:hover {
  background: #ff9f1c;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(255, 159, 28, 0.2);
}

.ingredient-pill.added {
  animation: pulse 0.3s ease;
  background: #4caf50;
  color: white;
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}

.pill-icon {
  font-size: 14px;
}

@media (max-width: 768px) {
  .cont-entrada-busqueda {
    flex-direction: column;
  }

  .btn-buscador-recetas {
    width: 100%;
    justify-content: center;
  }

  .dietary-filters {
    flex-wrap: wrap;
    justify-content: center;
  }
}
</style>
