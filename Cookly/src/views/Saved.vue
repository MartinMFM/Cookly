<template>
    <div class="saved-recipes">
      <AppHeader />
      
      <div class="container">
        <div class="saved-header">
          <h1>Tus recetas guardadas</h1>
          <p v-if="!userIsPremium">Actualiza a Premium para desbloquear todas tus recetas guardadas</p>
        </div>
        
        <div v-if="loading" class="loading">
          <p>Cargando tus recetas...</p>
        </div>
        
        <div v-else>
          <div v-if="userIsPremium">
            <RecipesGrid 
              :recetas-filtradas="recetasGuardadas" 
              :mostrandoTodas="true" 
              :carga="false" 
            />
          </div>
          
          <div v-else class="premium-lock">
            <div class="lock-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
            </div>
            <h2>Contenido premium</h2>
            <p>Actualiza tu cuenta para acceder a todas tus recetas guardadas y disfrutar de beneficios exclusivos</p>
            
            <!-- Mostrar planes directamente aquí -->
            <div class="premium-plans">
              <div class="plan-card">
                <h3>Plan Mensual</h3>
                <p class="price">$60 <span>/mes</span></p>
                <ul class="features">
                  <li>Acceso a todas las recetas guardadas</li>
                  <li>Videos exclusivos de preparación</li>
                  <li>Filtrados avanzados</li>
                  <li>Descargas ilimitadas</li>
                </ul>
                <button class="plan-button" @click="selectPlan('monthly')">
                  Suscribirse
                </button>
              </div>
              
              <div class="plan-card recommended">
                <div class="recommended-badge">Recomendado</div>
                <h3>Plan Anual</h3>
                <p class="price">$600 <span>/año</span></p>
                <ul class="features">
                  <li>Todo lo del plan mensual</li>
                  <li>Ahorras más del 25%</li>
                  <li>Soporte prioritario</li>
                </ul>
                <button class="plan-button" @click="selectPlan('annual')">
                  Suscribirse
                </button>
              </div>
            </div>
            
            <div class="preview-section">
              <h3>Algunas de tus recetas guardadas</h3>
              <div class="preview-grid">
                <div class="preview-card" v-for="(receta, index) in recetasGuardadas.slice(0, 3)" :key="index">
                  <img :src="receta.imagen" :alt="receta.nombre" class="preview-image">
                  <div class="preview-overlay">
                    <p>{{ receta.nombre }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <AppFooter />
    </div>
  </template>
  
  <script>
  import { getAuth, onAuthStateChanged } from "firebase/auth";
  import { getFirestore, doc, getDoc, collection, query, where, getDocs } from "firebase/firestore";
  import AppHeader from "@/components/Header.vue";
  import AppFooter from "@/components/AppFooter.vue";
  import RecipesGrid from "@/components/sectionsHome/RecipesGrid.vue";
  
  export default {
    name: "SavedView",
    components: {
      AppHeader,
      AppFooter,
      RecipesGrid
    },
    data() {
      return {
        loading: true,
        recetasGuardadas: [],
        userIsPremium: false,
        authListener: null
      };
    },
    mounted() {
      this.setupAuthListener();
    },
    beforeUnmount() {
      if (this.authListener) {
        this.authListener();
      }
    },
    methods: {
        async setupAuthListener() {
            const auth = getAuth();
            this.authListener = onAuthStateChanged(auth, async (user) => {
                if (user) {
                try {
                    const db = getFirestore();
                    // Verificar si el usuario es premium
                    const userDoc = await getDoc(doc(db, "users", user.uid));
                    if (userDoc.exists()) {
                    this.userIsPremium = userDoc.data().isPremium || false;
                    } else {
                    // Si no existe el documento, crearlo con valores por defecto
                    await setDoc(doc(db, "users", user.uid), {
                        isPremium: false,
                        createdAt: new Date()
                    });
                    this.userIsPremium = false;
                    }
                    
                    // Obtener recetas guardadas
                    const savedQuery = query(
                    collection(db, "savedRecipes"),
                    where("userId", "==", user.uid)
                    );
                    
                    const savedSnapshot = await getDocs(savedQuery);
                    const savedRecipes = [];
                    
                    savedSnapshot.forEach(doc => {
                    savedRecipes.push(doc.data().recipe);
                    });
                    
                    this.recetasGuardadas = savedRecipes;
                    this.loading = false;
                    
                } catch (error) {
                    console.error("Error al cargar datos:", error);
                    this.loading = false;
                    // Mostrar mensaje de error al usuario
                    alert("Error al cargar tus recetas guardadas. Por favor intenta nuevamente.");
                }
                } else {
                this.$router.push("/login");
                }
            });
        },
      
      selectPlan(planType) {
        console.log('Plan seleccionado:', planType);
        // if (planType === 'monthly') {
        //   window.location.href = '';
        // } else {
        //   window.location.href = '';
        // }
        alert(`Has seleccionado el plan ${planType}. Redirigiendo a pasarela de pago...`);
      }
    }
  };
  </script>
  
  <style scoped>
  .saved-recipes {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
  
  .container {
    flex: 1;
    max-width: 1200px;
    margin: 0 auto;
    padding: 40px 20px;
  }
  
  .saved-header {
    text-align: center;
    margin-bottom: 40px;
  }
  
  .saved-header h1 {
    font-size: 2.5rem;
    color: #ff9f1c;
    margin-bottom: 10px;
  }
  
  .saved-header p {
    color: #666;
    font-size: 1.1rem;
  }
  
  .loading {
    text-align: center;
    padding: 40px;
    color: #666;
  }
  
  .premium-lock {
    text-align: center;
    padding: 40px 20px;
    background: #fff9f0;
    border-radius: 12px;
    margin-bottom: 40px;
  }
  
  .lock-icon {
    margin-bottom: 20px;
  }
  
  .lock-icon svg {
    color: #ff9f1c;
  }
  
  .premium-lock h2 {
    font-size: 2rem;
    color: #333;
    margin-bottom: 10px;
  }
  
  .premium-lock p {
    color: #666;
    font-size: 1.1rem;
    max-width: 600px;
    margin: 0 auto 30px;
  }
  
  /* Estilos para los planes premium */
  .premium-plans {
    display: flex;
    justify-content: center;
    gap: 30px;
    margin: 40px 0;
    flex-wrap: wrap;
  }
  
  .plan-card {
    background: white;
    border-radius: 12px;
    padding: 30px;
    width: 300px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    position: relative;
    transition: transform 0.3s ease;
  }
  
  .plan-card:hover {
    transform: translateY(-5px);
  }
  
  .plan-card.recommended {
    border: 2px solid #ff9f1c;
  }
  
  .recommended-badge {
    position: absolute;
    top: -12px;
    right: 20px;
    background: #ff9f1c;
    color: white;
    padding: 5px 15px;
    border-radius: 20px;
    font-size: 0.9rem;
    font-weight: bold;
  }
  
  .plan-card h3 {
    font-size: 1.5rem;
    color: #333;
    margin-bottom: 15px;
  }
  
  .price {
    font-size: 2rem;
    font-weight: bold;
    color: #ff9f1c;
    margin-bottom: 20px;
  }
  
  .price span {
    font-size: 1rem;
    color: #666;
    font-weight: normal;
  }
  
  .features {
    list-style: none;
    padding: 0;
    margin: 0 0 25px 0;
    text-align: left;
  }
  
  .features li {
    margin-bottom: 10px;
    padding-left: 25px;
    position: relative;
  }
  
  .features li:before {
    content: "✓";
    position: absolute;
    left: 0;
    color: #4CAF50;
    font-weight: bold;
  }
  
  .plan-button {
    width: 100%;
    padding: 12px;
    background: #ff9f1c;
    color: white;
    border: none;
    border-radius: 6px;
    font-size: 1.1rem;
    font-weight: bold;
    cursor: pointer;
    transition: background 0.3s ease;
  }
  
  .plan-button:hover {
    background: #e68a00;
  }
  
  /* Estilos para la vista previa */
  .preview-section {
    margin-top: 40px;
  }
  
  .preview-section h3 {
    font-size: 1.5rem;
    color: #333;
    margin-bottom: 20px;
  }
  
  .preview-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
  }
  
  .preview-card {
    position: relative;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
    height: 200px;
  }
  
  .preview-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .preview-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
    padding: 20px;
    color: white;
  }
  
  .preview-overlay p {
    margin: 0;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
  }
  
  @media (max-width: 768px) {
    .premium-plans {
      flex-direction: column;
      align-items: center;
    }
    
    .plan-card {
      width: 100%;
      max-width: 350px;
    }
    
    .saved-header h1 {
      font-size: 2rem;
    }
  }
  </style>