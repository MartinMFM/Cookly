const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
const PORT = 3000;

// Cargar las recetas desde el archivo JSON
const recetasPath = path.join(__dirname, "data", "recetas.json");
const recetas = JSON.parse(fs.readFileSync(recetasPath, "utf-8"));

// Función para normalizar ingredientes (quitar la "s" final y convertir a minúsculas)
const normalizarIngrediente = (ingrediente) => {
  return ingrediente.toLowerCase().replace(/s$/, ""); // Quita la "s" final
};

// Endpoint para obtener todas las recetas
app.get("/recetas", (req, res) => {
  res.json(recetas);
});

// Endpoint para filtrar recetas con múltiples parámetros
app.get("/recetas/filtrar", (req, res) => {
  const {
    ingredientes,
    duracion,
    nacionalidad,
    caloriasMax,
    caloriasMin,
    tiempoPreparacionMax,
    tiempoPreparacionMin,
    dificultad,
  } = req.query;

  let recetasFiltradas = [...recetas];

  // Filtro por ingredientes (explícitos o implícitos)
  if (ingredientes) {
    const ingredientesArray = ingredientes
      .split(",")
      .map((ing) => normalizarIngrediente(ing.trim())); // Normalizar ingredientes del usuario

    recetasFiltradas = recetasFiltradas.filter((receta) => {
      const ingredientesReceta = receta.ingredientes.map(
        (ing) => normalizarIngrediente(ing.nombre) // Normalizar ingredientes de la receta
      );
      return ingredientesArray.every((ingrediente) =>
        ingredientesReceta.includes(ingrediente)
      );
    });
  }

  // Filtro por duración
  if (duracion) {
    recetasFiltradas = recetasFiltradas.filter((receta) => {
      const duracionReceta = parseInt(receta.duracion); // Extraer el número de la duración
      return duracionReceta <= parseInt(duracion);
    });
  }

  // Filtro por nacionalidad
  if (nacionalidad) {
    recetasFiltradas = recetasFiltradas.filter(
      (receta) =>
        receta.nacionalidad.toLowerCase() === nacionalidad.toLowerCase()
    );
  }

  // Filtro por calorías (rango)
  if (caloriasMin && caloriasMax) {
    recetasFiltradas = recetasFiltradas.filter(
      (receta) =>
        receta.calorias >= parseInt(caloriasMin) &&
        receta.calorias <= parseInt(caloriasMax)
    );
  }

  // Filtro por tiempo de preparación (rango)
  if (tiempoPreparacionMin && tiempoPreparacionMax) {
    recetasFiltradas = recetasFiltradas.filter(
      (receta) =>
        receta.tiempo_preparacion >= parseInt(tiempoPreparacionMin) &&
        receta.tiempo_preparacion <= parseInt(tiempoPreparacionMax)
    );
  }

  // Filtro por dificultad
  if (dificultad) {
    recetasFiltradas = recetasFiltradas.filter(
      (receta) => receta.dificultad.toLowerCase() === dificultad.toLowerCase()
    );
  }

  res.json(recetasFiltradas);
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
