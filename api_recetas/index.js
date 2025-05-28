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
let recetas = JSON.parse(fs.readFileSync(recetasPath, "utf-8"));

// Función para guardar recetas en el archivo JSON
const guardarRecetas = (recetasActualizadas) => {
  try {
    fs.writeFileSync(recetasPath, JSON.stringify(recetasActualizadas, null, 2));
    return true;
  } catch (error) {
    console.error("Error al guardar recetas:", error);
    return false;
  }
};

// Función para generar el siguiente ID disponible
const obtenerSiguienteId = () => {
  if (recetas.length === 0) return 1;
  const maxId = Math.max(...recetas.map((receta) => receta.id));
  return maxId + 1;
};

// Función para normalizar ingredientes (quitar la "s" final y convertir a minúsculas)
const normalizarIngrediente = (ingrediente) => {
  return ingrediente.toLowerCase().replace(/s$/, ""); // Quita la "s" final
};

// Función para validar los datos de la receta
const validarReceta = (receta) => {
  const errores = [];

  // Campos obligatorios
  if (!receta.nombre || receta.nombre.trim() === "") {
    errores.push("El nombre de la receta es obligatorio");
  }

  if (
    !receta.ingredientes ||
    !Array.isArray(receta.ingredientes) ||
    receta.ingredientes.length === 0
  ) {
    errores.push("La receta debe tener al menos un ingrediente");
  } else {
    // Validar estructura de ingredientes
    receta.ingredientes.forEach((ing, index) => {
      if (!ing.nombre || !ing.cantidad) {
        errores.push(
          `El ingrediente ${index + 1} debe tener nombre y cantidad`
        );
      }
    });
  }

  if (
    !receta.pasos ||
    !Array.isArray(receta.pasos) ||
    receta.pasos.length === 0
  ) {
    errores.push("La receta debe tener al menos un paso de preparación");
  }

  if (!receta.nacionalidad || receta.nacionalidad.trim() === "") {
    errores.push("La nacionalidad es obligatoria");
  }

  if (!receta.duracion || receta.duracion.trim() === "") {
    errores.push("La duración es obligatoria");
  }

  // Validar tipos de datos opcionales
  if (receta.vegana !== undefined && typeof receta.vegana !== "boolean") {
    errores.push("El campo vegana debe ser true o false");
  }

  if (
    receta.vegetariana !== undefined &&
    typeof receta.vegetariana !== "boolean"
  ) {
    errores.push("El campo vegetariana debe ser true o false");
  }

  if (
    receta.calorias !== undefined &&
    (isNaN(receta.calorias) || receta.calorias < 0)
  ) {
    errores.push("Las calorías deben ser un número positivo");
  }

  if (
    receta.valoracion !== undefined &&
    (isNaN(receta.valoracion) || receta.valoracion < 0 || receta.valoracion > 5)
  ) {
    errores.push("La valoración debe ser un número entre 0 y 5");
  }

  return errores;
};

// Endpoint para obtener todas las recetas
app.get("/recetas", (req, res) => {
  res.json(recetas);
});

// Endpoint para obtener una receta por ID
app.get("/recetas/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const receta = recetas.find((r) => r.id === id);

  if (!receta) {
    return res.status(404).json({
      error: "Receta no encontrada",
      message: `No se encontró una receta con ID ${id}`,
    });
  }

  res.json(receta);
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
      return ingredientesArray.some((ingrediente) =>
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

// Endpoint POST para crear una nueva receta
app.post("/recetas", (req, res) => {
  try {
    const datosReceta = req.body;

    // Validar datos de entrada
    const errores = validarReceta(datosReceta);
    if (errores.length > 0) {
      return res.status(400).json({
        error: "Datos de receta inválidos",
        errores: errores,
      });
    }

    // Generar nuevo ID
    const nuevoId = obtenerSiguienteId();

    // Valores por defecto para campos opcionales
    const nuevaReceta = {
      id: nuevoId,
      nombre: datosReceta.nombre.trim(),
      ingredientes: datosReceta.ingredientes,
      nacionalidad: datosReceta.nacionalidad.trim(),
      duracion: datosReceta.duracion.trim(),
      vegana: datosReceta.vegana || false,
      vegetariana: datosReceta.vegetariana || false,
      imagen:
        datosReceta.imagen ||
        "https://via.placeholder.com/400x300?text=Sin+Imagen",
      pasos: datosReceta.pasos,
      url: datosReceta.url || "",
      dificultad: datosReceta.dificultad || "Media",
      tipo_comida: datosReceta.tipo_comida || "Principal",
      calorias: datosReceta.calorias || 0,
      etiquetas: datosReceta.etiquetas || [],
      ocasion: datosReceta.ocasion || [],
      temporada: datosReceta.temporada || ["todo el año"],
      equipamiento: datosReceta.equipamiento || [],
      valoracion: datosReceta.valoracion || 0,
      veces_preparada: datosReceta.veces_preparada || 0,
      tiempo_preparacion: datosReceta.tiempo_preparacion || "0 minutos",
      tiempo_coccion: datosReceta.tiempo_coccion || "0 minutos",
      alergenos: datosReceta.alergenos || [],
      notas: datosReceta.notas || "",
      youtube: datosReceta.youtube || [],
      porciones: datosReceta.porciones || 4,
    };

    // Agregar nueva receta al array
    recetas.push(nuevaReceta);

    // Guardar cambios en archivo
    if (guardarRecetas(recetas)) {
      res.status(201).json({
        success: true,
        message: "Receta creada exitosamente",
        receta: nuevaReceta,
      });
    } else {
      // Revertir cambio si no se pudo guardar
      recetas.pop();
      res.status(500).json({
        error: "Error al guardar la receta",
        message: "No se pudo guardar la receta en el archivo",
      });
    }
  } catch (error) {
    console.error("Error en POST /recetas:", error);
    res.status(500).json({
      error: "Error interno del servidor",
      message: "Ocurrió un error inesperado al crear la receta",
    });
  }
});

// Endpoint PUT para crear o actualizar una receta
app.put("/recetas/:id?", (req, res) => {
  try {
    const id = req.params.id ? parseInt(req.params.id) : null;
    const datosReceta = req.body;

    // Validar datos de entrada
    const errores = validarReceta(datosReceta);
    if (errores.length > 0) {
      return res.status(400).json({
        error: "Datos de receta inválidos",
        errores: errores,
      });
    }

    // Valores por defecto para campos opcionales
    const recetaCompleta = {
      nombre: datosReceta.nombre.trim(),
      ingredientes: datosReceta.ingredientes,
      nacionalidad: datosReceta.nacionalidad.trim(),
      duracion: datosReceta.duracion.trim(),
      vegana: datosReceta.vegana || false,
      vegetariana: datosReceta.vegetariana || false,
      imagen:
        datosReceta.imagen ||
        "https://via.placeholder.com/400x300?text=Sin+Imagen",
      pasos: datosReceta.pasos,
      url: datosReceta.url || "",
      dificultad: datosReceta.dificultad || "Medio",
      tipo_comida: datosReceta.tipo_comida || "Principal",
      calorias: datosReceta.calorias || 0,
      etiquetas: datosReceta.etiquetas || [],
      ocasion: datosReceta.ocasion || [],
      temporada: datosReceta.temporada || ["todo el año"],
      equipamiento: datosReceta.equipamiento || [],
      valoracion: datosReceta.valoracion || 0,
      veces_preparada: datosReceta.veces_preparada || 0,
      tiempo_preparacion: datosReceta.tiempo_preparacion || "0 minutos",
      tiempo_coccion: datosReceta.tiempo_coccion || "0 minutos",
      alergenos: datosReceta.alergenos || [],
      notas: datosReceta.notas || "",
      youtube: datosReceta.youtube || [],
      porciones: datosReceta.porciones || 4,
    };

    if (id) {
      // Actualizar receta existente
      const indiceReceta = recetas.findIndex((r) => r.id === id);

      if (indiceReceta === -1) {
        return res.status(404).json({
          error: "Receta no encontrada",
          message: `No se encontró una receta con ID ${id}`,
        });
      }

      // Mantener el ID original
      recetaCompleta.id = id;
      recetas[indiceReceta] = recetaCompleta;

      // Guardar en archivo
      if (guardarRecetas(recetas)) {
        res.json({
          message: "Receta actualizada exitosamente",
          receta: recetaCompleta,
        });
      } else {
        res.status(500).json({
          error: "Error interno del servidor",
          message: "No se pudo guardar la receta actualizada",
        });
      }
    } else {
      // Crear nueva receta
      recetaCompleta.id = obtenerSiguienteId();
      recetas.push(recetaCompleta);

      // Guardar en archivo
      if (guardarRecetas(recetas)) {
        res.status(201).json({
          message: "Receta creada exitosamente",
          receta: recetaCompleta,
        });
      } else {
        res.status(500).json({
          error: "Error interno del servidor",
          message: "No se pudo guardar la nueva receta",
        });
      }
    }
  } catch (error) {
    console.error("Error en PUT /recetas:", error);
    res.status(500).json({
      error: "Error interno del servidor",
      message: "Ocurrió un error inesperado al procesar la receta",
    });
  }
});

// Endpoint DELETE para eliminar una receta

// Endpoint DELETE para eliminar una receta
app.delete("/recetas/:id", (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const indiceReceta = recetas.findIndex((r) => r.id === id);

    if (indiceReceta === -1) {
      return res.status(404).json({
        error: "Receta no encontrada",
        message: `No se encontró una receta con ID ${id}`,
      });
    }

    const recetaEliminada = recetas.splice(indiceReceta, 1)[0];

    // Guardar cambios en archivo
    if (guardarRecetas(recetas)) {
      res.json({
        message: "Receta eliminada exitosamente",
        receta: recetaEliminada,
      });
    } else {
      res.status(500).json({
        error: "Error interno del servidor",
        message: "No se pudo eliminar la receta",
      });
    }
  } catch (error) {
    console.error("Error en DELETE /recetas:", error);
    res.status(500).json({
      error: "Error interno del servidor",
      message: "Ocurrió un error inesperado al eliminar la receta",
    });
  }
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
