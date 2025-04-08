<template>
    <div class="cont-detalle-receta">
      <div class="encabezado-receta">
        <button class="boton-volver" @click="$router.go(-1)">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Volver
        </button>
        <h1 class="receta-titulo">{{ receta.nombre }}</h1>
        <div class="meta-receta">
          <span class="meta-item">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            {{ receta.duracion }}
          </span>
          <span class="meta-item">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
            </svg>
            {{ receta.valoracion }}
          </span>
          <span class="meta-item">{{ receta.dificultad }}</span>
          <span class="meta-item">{{ receta.nacionalidad }}</span>
        </div>
      </div>
  
      <div class="receta-contenido">
        <div class="cont-receta-imagen">
          <img :src="receta.imagen" :alt="receta.nombre" class="receta-imagen" />
        </div>
  
        <div class="detalles-receta">
          <div class="seccion-ingredientes">
            <h2>Ingredientes</h2>
            <ul class="lista-ingredientes">
              <li v-for="(ingredient, index) in receta.ingredientes" :key="index">
                {{ ingredient.nombre }} - {{ ingredient.cantidad }}
              </li>
            </ul>
          </div>
  
          <div class="seccion-instrucciones">
            <h2>Preparación</h2>
            <ol class="lista-instrucciones">
              <li v-for="(step, index) in receta.pasos" :key="index">
                {{ step }}
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import api from '@/services/api';
  
  export default {
    name: 'RecipeDetail',
    data() {
      return {
        receta: {},
        loading: true,
        error: null
      }
    },
    async created() {
      try {
        const recetaId = this.$route.params.id;
        const todasRecetas = await api.obtenerRecetas();
        this.receta = todasRecetas.find(r => r.id == recetaId) || {};
        
        if (!this.receta.id) {
          this.error = 'Receta no encontrada';
        }
      } catch (error) {
        this.error = 'Error al cargar la receta';
        console.error(error);
      } finally {
        this.loading = false;
      }
    }
  }
  </script>
  
  <style scoped>
  .cont-detalle-receta {
    max-width: 1200px;
    margin: 0 auto;
    padding: 40px 20px;
  }
  
  .boton-volver {
    display: flex;
    align-items: center;
    gap: 8px;
    background: none;
    border: none;
    color: #ff9f1c;
    font-size: 16px;
    cursor: pointer;
    margin-bottom: 20px;
    padding: 8px 0;
  }
  
  .encabezado-receta {
    margin-bottom: 40px;
  }
  
  .receta-titulo {
    font-size: 36px;
    font-weight: 700;
    color: #2a2a2a;
    margin-bottom: 16px;
  }
  
  .meta-receta {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
  }
  
  .meta-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 16px;
    color: #6a6a6a;
  }
  
  .meta-item svg {
    color: #ff9f1c;
  }
  
  .receta-contenido {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
  }
  
  .cont-receta-imagen {
    position: relative;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    height: 400px;
  }
  
  .receta-imagen {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .detalles-receta {
    display: flex;
    flex-direction: column;
    gap: 30px;
  }
  
  .seccion-ingredientes, .seccion-instrucciones {
    background: white;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  }
  
  h2 {
    font-size: 24px;
    font-weight: 600;
    color: #2a2a2a;
    margin-bottom: 16px;
    padding-bottom: 8px;
    border-bottom: 2px solid #ff9f1c;
  }
  
  .lista-ingredientes {
    list-style: none;
    padding-left: 0;
  }
  
  .lista-ingredientes li {
    padding: 8px 0;
    border-bottom: 1px solid #f0f0f0;
    display: flex;
    justify-content: space-between;
  }
  
  .lista-instrucciones {
    padding-left: 20px;
  }
  
  .lista-instrucciones li {
    margin-bottom: 12px;
    line-height: 1.6;
  }
  
  @media (max-width: 768px) {
    .receta-contenido {
      grid-template-columns: 1fr;
    }
    
    .receta-titulo {
      font-size: 28px;
    }
  }
  </style>