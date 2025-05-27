<template>
  <div class="admin-panel">
    <AppHeader />

    <main class="admin-content">
      <div class="container">
        <!-- Header del panel -->
        <div class="admin-header">
          <h1 class="admin-title">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="admin-icon"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <circle cx="8.5" cy="8.5" r="1.5"></circle>
              <path d="M21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path>
            </svg>
            Panel de Administración
          </h1>
          <p class="admin-subtitle">
            Gestiona y administra la plataforma Cookly
          </p>
        </div>

        <!-- Tarjetas de estadísticas -->
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon users">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <div class="stat-info">
              <h3>{{ userCount || "Cargando..." }}</h3>
              <p>Usuarios Registrados</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon recipes">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"
                ></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
            </div>
            <div class="stat-info">
              <h3>{{ recipeCount || "Cargando..." }}</h3>
              <p>Recetas Disponibles</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon premium">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <polygon
                  points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                ></polygon>
              </svg>
            </div>
            <div class="stat-info">
              <h3>{{ premiumCount || "Cargando..." }}</h3>
              <p>Usuarios Premium</p>
            </div>
          </div>
        </div>
        <!-- Secciones de administración -->
        <div class="admin-sections">
          <div class="section-card">
            <h2>Gestión de Usuarios</h2>
            <p>Administra usuarios, permisos y cuentas premium</p>
            <button class="admin-btn primary" @click="openUsersModal">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
              </svg>
              Gestionar Usuarios
            </button>
          </div>

          <div class="section-card">
            <h2>Gestión de Recetas</h2>
            <p>Crear, editar y administrar recetas de la plataforma</p>
            <button class="admin-btn secondary" @click="openRecipesModal">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"
                ></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
              </svg>
              Gestionar Recetas
            </button>
          </div>

          <div class="section-card">
            <h2>Gestión Premium</h2>
            <p>Administra suscripciones y cuentas premium</p>
            <button class="admin-btn tertiary" @click="openPremiumModal">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <polygon
                  points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                ></polygon>
              </svg>
              Gestionar Premium
            </button>
          </div>
        </div>

        <!-- Modal de Gestión de Usuarios -->
        <div
          v-if="showUsersModal"
          class="modal-overlay"
          @click="closeUsersModal"
        >
          <div class="modal-content" @click.stop>
            <div class="modal-header">
              <h2>Gestión de Usuarios</h2>
              <button class="close-btn" @click="closeUsersModal">×</button>
            </div>
            <div class="modal-body">
              <div class="search-bar">
                <input
                  v-model="userSearchTerm"
                  type="text"
                  placeholder="Buscar usuarios por email..."
                  class="search-input"
                />
              </div>
              <div class="users-table">
                <div class="table-header">
                  <div>Usuario</div>
                  <div>Registro</div>
                  <div>Acciones</div>
                </div>
                <div
                  v-for="user in filteredUsers"
                  :key="user.id"
                  class="table-row"
                >
                  <div class="user-cell">
                    <div class="user-main-info">
                      <strong>{{ user.email }}</strong>
                      <span class="user-name">{{
                        user.name || user.displayName || "Sin nombre"
                      }}</span>
                    </div>
                    <div class="user-badges">
                      <span
                        :class="[
                          'status-badge',
                          user.isAdmin ? 'admin' : 'user',
                        ]"
                      >
                        {{ user.isAdmin ? "Admin" : "Usuario" }}
                      </span>
                    </div>
                  </div>
                  <div class="date-cell">
                    <div class="date-info">
                      <span class="date-main">{{
                        formatDate(user.createdAt)
                      }}</span>
                      <span class="date-sub">{{
                        getTimeAgo(user.createdAt)
                      }}</span>
                    </div>
                  </div>
                  <div class="action-buttons">
                    <button
                      class="action-btn toggle-admin"
                      @click="toggleAdmin(user)"
                    >
                      {{ user.isAdmin ? "Quitar Admin" : "Hacer Admin" }}
                    </button>
                    <button
                      class="action-btn edit-user"
                      @click="editUser(user)"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                      >
                        <path
                          d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
                        ></path>
                        <path
                          d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
                        ></path>
                      </svg>
                      Modificar
                    </button>
                    <button
                      class="action-btn delete-user"
                      @click="deleteUser(user)"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                      >
                        <polyline points="3,6 5,6 21,6"></polyline>
                        <path
                          d="M19,6v14a2,2,0,0,1-2,2H7a2,2,0,0,1-2-2V6m3,0V4a2,2,0,0,1,2-2h4a2,2,0,0,1,2,2V6"
                        ></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                      </svg>
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Modal de Gestión de Recetas -->
        <div
          v-if="showRecipesModal"
          class="modal-overlay"
          @click="closeRecipesModal"
        >
          <div class="modal-content" @click.stop>
            <div class="modal-header">
              <h2>Gestión de Recetas</h2>
              <button class="close-btn" @click="closeRecipesModal">×</button>
            </div>
            <div class="modal-body">
              <div class="recipes-controls">
                <div class="search-bar">
                  <input
                    v-model="recipeSearchTerm"
                    type="text"
                    placeholder="Buscar recetas..."
                    class="search-input"
                  />
                </div>
                <button class="admin-btn primary" @click="openRecipeForm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                  Nueva Receta
                </button>
              </div>
              <div class="recipes-grid">
                <div
                  v-for="recipe in filteredRecipes"
                  :key="recipe.id"
                  class="recipe-card"
                >
                  <img
                    :src="recipe.imagen"
                    :alt="recipe.nombre"
                    class="recipe-image"
                  />
                  <div class="recipe-info">
                    <h3>{{ recipe.nombre }}</h3>
                    <p>{{ recipe.descripcion }}</p>
                    <div class="recipe-actions">
                      <button
                        class="action-btn edit"
                        @click="editRecipe(recipe)"
                      >
                        Editar
                      </button>
                      <button
                        class="action-btn delete"
                        @click="deleteRecipe(recipe)"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- Modal de Gestión Premium -->
        <div
          v-if="showPremiumModal"
          class="modal-overlay"
          @click="closePremiumModal"
        >
          <div class="modal-content premium-modal" @click.stop>
            <div class="modal-header">
              <h2>Gestión de Usuarios Premium</h2>
              <button class="close-btn" @click="closePremiumModal">×</button>
            </div>
            <div class="modal-body">
              <!-- Estadísticas Premium -->
              <div class="premium-stats">
                <div class="stat-item">
                  <div class="stat-icon">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <polygon
                        points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                      ></polygon>
                    </svg>
                  </div>
                  <div class="stat-info">
                    <h3>{{ premiumUsers.length }}</h3>
                    <p>Usuarios Premium Activos</p>
                  </div>
                </div>
                <div class="stat-item">
                  <div class="stat-icon">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <path
                        d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
                      ></path>
                      <circle cx="9" cy="7" r="4"></circle>
                    </svg>
                  </div>
                  <div class="stat-info">
                    <h3>{{ regularUsers.length }}</h3>
                    <p>Usuarios Regulares</p>
                  </div>
                </div>
                <div class="stat-item">
                  <div class="stat-icon">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <circle cx="12" cy="12" r="10"></circle>
                      <path d="M12 6v6l4 2"></path>
                    </svg>
                  </div>
                  <div class="stat-info">
                    <h3>{{ getExpiringSubscriptions() }}</h3>
                    <p>Suscripciones por Vencer</p>
                  </div>
                </div>
              </div>

              <!-- Tabla de Usuarios Premium -->
              <div class="premium-section">
                <h3>Usuarios Premium Activos</h3>
                <div class="premium-table">
                  <div class="table-header">
                    <div>Usuario</div>
                    <div>Plan</div>
                    <div>Estado</div>
                    <div>Próximo Pago</div>
                    <div>Acciones</div>
                  </div>
                  <div
                    v-for="user in premiumUsers"
                    :key="user.id"
                    class="table-row premium-row"
                  >
                    <div class="user-cell">
                      <div class="user-main-info">
                        <strong>{{ user.email }}</strong>
                        <span class="user-name">{{
                          user.displayName || user.name || "Sin nombre"
                        }}</span>
                      </div>
                      <div class="premium-badge">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                          ></polygon>
                        </svg>
                        Premium
                      </div>
                    </div>
                    <div class="plan-cell">
                      <span class="plan-name">{{
                        user.premium?.plan || user.plan || "Plan Básico"
                      }}</span>
                      <span class="plan-price">{{
                        getPlanPrice(user.premium?.plan || user.plan)
                      }}</span>
                    </div>
                    <div class="status-cell">
                      <span
                        :class="[
                          'subscription-status',
                          getSubscriptionStatus(user),
                        ]"
                      >
                        {{ getSubscriptionStatusText(user) }}
                      </span>
                    </div>
                    <div class="payment-cell">
                      <div v-if="user.nextPayment" class="payment-info">
                        <span class="payment-date">{{
                          formatDate(user.nextPayment)
                        }}</span>
                        <span class="payment-method">{{
                          user.premium?.paymentMethod || "PayPal"
                        }}</span>
                      </div>
                      <div v-else class="no-payment">
                        <span>Sin información</span>
                      </div>
                    </div>
                    <div class="action-buttons">
                      <button
                        class="action-btn view-details"
                        @click="viewPremiumDetails(user)"
                      >
                        Ver Detalles
                      </button>
                      <button
                        class="action-btn downgrade"
                        @click="togglePremium(user)"
                      >
                        Quitar Premium
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Sección de Usuarios Regulares -->
              <div class="regular-section">
                <h3>Promocionar a Premium</h3>
                <div class="search-bar">
                  <input
                    v-model="premiumSearchTerm"
                    type="text"
                    placeholder="Buscar usuarios regulares..."
                    class="search-input"
                  />
                </div>
                <div class="regular-users-list">
                  <div
                    v-for="user in filteredRegularUsers.slice(0, 10)"
                    :key="user.id"
                    class="regular-user-item"
                  >
                    <div class="user-info">
                      <span class="user-email">{{ user.email }}</span>
                      <span class="user-name">{{
                        user.displayName || user.name || "Sin nombre"
                      }}</span>
                      <span class="user-date"
                        >Registrado {{ getTimeAgo(user.createdAt) }}</span
                      >
                    </div>
                    <button
                      class="action-btn upgrade"
                      @click="togglePremium(user)"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                      >
                        <polygon
                          points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                        ></polygon>
                      </svg>
                      Hacer Premium
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<script>
import AppHeader from "@/components/Header.vue";
import AppFooter from "@/components/AppFooter.vue";
import {
  getFirestore,
  collection,
  getDocs,
  query,
  where,
  doc,
  updateDoc,
  deleteDoc,
  addDoc,
} from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getFunctions, httpsCallable } from "firebase/functions";
import api from "@/services/api";

export default {
  name: "AdminPanel",
  components: {
    AppHeader,
    AppFooter,
  },
  data() {
    return {
      userCount: 0,
      recipeCount: 0,
      premiumCount: 0,
      loading: true,

      // Modal states
      showUsersModal: false,
      showRecipesModal: false,
      showPremiumModal: false,
      showEditRecipeModal: false,
      showEditUserModal: false,

      // Data arrays
      users: [],
      recipes: [],

      // Search terms
      userSearchTerm: "",
      recipeSearchTerm: "",
      premiumSearchTerm: "",

      // Edit recipe data
      editingRecipe: {
        id: null,
        nombre: "",
        descripcion: "",
        ingredientes: [],
        instrucciones: [],
        tiempo_preparacion: "",
        dificultad: "",
        porciones: "",
        categoria: "",
        tipo_comida: "",
        nacionalidad: "",
        imagen: "",
        calorias: "",
        proteinas: "",
        carbohidratos: "",
        grasas: "",
        fibra: "",
        azucar: "",
        sodio: "",
        precio_ingredientes: "",
        tiempo_coccion: "",
        etiquetas: [],
        es_premium: false,
      },
      newIngredient: "",
      newInstruction: "",
      newTag: "",
    };
  },
  computed: {
    filteredUsers() {
      if (!this.userSearchTerm) return this.users;
      return this.users.filter(
        (user) =>
          user.email
            .toLowerCase()
            .includes(this.userSearchTerm.toLowerCase()) ||
          (user.displayName &&
            user.displayName
              .toLowerCase()
              .includes(this.userSearchTerm.toLowerCase()))
      );
    },
    filteredRecipes() {
      if (!this.recipeSearchTerm) return this.recipes;
      return this.recipes.filter((recipe) =>
        recipe.nombre
          .toLowerCase()
          .includes(this.recipeSearchTerm.toLowerCase())
      );
    },
    premiumUsers() {
      return this.users.filter((user) => user.isPremium === true);
    },
    regularUsers() {
      return this.users.filter((user) => user.isPremium !== true);
    },
    filteredRegularUsers() {
      if (!this.premiumSearchTerm) return this.regularUsers;
      return this.regularUsers.filter(
        (user) =>
          user.email
            .toLowerCase()
            .includes(this.premiumSearchTerm.toLowerCase()) ||
          (user.displayName &&
            user.displayName
              .toLowerCase()
              .includes(this.premiumSearchTerm.toLowerCase()))
      );
    },
  },
  async mounted() {
    // Scroll al top de la página
    window.scrollTo({ top: 0, behavior: "smooth" });

    await this.loadStatistics();
    await this.loadUsers();
    await this.loadRecipes();
  },
  methods: {
    async loadStatistics() {
      try {
        const db = getFirestore();

        // Cargar estadísticas de usuarios
        const usersSnapshot = await getDocs(collection(db, "users"));
        this.userCount = usersSnapshot.size;

        // Contar usuarios premium
        let premiumCount = 0;
        usersSnapshot.forEach((doc) => {
          if (doc.data().isPremium === true) {
            premiumCount++;
          }
        });
        this.premiumCount = premiumCount;

        // Cargar total de recetas desde la API
        const recipes = await api.obtenerRecetas();
        this.recipeCount = recipes.length;
      } catch (error) {
        console.error("Error cargando estadísticas:", error);
      } finally {
        this.loading = false;
      }
    },

    async loadUsers() {
      try {
        const db = getFirestore();
        const usersSnapshot = await getDocs(collection(db, "users"));
        this.users = usersSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
      } catch (error) {
        console.error("Error cargando usuarios:", error);
      }
    },

    async loadRecipes() {
      try {
        this.recipes = await api.obtenerRecetas();
      } catch (error) {
        console.error("Error cargando recetas:", error);
      }
    },

    // Modal methods
    openUsersModal() {
      console.log("Abriendo modal de usuarios...");
      this.showUsersModal = true;
      console.log("showUsersModal:", this.showUsersModal);
    },

    closeUsersModal() {
      this.showUsersModal = false;
    },

    openRecipesModal() {
      this.showRecipesModal = true;
    },

    closeRecipesModal() {
      this.showRecipesModal = false;
    },

    openPremiumModal() {
      this.showPremiumModal = true;
    },

    closePremiumModal() {
      this.showPremiumModal = false;
    },

    // Edit Recipe Modal methods
    closeEditRecipeModal() {
      this.showEditRecipeModal = false;
      this.resetEditingRecipe();
    },

    resetEditingRecipe() {
      this.editingRecipe = {
        id: null,
        nombre: "",
        descripcion: "",
        ingredientes: [],
        instrucciones: [],
        tiempo_preparacion: "",
        dificultad: "",
        porciones: "",
        categoria: "",
        tipo_comida: "",
        nacionalidad: "",
        imagen: "",
        calorias: "",
        proteinas: "",
        carbohidratos: "",
        grasas: "",
        fibra: "",
        azucar: "",
        sodio: "",
        precio_ingredientes: "",
        tiempo_coccion: "",
        etiquetas: [],
        es_premium: false,
      };
      this.newIngredient = "";
      this.newInstruction = "";
      this.newTag = "";
    },

    addIngredient() {
      if (this.newIngredient.trim()) {
        this.editingRecipe.ingredientes.push(this.newIngredient.trim());
        this.newIngredient = "";
      }
    },

    removeIngredient(index) {
      this.editingRecipe.ingredientes.splice(index, 1);
    },

    addInstruction() {
      if (this.newInstruction.trim()) {
        this.editingRecipe.instrucciones.push(this.newInstruction.trim());
        this.newInstruction = "";
      }
    },

    removeInstruction(index) {
      this.editingRecipe.instrucciones.splice(index, 1);
    },

    addTag() {
      if (
        this.newTag.trim() &&
        !this.editingRecipe.etiquetas.includes(this.newTag.trim())
      ) {
        this.editingRecipe.etiquetas.push(this.newTag.trim());
        this.newTag = "";
      }
    },

    removeTag(index) {
      this.editingRecipe.etiquetas.splice(index, 1);
    },

    async saveRecipe() {
      try {
        const db = getFirestore();
        const recipeRef = doc(db, "recetas", this.editingRecipe.id);

        // Crear objeto con solo los campos necesarios
        const updateData = {
          nombre: this.editingRecipe.nombre,
          descripcion: this.editingRecipe.descripcion,
          ingredientes: this.editingRecipe.ingredientes,
          instrucciones: this.editingRecipe.instrucciones,
          tiempo_preparacion: this.editingRecipe.tiempo_preparacion,
          dificultad: this.editingRecipe.dificultad,
          porciones: parseInt(this.editingRecipe.porciones) || 1,
          categoria: this.editingRecipe.categoria,
          tipo_comida: this.editingRecipe.tipo_comida,
          nacionalidad: this.editingRecipe.nacionalidad,
          imagen: this.editingRecipe.imagen,
          calorias: parseFloat(this.editingRecipe.calorias) || 0,
          proteinas: parseFloat(this.editingRecipe.proteinas) || 0,
          carbohidratos: parseFloat(this.editingRecipe.carbohidratos) || 0,
          grasas: parseFloat(this.editingRecipe.grasas) || 0,
          fibra: parseFloat(this.editingRecipe.fibra) || 0,
          azucar: parseFloat(this.editingRecipe.azucar) || 0,
          sodio: parseFloat(this.editingRecipe.sodio) || 0,
          precio_ingredientes:
            parseFloat(this.editingRecipe.precio_ingredientes) || 0,
          tiempo_coccion: this.editingRecipe.tiempo_coccion,
          etiquetas: this.editingRecipe.etiquetas,
          es_premium: this.editingRecipe.es_premium,
        };

        await updateDoc(recipeRef, updateData);

        // Actualizar la lista local de recetas
        const recipeIndex = this.recipes.findIndex(
          (r) => r.id === this.editingRecipe.id
        );
        if (recipeIndex !== -1) {
          this.recipes[recipeIndex] = {
            ...this.recipes[recipeIndex],
            ...updateData,
          };
        }

        this.closeEditRecipeModal();

        // Mostrar mensaje de éxito (puedes reemplazar por una notificación más elegante)
        alert("Receta actualizada exitosamente");
      } catch (error) {
        console.error("Error al actualizar la receta:", error);
        alert("Error al actualizar la receta. Por favor, intenta nuevamente.");
      }
    },

    // User management methods
    async togglePremium(user) {
      try {
        const db = getFirestore();
        const userRef = doc(db, "users", user.id);

        await updateDoc(userRef, {
          isPremium: !user.isPremium,
        });

        // Update local data
        user.isPremium = !user.isPremium;

        // Update statistics
        this.premiumCount = this.users.filter(
          (u) => u.isPremium === true
        ).length;

        alert(
          `Usuario ${
            user.isPremium ? "actualizado a Premium" : "removido de Premium"
          } exitosamente`
        );
      } catch (error) {
        console.error("Error actualizando estado premium:", error);
        alert("Error al actualizar el estado premium del usuario");
      }
    },
    async toggleAdmin(user) {
      try {
        const db = getFirestore();
        const userRef = doc(db, "users", user.id);

        await updateDoc(userRef, {
          isAdmin: !user.isAdmin,
        });

        // Update local data
        user.isAdmin = !user.isAdmin;

        alert(
          `Usuario ${
            user.isAdmin ? "promovido a Admin" : "removido de Admin"
          } exitosamente`
        );
      } catch (error) {
        console.error("Error actualizando estado admin:", error);
        alert("Error al actualizar el estado admin del usuario");
      }
    },

    // New user management methods
    editUser(user) {
      const newName = prompt(
        `Modificar nombre del usuario:\n\nEmail: ${user.email}`,
        user.displayName || user.name || ""
      );

      if (newName !== null && newName.trim() !== "") {
        this.updateUserName(user, newName.trim());
      }
    },

    async updateUserName(user, newName) {
      try {
        const db = getFirestore();
        const userRef = doc(db, "users", user.id);

        await updateDoc(userRef, {
          displayName: newName,
          name: newName,
        });

        // Update local data
        user.displayName = newName;
        user.name = newName;

        alert(`Nombre de usuario actualizado exitosamente a: ${newName}`);
      } catch (error) {
        console.error("Error actualizando nombre de usuario:", error);
        alert("Error al actualizar el nombre del usuario");
      }
    },
    async deleteUser(user) {
      // Verificar que no se esté eliminando a sí mismo
      const currentUser = this.$store?.state?.user || {
        email: "admin@cookly.com",
      };
      if (user.email === currentUser.email) {
        alert("No puedes eliminar tu propia cuenta de administrador");
        return;
      }

      // Verificar que no se elimine el último admin
      const adminUsers = this.users.filter((u) => u.isAdmin);
      if (user.isAdmin && adminUsers.length <= 1) {
        alert("No puedes eliminar el último usuario administrador");
        return;
      }

      const confirmMessage = `¿Estás seguro de que quieres eliminar al usuario?\n\nEmail: ${
        user.email
      }\nNombre: ${
        user.displayName || user.name || "Sin nombre"
      }\n\n⚠️ Esta acción eliminará tanto la cuenta como todos los datos del usuario y no se puede deshacer.`;

      if (confirm(confirmMessage)) {
        const loadingMessage = "Eliminando usuario...";

        try {
          const db = getFirestore();

          console.log("Iniciando eliminación del usuario:", user.email);

          // Paso 1: Eliminar documento de Firestore
          await deleteDoc(doc(db, "users", user.id));
          console.log("✅ Usuario eliminado de Firestore");

          // Paso 2: Intentar eliminar de Authentication usando Cloud Functions
          let authDeleted = false;
          try {
            const functions = getFunctions();
            const deleteUserFromAuth = httpsCallable(
              functions,
              "deleteUserFromAuth"
            );

            const result = await deleteUserFromAuth({
              uid: user.id,
              email: user.email,
            });

            console.log(
              "✅ Resultado de eliminación de Authentication:",
              result.data
            );
            authDeleted = true;
          } catch (authError) {
            console.warn("⚠️ Error eliminando de Authentication:", authError);

            // Verificar si es un error de función no encontrada
            if (authError.code === "functions/not-found") {
              console.log("📝 Cloud Function no encontrada. Para implementar:");
              console.log("1. cd functions");
              console.log("2. npm install");
              console.log("3. firebase deploy --only functions");
            }
          }

          // Paso 3: Actualizar datos locales
          const index = this.users.findIndex((u) => u.id === user.id);
          if (index > -1) {
            this.users.splice(index, 1);
          }

          // Paso 4: Actualizar estadísticas
          this.userCount = this.users.length;
          this.premiumCount = this.users.filter(
            (u) => u.isPremium === true
          ).length;

          // Mensaje de éxito
          let successMessage =
            "✅ Usuario eliminado exitosamente de la base de datos";

          if (!authDeleted) {
            successMessage +=
              "\n\n⚠️ Nota: El usuario aún puede acceder con su cuenta de Authentication. Para eliminar completamente:\n\n1. Configura las Cloud Functions (ver consola)\n2. O pide al usuario que elimine su cuenta desde la aplicación";
          } else {
            successMessage +=
              "\n✅ Usuario también eliminado de Authentication";
          }

          alert(successMessage);
        } catch (error) {
          console.error("❌ Error eliminando usuario:", error);

          let errorMessage = "Error al eliminar el usuario.";

          if (error.code === "permission-denied") {
            errorMessage +=
              "\n\n❌ Error de permisos. Verifica que:\n1. Tienes permisos de administrador\n2. Las reglas de Firestore permiten la eliminación";
          } else if (error.code === "not-found") {
            errorMessage += "\n\n❌ Usuario no encontrado en la base de datos";
          } else {
            errorMessage += `\n\n❌ Detalles: ${error.message}`;
          }

          alert(errorMessage);
        }
      }
    },

    // Utility methods for user display
    formatDate(timestamp) {
      if (!timestamp) return "N/A";

      let date;
      if (timestamp.toDate) {
        // Firestore Timestamp
        date = timestamp.toDate();
      } else if (timestamp instanceof Date) {
        date = timestamp;
      } else {
        // String or number timestamp
        date = new Date(timestamp);
      }

      return date.toLocaleDateString("es-ES", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    },

    getTimeAgo(timestamp) {
      if (!timestamp) return "";

      let date;
      if (timestamp.toDate) {
        date = timestamp.toDate();
      } else if (timestamp instanceof Date) {
        date = timestamp;
      } else {
        date = new Date(timestamp);
      }

      const now = new Date();
      const diffTime = Math.abs(now - date);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) return "Ayer";
      if (diffDays < 7) return `Hace ${diffDays} días`;
      if (diffDays < 30) return `Hace ${Math.floor(diffDays / 7)} semanas`;
      if (diffDays < 365) return `Hace ${Math.floor(diffDays / 30)} meses`;
      return `Hace ${Math.floor(diffDays / 365)} años`;
    },

    getSubscriptionStatus(user) {
      if (!user.isPremium) return "inactive";

      // Check if premium is active based on premium object
      if (user.premium && user.premium.active === false) return "expired";

      // Check next payment date
      if (user.nextPayment) {
        const nextPayment = user.nextPayment.toDate
          ? user.nextPayment.toDate()
          : new Date(user.nextPayment);
        const now = new Date();
        const daysDiff = Math.ceil((nextPayment - now) / (1000 * 60 * 60 * 24));

        if (daysDiff < 0) return "expired";
        if (daysDiff <= 7) return "expiring";
      }

      return "active";
    },
    getSubscriptionStatusText(user) {
      const status = this.getSubscriptionStatus(user);

      switch (status) {
        case "active":
          return "Activo";
        case "expiring":
          return "Por vencer";
        case "expired":
          return "Vencido";
        case "inactive":
          return "Inactivo";
        default:
          return "Desconocido";
      }
    },

    // Métodos adicionales para gestión premium
    getPlanPrice(plan) {
      const prices = {
        "Plan Básico": "$9.99/mes",
        "Plan Premium": "$19.99/mes",
        "Plan Pro": "$29.99/mes",
        premium: "$19.99/mes",
        basic: "$9.99/mes",
      };
      return prices[plan] || "$19.99/mes";
    },

    getExpiringSubscriptions() {
      let count = 0;
      this.premiumUsers.forEach((user) => {
        if (this.getSubscriptionStatus(user) === "expiring") {
          count++;
        }
      });
      return count;
    },

    viewPremiumDetails(user) {
      // Crear modal con detalles completos del usuario premium
      let details = `Detalles de ${user.email}:\n\n`;
      details += `Plan: ${user.premium?.plan || user.plan || "Plan Básico"}\n`;
      details += `Estado: ${this.getSubscriptionStatusText(user)}\n`;
      details += `Método de pago: ${user.premium?.paymentMethod || "PayPal"}\n`;

      if (user.nextPayment) {
        details += `Próximo pago: ${this.formatDate(user.nextPayment)}\n`;
      }

      if (user.premium?.startDate) {
        details += `Inicio de suscripción: ${this.formatDate(
          user.premium.startDate
        )}\n`;
      }

      if (user.favorites) {
        details += `Recetas favoritas: ${user.favorites.length}\n`;
      }

      alert(details);

      // TODO: Implementar modal detallado con opciones de edición
    },

    // Recipe management methods
    openRecipeForm() {
      alert("Funcionalidad de crear receta en desarrollo");
      // TODO: Implementar formulario de creación de recetas
    },
    editRecipe(recipe) {
      // Clonar el objeto receta para editarlo
      this.editingRecipe = {
        id: recipe.id,
        nombre: recipe.nombre || "",
        descripcion: recipe.descripcion || "",
        ingredientes: [...(recipe.ingredientes || [])],
        instrucciones: [...(recipe.instrucciones || [])],
        tiempo_preparacion: recipe.tiempo_preparacion || "",
        dificultad: recipe.dificultad || "",
        porciones: recipe.porciones || "",
        categoria: recipe.categoria || "",
        tipo_comida: recipe.tipo_comida || "",
        nacionalidad: recipe.nacionalidad || "",
        imagen: recipe.imagen || "",
        calorias: recipe.calorias || "",
        proteinas: recipe.proteinas || "",
        carbohidratos: recipe.carbohidratos || "",
        grasas: recipe.grasas || "",
        fibra: recipe.fibra || "",
        azucar: recipe.azucar || "",
        sodio: recipe.sodio || "",
        precio_ingredientes: recipe.precio_ingredientes || "",
        tiempo_coccion: recipe.tiempo_coccion || "",
        etiquetas: [...(recipe.etiquetas || [])],
        es_premium: recipe.es_premium || false,
      };
      this.showEditRecipeModal = true;
    },

    async deleteRecipe(recipe) {
      if (
        confirm(
          `¿Estás seguro de que quieres eliminar la receta "${recipe.nombre}"?`
        )
      ) {
        try {
          // TODO: Implementar eliminación en la API
          alert("Funcionalidad de eliminación en desarrollo");
        } catch (error) {
          console.error("Error eliminando receta:", error);
          alert("Error al eliminar la receta");
        }
      }
    },
  },
};
</script>

<style scoped>
.admin-panel {
  min-height: 100vh;
  background: #f8f9fa;
}

.admin-content {
  padding: 40px 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Header del panel */
.admin-header {
  text-align: center;
  margin-bottom: 40px;
  padding: 40px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  color: white;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.admin-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.admin-icon {
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
}

.admin-subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
  margin: 0;
}

/* Grid de estadísticas */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
}

.stat-card {
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  display: flex;
  align-items: center;
  gap: 16px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.stat-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.stat-icon.users {
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.stat-icon.recipes {
  background: linear-gradient(135deg, #f093fb, #f5576c);
}

.stat-icon.premium {
  background: linear-gradient(135deg, #ffd700, #ffb347);
}

.stat-info h3 {
  font-size: 2rem;
  font-weight: 700;
  margin: 0 0 4px 0;
  color: #2d3748;
}

.stat-info p {
  margin: 0;
  color: #718096;
  font-weight: 500;
}

/* Secciones de administración */
.admin-sections {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

.section-card {
  background: white;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  text-align: center;
  transition: transform 0.2s ease;
}

.section-card:hover {
  transform: translateY(-2px);
}

.section-card h2 {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 12px;
  color: #2d3748;
}

.section-card p {
  color: #718096;
  margin-bottom: 24px;
  line-height: 1.6;
}

/* Botones de administración */
.admin-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
}

.admin-btn.primary {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
}

.admin-btn.secondary {
  background: linear-gradient(135deg, #f093fb, #f5576c);
  color: white;
}

.admin-btn.tertiary {
  background: linear-gradient(135deg, #4facfe, #00f2fe);
  color: white;
}

.admin-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

/* Responsive */
@media (max-width: 768px) {
  .admin-title {
    flex-direction: column;
    gap: 8px;
    font-size: 2rem;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .admin-sections {
    grid-template-columns: 1fr;
  }

  .section-card {
    padding: 24px;
  }
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-content {
  background: white;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
  max-width: 900px;
  max-height: 80vh;
  width: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.modal-header {
  padding: 24px 32px;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.modal-header h2 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: white;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.2s ease;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.modal-body {
  padding: 32px;
  overflow-y: auto;
  flex: 1;
}

/* Search Bar */
.search-bar {
  margin-bottom: 24px;
}

.search-input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.2s ease;
}

.search-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

/* Users Table */
.users-table {
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
}

.table-header {
  display: grid;
  grid-template-columns: 2fr 1fr 1.2fr 1.5fr 1fr 1.5fr;
  background: #f7fafc;
  padding: 16px;
  font-weight: 600;
  color: #2d3748;
  border-bottom: 1px solid #e2e8f0;
  font-size: 14px;
}

.table-row {
  display: grid;
  grid-template-columns: 2fr 1fr 1.2fr 1.5fr 1fr 1.5fr;
  padding: 16px;
  border-bottom: 1px solid #e2e8f0;
  align-items: center;
  transition: background-color 0.2s ease;
}

.table-row:last-child {
  border-bottom: none;
}

.table-row:hover {
  background: #f7fafc;
}

/* User Cell Styles */
.user-cell {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.user-main-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.user-main-info strong {
  font-weight: 600;
  color: #2d3748;
  font-size: 14px;
}

.user-name {
  font-size: 12px;
  color: #718096;
}

.user-badges {
  display: flex;
  gap: 4px;
}

/* Date Cell Styles */
.date-cell {
  display: flex;
  flex-direction: column;
}

.date-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.date-main {
  font-weight: 500;
  color: #2d3748;
  font-size: 13px;
}

.date-sub {
  font-size: 11px;
  color: #718096;
}

/* Plan Cell Styles */
.plan-cell {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.premium-info,
.regular-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.plan-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.plan-type {
  font-size: 11px;
  color: #2d3748;
  font-weight: 500;
  text-transform: capitalize;
}

.payment-method {
  font-size: 10px;
  color: #718096;
  text-transform: uppercase;
}

/* Payment Cell Styles */
.payment-cell {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.payment-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.payment-last,
.payment-next {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.payment-last .label,
.payment-next .label {
  font-size: 10px;
  color: #718096;
  font-weight: 500;
}

.payment-last .date,
.payment-next .date {
  font-size: 11px;
  color: #2d3748;
}

.no-payment {
  font-size: 12px;
  color: #a0aec0;
  font-style: italic;
}

/* Status Cell Styles */
.status-cell {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.status-indicators {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.subscription-status {
  display: flex;
  align-items: center;
  gap: 6px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.status-dot.active {
  background-color: #48bb78;
}

.status-dot.expiring {
  background-color: #ed8936;
}

.status-dot.expired {
  background-color: #f56565;
}

.status-dot.inactive {
  background-color: #a0aec0;
}

.status-text {
  font-size: 11px;
  font-weight: 500;
  color: #4a5568;
}

.favorites-count {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: #718096;
}

.favorites-count svg {
  color: #e53e3e;
}

/* Status Badges */
.status-badge {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.status-badge.premium {
  background: #ffd700;
  color: #744210;
}

.status-badge.regular {
  background: #e2e8f0;
  color: #4a5568;
}

.status-badge.admin {
  background: #667eea;
  color: white;
}

.status-badge.user {
  background: #e2e8f0;
  color: #4a5568;
}

/* Action Buttons */
.action-buttons {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.action-btn {
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-btn.toggle-premium {
  background: #ffd700;
  color: #744210;
}

.action-btn.toggle-admin {
  background: #667eea;
  color: white;
}

.action-btn.edit {
  background: #38b2ac;
  color: white;
}

.action-btn.delete {
  background: #f56565;
  color: white;
}

.action-btn.upgrade {
  background: #ffd700;
  color: #744210;
}

.action-btn.downgrade {
  background: #e53e3e;
  color: white;
}

.action-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

/* Recipe Management */
.recipes-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  gap: 16px;
}

.recipes-controls .search-bar {
  flex: 1;
  margin-bottom: 0;
}

.recipes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.recipe-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.recipe-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.recipe-image {
  width: 100%;
  height: 160px;
  object-fit: cover;
}

.recipe-info {
  padding: 16px;
}

.recipe-info h3 {
  margin: 0 0 8px 0;
  font-size: 1.1rem;
  font-weight: 600;
  color: #2d3748;
}

.recipe-info p {
  margin: 0 0 16px 0;
  color: #718096;
  font-size: 14px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.recipe-actions {
  display: flex;
  gap: 8px;
}

/* Premium Modal Specific Styles */
.premium-modal {
  max-width: 1100px;
}

.premium-section {
  margin-bottom: 32px;
}

.premium-section h3 {
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 20px;
  color: #2d3748;
  display: flex;
  align-items: center;
  gap: 8px;
}

.premium-section h3::before {
  content: "⭐";
  color: #ffd700;
}

/* Premium Table Styles */
.premium-table {
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.premium-table .table-header {
  display: grid;
  grid-template-columns: 2fr 1.2fr 1fr 1.5fr 1.8fr;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 16px;
  font-weight: 600;
  color: white;
  font-size: 14px;
}

.premium-table .table-row {
  display: grid;
  grid-template-columns: 2fr 1.2fr 1fr 1.5fr 1.8fr;
  padding: 16px;
  border-bottom: 1px solid #e2e8f0;
  align-items: center;
  transition: background-color 0.2s ease;
}

.premium-table .table-row:hover {
  background: #f7fafc;
}

.premium-row {
  background: linear-gradient(135deg, #fff9e6 0%, #fff5d6 100%);
}

/* Premium User Cell */
.premium-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background: linear-gradient(135deg, #ffd700, #ffb347);
  color: #744210;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
}

.premium-badge svg {
  width: 12px;
  height: 12px;
}

/* Plan Cell */
.plan-name {
  font-weight: 600;
  color: #2d3748;
  font-size: 13px;
  display: block;
}

.plan-price {
  font-size: 11px;
  color: #ffd700;
  font-weight: 600;
  background: linear-gradient(135deg, #ffd700, #ffb347);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Subscription Status */
.subscription-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
}

.subscription-status.active {
  background: #c6f6d5;
  color: #22543d;
}

.subscription-status.expiring {
  background: #fed7aa;
  color: #9c4221;
}

.subscription-status.expired {
  background: #fed7d7;
  color: #742a2a;
}

.subscription-status.inactive {
  background: #e2e8f0;
  color: #4a5568;
}

/* Payment Info */
.payment-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.payment-date {
  font-weight: 500;
  color: #2d3748;
  font-size: 12px;
}

.payment-method {
  font-size: 10px;
  color: #667eea;
  text-transform: uppercase;
  font-weight: 600;
}

.no-payment {
  font-size: 12px;
  color: #a0aec0;
  font-style: italic;
}

/* Action Buttons for Premium */
.action-btn.view-details {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  padding: 6px 10px;
  margin-right: 4px;
}

.action-btn.downgrade {
  background: linear-gradient(135deg, #f56565, #e53e3e);
  color: white;
  padding: 6px 10px;
}

.action-btn.upgrade {
  background: linear-gradient(135deg, #ffd700, #ffb347);
  color: #744210;
  padding: 6px 10px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

/* Premium Stats Enhanced */
.premium-stats .stat-item {
  background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
  border: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  gap: 12px;
  text-align: left;
}

.premium-stats .stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
}

/* Regular Section Enhanced */
.regular-section {
  background: #f7fafc;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
}

.regular-section h3 {
  color: #2d3748;
  margin-bottom: 16px;
  font-size: 1.2rem;
}

.regular-user-item {
  background: white;
  margin-bottom: 8px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  transition: all 0.2s ease;
}

.regular-user-item:hover {
  background: #f7fafc;
  border-color: #667eea;
  transform: translateY(-1px);
}

.regular-user-item .user-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.user-email {
  font-weight: 600;
  color: #2d3748;
  font-size: 14px;
}

.user-name {
  color: #718096;
  font-size: 12px;
}

.user-date {
  color: #a0aec0;
  font-size: 11px;
}

/* Responsive adjustments for premium */
@media (max-width: 768px) {
  .premium-table .table-header,
  .premium-table .table-row {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  .premium-table .table-header > div,
  .premium-table .table-row > div {
    padding: 8px 0;
    border-bottom: 1px solid #e2e8f0;
  }

  .premium-table .table-header > div:before {
    content: attr(data-label) ": ";
    font-weight: 600;
    color: #4a5568;
  }

  .premium-stats {
    grid-template-columns: 1fr;
  }

  .action-buttons {
    flex-direction: column;
  }
}

/* Simplified Users Table for regular user management */
.users-table .table-header {
  grid-template-columns: 2fr 1.2fr 2fr;
}

.users-table .table-row {
  grid-template-columns: 2fr 1.2fr 2fr;
}

/* User management action buttons */
.action-btn.edit-user {
  background: linear-gradient(135deg, #38b2ac, #319795);
  color: white;
  padding: 6px 10px;
  margin-right: 6px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
}

.action-btn.edit-user:hover {
  background: linear-gradient(135deg, #319795, #2c7a7b);
  transform: translateY(-1px);
}

.action-btn.delete-user {
  background: linear-gradient(135deg, #f56565, #e53e3e);
  color: white;
  padding: 6px 10px;
  margin-right: 6px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
}

.action-btn.delete-user:hover {
  background: linear-gradient(135deg, #e53e3e, #c53030);
  transform: translateY(-1px);
}

.action-btn.toggle-admin {
  background: linear-gradient(135deg, #805ad5, #6b46c1);
  color: white;
  padding: 6px 10px;
  font-size: 12px;
}

.action-btn.toggle-admin:hover {
  background: linear-gradient(135deg, #6b46c1, #553c9a);
  transform: translateY(-1px);
}

/* Action buttons container for users */
.users-table .action-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  justify-content: flex-start;
  align-items: center;
}

.favorites-cell {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.favorites-count {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #4a5568;
  font-weight: 500;
}

.favorites-count svg {
  color: #e53e3e;
  width: 16px;
  height: 16px;
}

.no-favorites {
  font-size: 12px;
  color: #a0aec0;
  font-style: italic;
}
</style>
