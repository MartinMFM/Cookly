<template>
  <div class="admin-panel">
    <AppHeader />

    <main class="admin-content">
      <div class="container">
        <!-- Header del panel -->
        <div class="admin-header">
          <h1 class="admin-title">Panel de Administración</h1>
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
                    <!-- 
                    <button
                      class="action-btn toggle-admin"
                      @click="toggleAdmin(user)"
                    >
                      {{ user.isAdmin ? "Quitar Admin" : "Hacer Admin" }}
                    </button>
                    -->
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

        <!-- Modal de Edición de Usuario -->
        <div
          v-if="showEditUserModal"
          class="modal-overlay"
          @click="closeEditUserModal"
        >
          <div class="modal-content edit-user-modal" @click.stop>
            <div class="modal-header">
              <h2>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  style="margin-right: 8px"
                >
                  <path
                    d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
                  ></path>
                  <path
                    d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
                  ></path>
                </svg>
                Modificar Nombre de Usuario
              </h2>
              <button class="close-btn" @click="closeEditUserModal">×</button>
            </div>
            <div class="modal-body">
              <form @submit.prevent="saveUserChanges" class="edit-user-form">
                <!-- Información del usuario -->
                <div class="user-info-section">
                  <div class="section-header">
                    <h3>Información del Usuario</h3>
                    <div class="user-email-display">
                      {{ editingUser.email }}
                    </div>
                  </div>

                  <div class="form-group">
                    <label for="userName">Nombre del usuario</label>
                    <input
                      id="userName"
                      v-model="editingUser.name"
                      type="text"
                      class="form-input"
                      placeholder="Ingresa el nombre del usuario"
                      required
                    />
                    <small class="form-help">
                      Este será el nombre que se mostrará en la plataforma
                    </small>
                  </div>
                </div>

                <!-- Información adicional (solo lectura) -->
                <div class="additional-info-section">
                  <div class="section-header">
                    <h3>Información de la Cuenta</h3>
                  </div>

                  <div class="info-grid">
                    <div class="info-item">
                      <label>Estado</label>
                      <span class="info-value">
                        <span
                          :class="[
                            'status-badge',
                            editingUser.isAdmin ? 'admin' : 'user',
                          ]"
                        >
                          {{
                            editingUser.isAdmin ? "Administrador" : "Usuario"
                          }}
                        </span>
                        <span
                          v-if="editingUser.isPremium"
                          class="status-badge premium"
                          >Premium</span
                        >
                      </span>
                    </div>

                    <div class="info-item">
                      <label>Fecha de registro</label>
                      <span class="info-value">{{
                        formatDate(editingUser.createdAt)
                      }}</span>
                    </div>

                    <div class="info-item">
                      <label>Recetas favoritas</label>
                      <span class="info-value">{{
                        editingUser.favorites?.length || 0
                      }}</span>
                    </div>

                    <div class="info-item">
                      <label>ID de usuario</label>
                      <span class="info-value user-id">{{
                        editingUser.id
                      }}</span>
                    </div>
                  </div>
                </div>

                <!-- Botones de acción -->
                <div class="form-actions">
                  <button
                    type="button"
                    class="btn-cancel"
                    @click="closeEditUserModal"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                    Cancelar
                  </button>
                  <button type="submit" class="btn-save">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <path
                        d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"
                      ></path>
                      <polyline points="17,21 17,13 7,13 7,21"></polyline>
                      <polyline points="7,3 7,8 15,8"></polyline>
                    </svg>
                    Guardar Cambios
                  </button>
                </div>
              </form>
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
                      <!--<button
                        class="action-btn downgrade"
                        @click="togglePremium(user)"
                      >
                        Quitar Premium
                      </button> -->
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Modal de Detalles Premium -->
        <div
          v-if="showPremiumDetailsModal"
          class="modal-overlay"
          @click="closePremiumDetailsModal"
        >
          <div class="modal-content premium-details-modal" @click.stop>
            <div class="modal-header">
              <h3>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  class="premium-icon"
                >
                  <polygon
                    points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                  ></polygon>
                </svg>
                Detalles de Usuario Premium
              </h3>
              <button class="close-btn" @click="closePremiumDetailsModal">
                ×
              </button>
            </div>

            <div class="modal-body" v-if="selectedPremiumUser">
              <div class="user-header">
                <div class="user-avatar">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <div class="user-info">
                  <h4>
                    {{
                      selectedPremiumUser.displayName ||
                      selectedPremiumUser.name ||
                      "Sin nombre"
                    }}
                  </h4>
                  <p class="user-email">{{ selectedPremiumUser.email }}</p>
                </div>
                <div class="premium-badge">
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
                  PREMIUM
                </div>
              </div>

              <div class="details-grid">
                <div class="detail-section">
                  <h5>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <rect
                        x="3"
                        y="4"
                        width="18"
                        height="18"
                        rx="2"
                        ry="2"
                      ></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    Información de Suscripción
                  </h5>
                  <div class="detail-items">
                    <div class="detail-item">
                      <span class="label">Plan:</span>
                      <span class="value plan-name">{{
                        selectedPremiumUser.premium?.plan ||
                        selectedPremiumUser.plan ||
                        "Plan Básico"
                      }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="label">Precio:</span>
                      <span class="value price">{{
                        getPlanPrice(
                          selectedPremiumUser.premium?.plan ||
                            selectedPremiumUser.plan
                        )
                      }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="label">Estado:</span>
                      <span
                        :class="[
                          'value',
                          'status',
                          getSubscriptionStatus(selectedPremiumUser),
                        ]"
                      >
                        {{ getSubscriptionStatusText(selectedPremiumUser) }}
                      </span>
                    </div>
                    <div
                      class="detail-item"
                      v-if="selectedPremiumUser.premium?.startDate"
                    >
                      <span class="label">Inicio:</span>
                      <span class="value">{{
                        formatDate(selectedPremiumUser.premium.startDate)
                      }}</span>
                    </div>
                  </div>
                </div>

                <div class="detail-section">
                  <h5>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <rect
                        x="1"
                        y="4"
                        width="22"
                        height="16"
                        rx="2"
                        ry="2"
                      ></rect>
                      <line x1="1" y1="10" x2="23" y2="10"></line>
                    </svg>
                    Información de Pago
                  </h5>
                  <div class="detail-items">
                    <div class="detail-item">
                      <span class="label">Método:</span>
                      <span class="value">{{
                        selectedPremiumUser.premium?.paymentMethod || "PayPal"
                      }}</span>
                    </div>
                    <div
                      class="detail-item"
                      v-if="selectedPremiumUser.nextPayment"
                    >
                      <span class="label">Próximo pago:</span>
                      <span class="value">{{
                        formatDate(selectedPremiumUser.nextPayment)
                      }}</span>
                    </div>
                    <div class="detail-item" v-else>
                      <span class="label">Próximo pago:</span>
                      <span class="value no-info">Sin información</span>
                    </div>
                  </div>
                </div>

                <div class="detail-section">
                  <h5>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <path
                        d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z"
                      ></path>
                    </svg>
                    Actividad del Usuario
                  </h5>
                  <div class="detail-items">
                    <div class="detail-item">
                      <span class="label">Fecha de registro:</span>
                      <span class="value">{{
                        getTimeAgo(selectedPremiumUser.createdAt)
                      }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="label">Recetas favoritas:</span>
                      <span class="value">{{
                        selectedPremiumUser.favorites
                          ? selectedPremiumUser.favorites.length
                          : 0
                      }}</span>
                    </div>
                    <div
                      class="detail-item"
                      v-if="selectedPremiumUser.lastLogin"
                    >
                      <span class="label">Último acceso:</span>
                      <span class="value">{{
                        getTimeAgo(selectedPremiumUser.lastLogin)
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="modal-actions">
                <button
                  class="action-btn secondary"
                  @click="closePremiumDetailsModal"
                >
                  Cerrar
                </button>
                <button
                  class="action-btn danger"
                  @click="confirmRemovePremium(selectedPremiumUser)"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <polyline points="3,6 5,6 21,6"></polyline>
                    <path
                      d="M19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"
                    ></path>
                  </svg>
                  Quitar Premium
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
    <AppFooter />

    <!-- Modal de Detalles Premium -->
    <div
      v-if="showPremiumDetailsModal"
      class="modal-overlay"
      @click="closePremiumDetailsModal"
    >
      <div class="modal-content premium-details-modal" @click.stop>
        <div class="modal-header">
          <h3>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              class="premium-icon"
            >
              <polygon
                points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
              ></polygon>
            </svg>
            Detalles de Usuario Premium
          </h3>
          <button class="close-btn" @click="closePremiumDetailsModal">×</button>
        </div>

        <div class="modal-body" v-if="selectedPremiumUser">
          <div class="user-header">
            <div class="user-avatar">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <div class="user-info">
              <h4>
                {{
                  selectedPremiumUser.displayName ||
                  selectedPremiumUser.name ||
                  "Sin nombre"
                }}
              </h4>
              <p class="user-email">{{ selectedPremiumUser.email }}</p>
            </div>
            <div class="premium-badge">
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
              PREMIUM
            </div>
          </div>

          <div class="details-grid">
            <div class="detail-section">
              <h5>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                Información de Suscripción
              </h5>
              <div class="detail-items">
                <div class="detail-item">
                  <span class="label">Plan:</span>
                  <span class="value plan-name">{{
                    selectedPremiumUser.premium?.plan ||
                    selectedPremiumUser.plan ||
                    "Plan Básico"
                  }}</span>
                </div>
                <div class="detail-item">
                  <span class="label">Precio:</span>
                  <span class="value price">{{
                    getPlanPrice(
                      selectedPremiumUser.premium?.plan ||
                        selectedPremiumUser.plan
                    )
                  }}</span>
                </div>
                <div class="detail-item">
                  <span class="label">Estado:</span>
                  <span
                    :class="[
                      'value',
                      'status',
                      getSubscriptionStatus(selectedPremiumUser),
                    ]"
                  >
                    {{ getSubscriptionStatusText(selectedPremiumUser) }}
                  </span>
                </div>
                <div
                  class="detail-item"
                  v-if="selectedPremiumUser.premium?.startDate"
                >
                  <span class="label">Inicio:</span>
                  <span class="value">{{
                    formatDate(selectedPremiumUser.premium.startDate)
                  }}</span>
                </div>
              </div>
            </div>

            <div class="detail-section">
              <h5>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
                  <line x1="1" y1="10" x2="23" y2="10"></line>
                </svg>
                Información de Pago
              </h5>
              <div class="detail-items">
                <div class="detail-item">
                  <span class="label">Método:</span>
                  <span class="value">{{
                    selectedPremiumUser.premium?.paymentMethod || "PayPal"
                  }}</span>
                </div>
                <div class="detail-item" v-if="selectedPremiumUser.nextPayment">
                  <span class="label">Próximo pago:</span>
                  <span class="value">{{
                    formatDate(selectedPremiumUser.nextPayment)
                  }}</span>
                </div>
                <div class="detail-item" v-else>
                  <span class="label">Próximo pago:</span>
                  <span class="value no-info">Sin información</span>
                </div>
              </div>
            </div>

            <div class="detail-section">
              <h5>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z"
                  ></path>
                </svg>
                Actividad del Usuario
              </h5>
              <div class="detail-items">
                <div class="detail-item">
                  <span class="label">Fecha de registro:</span>
                  <span class="value">{{
                    getTimeAgo(selectedPremiumUser.createdAt)
                  }}</span>
                </div>
                <div class="detail-item">
                  <span class="label">Recetas favoritas:</span>
                  <span class="value">{{
                    selectedPremiumUser.favorites
                      ? selectedPremiumUser.favorites.length
                      : 0
                  }}</span>
                </div>
                <div class="detail-item" v-if="selectedPremiumUser.lastLogin">
                  <span class="label">Último acceso:</span>
                  <span class="value">{{
                    getTimeAgo(selectedPremiumUser.lastLogin)
                  }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="modal-actions">
            <button
              class="action-btn danger"
              @click="confirmRemovePremium(selectedPremiumUser)"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <polyline points="3,6 5,6 21,6"></polyline>
                <path
                  d="M19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"
                ></path>
              </svg>
              Quitar Premium
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de Nueva Receta -->
    <div
      v-if="showNewRecipeModal"
      class="modal-overlay"
      @click="closeNewRecipeModal"
    >
      <div class="modal-content new-recipe-modal" @click.stop>
        <div class="modal-header">
          <h2>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              style="margin-right: 8px"
            >
              <path
                d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"
              ></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            Nueva Receta
          </h2>
          <button class="close-btn" @click="closeNewRecipeModal">×</button>
        </div>

        <div class="modal-body">
          <form @submit.prevent="createRecipe" class="new-recipe-form">
            <div class="form-grid">
              <!-- Información básica -->
              <div class="form-section">
                <h3>Información Básica</h3>
                <div class="form-section-content">
                  <div class="form-group">
                    <label for="recipeName">Nombre de la Receta *</label>
                    <input
                      id="recipeName"
                      v-model="newRecipe.nombre"
                      type="text"
                      required
                      placeholder="Ej: Pasta Carbonara"
                      class="form-input"
                    />
                  </div>

                  <div class="form-row">
                    <div class="form-group">
                      <label for="nationality">Nacionalidad *</label>
                      <select
                        id="nationality"
                        v-model="newRecipe.nacionalidad"
                        required
                        class="form-select"
                      >
                        <option value="">Seleccionar...</option>
                        <option value="Italiana">Italiana</option>
                        <option value="Española">Española</option>
                        <option value="Mexicana">Mexicana</option>
                        <option value="Francesa">Francesa</option>
                        <option value="Asiática">Asiática</option>
                        <option value="Americana">Americana</option>
                        <option value="Tailandesa">Tailandesa</option>
                        <option value="India">India</option>
                        <option value="Internacional">Internacional</option>
                      </select>
                    </div>

                    <div class="form-group">
                      <label for="duration">Duración *</label>
                      <input
                        id="duration"
                        v-model="newRecipe.duracion"
                        type="text"
                        required
                        placeholder="Ej: 30 minutos"
                        class="form-input"
                      />
                    </div>
                  </div>

                  <div class="form-row">
                    <div class="form-group">
                      <label for="difficulty">Dificultad</label>
                      <select
                        id="difficulty"
                        v-model="newRecipe.dificultad"
                        class="form-select"
                      >
                        <option value="Fácil">Fácil</option>
                        <option value="Media">Media</option>
                        <option value="Difícil">Difícil</option>
                      </select>
                    </div>

                    <div class="form-group">
                      <label for="mealType">Tipo de Comida</label>
                      <select
                        id="mealType"
                        v-model="newRecipe.tipo_comida"
                        class="form-select"
                      >
                        <option value="Desayuno">Desayuno</option>
                        <option value="Entrada">Entrada</option>
                        <option value="Principal">Principal</option>
                        <option value="Postre">Postre</option>
                        <option value="Aperitivo">Aperitivo</option>
                        <option value="Bebida">Bebida</option>
                      </select>
                    </div>
                  </div>

                  <div class="form-row">
                    <div class="form-group">
                      <label for="servings">Porciones</label>
                      <input
                        id="servings"
                        v-model.number="newRecipe.porciones"
                        type="number"
                        min="1"
                        max="20"
                        class="form-input"
                      />
                    </div>

                    <div class="form-group">
                      <label for="calories">Calorías</label>
                      <input
                        id="calories"
                        v-model.number="newRecipe.calorias"
                        type="number"
                        min="0"
                        placeholder="Ej: 350"
                        class="form-input"
                      />
                    </div>
                  </div>

                  <div class="form-group">
                    <label for="image">URL de Imagen</label>
                    <input
                      id="image"
                      v-model="newRecipe.imagen"
                      type="url"
                      placeholder="https://ejemplo.com/imagen.jpg"
                      class="form-input"
                    />
                  </div>

                  <div class="dietary-options">
                    <label class="checkbox-label">
                      <input
                        v-model="newRecipe.vegetariana"
                        type="checkbox"
                        class="form-checkbox"
                      />
                      <span class="checkmark"></span>
                      Vegetariana
                    </label>
                    <label class="checkbox-label">
                      <input
                        v-model="newRecipe.vegana"
                        type="checkbox"
                        class="form-checkbox"
                      />
                      <span class="checkmark"></span>
                      Vegana
                    </label>
                  </div>
                </div>
              </div>
              <!-- Ingredientes -->
              <div class="form-section">
                <h3>Ingredientes *</h3>
                <div class="form-section-content">
                  <div class="ingredient-input">
                    <div class="input-group">
                      <input
                        v-model="newIngredient"
                        type="text"
                        placeholder="Ej: 200g de pasta"
                        class="form-input"
                        @keyup.enter="addIngredient"
                      />
                      <button
                        type="button"
                        @click="addIngredient"
                        class="add-btn"
                      >
                        <svg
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
                      </button>
                    </div>
                  </div>
                  <div class="ingredients-list">
                    <div
                      v-for="(ingredient, index) in newRecipe.ingredientes"
                      :key="index"
                      class="ingredient-item"
                    >
                      <span
                        >{{ ingredient.nombre }} -
                        {{ ingredient.cantidad }}</span
                      >
                      <button
                        type="button"
                        @click="removeIngredient(index)"
                        class="remove-btn"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <!-- Pasos de preparación -->
              <div class="form-section">
                <h3>Pasos de Preparación *</h3>
                <div class="form-section-content">
                  <div class="step-input">
                    <div class="input-group">
                      <textarea
                        v-model="newInstruction"
                        placeholder="Describe el paso de preparación..."
                        class="form-textarea"
                        rows="3"
                      ></textarea>
                      <button type="button" @click="addStep" class="add-btn">
                        <svg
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
                      </button>
                    </div>
                  </div>
                  <div class="steps-list">
                    <div
                      v-for="(step, index) in newRecipe.pasos"
                      :key="index"
                      class="step-item"
                    >
                      <span class="step-number">{{ index + 1 }}.</span>
                      <span class="step-text">{{ step }}</span>
                      <button
                        type="button"
                        @click="removeStep(index)"
                        class="remove-btn"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <!-- Información adicional -->
              <div class="form-section">
                <h3>Información Adicional</h3>
                <div class="form-section-content">
                  <div class="form-row">
                    <div class="form-group">
                      <label for="prepTime">Tiempo de Preparación</label>
                      <input
                        id="prepTime"
                        v-model="newRecipe.tiempo_preparacion"
                        type="text"
                        placeholder="Ej: 15 minutos"
                        class="form-input"
                      />
                    </div>

                    <div class="form-group">
                      <label for="cookTime">Tiempo de Cocción</label>
                      <input
                        id="cookTime"
                        v-model="newRecipe.tiempo_coccion"
                        type="text"
                        placeholder="Ej: 20 minutos"
                        class="form-input"
                      />
                    </div>
                  </div>

                  <div class="form-group">
                    <label for="notes">Notas Adicionales</label>
                    <textarea
                      id="notes"
                      v-model="newRecipe.notas"
                      rows="3"
                      placeholder="Consejos, sustituciones, etc..."
                      class="form-textarea"
                    ></textarea>
                  </div>
                  <div class="form-group">
                    <label>URLs de YouTube (opcional)</label>
                    <div class="youtube-input">
                      <div class="input-group">
                        <input
                          v-model="newYoutubeUrl"
                          type="url"
                          placeholder="https://www.youtube.com/watch?v=..."
                          class="form-input"
                          @keyup.enter="addYoutubeUrl"
                        />
                        <button
                          type="button"
                          @click="addYoutubeUrl"
                          class="add-btn"
                        >
                          <svg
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
                        </button>
                      </div>
                    </div>
                    <div
                      class="youtube-list"
                      v-if="newRecipe.youtube.length > 0"
                    >
                      <div
                        v-for="(url, index) in newRecipe.youtube"
                        :key="index"
                        class="youtube-item"
                      >
                        <div class="youtube-info">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            class="youtube-icon"
                          >
                            <path
                              d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"
                            ></path>
                            <polygon
                              points="9.75,15.02 15.5,11.75 9.75,8.48"
                            ></polygon>
                          </svg>
                          <span class="youtube-url">{{ url }}</span>
                        </div>
                        <button
                          type="button"
                          @click="removeYoutubeUrl(index)"
                          class="remove-btn"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="modal-actions">
              <button
                type="button"
                @click="closeNewRecipeModal"
                class="btn-secondary"
              >
                Cancelar
              </button>
              <button
                type="submit"
                class="btn-primary"
                :disabled="!isFormValid"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  style="margin-right: 8px"
                >
                  <path
                    d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"
                  ></path>
                  <polyline points="17,21 17,13 7,13 7,21"></polyline>
                  <polyline points="7,3 7,8 15,8"></polyline>
                </svg>
                Crear Receta
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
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
      loading: true, // Modal states
      showUsersModal: false,
      showRecipesModal: false,
      showPremiumModal: false,
      showEditRecipeModal: false,
      showNewRecipeModal: false,
      showEditUserModal: false,
      showPremiumDetailsModal: false,

      // Data arrays
      users: [],
      recipes: [],

      // Search terms
      userSearchTerm: "",
      recipeSearchTerm: "",
      premiumSearchTerm: "", // Edit recipe data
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
      // New recipe data
      newRecipe: {
        nombre: "",
        ingredientes: [],
        nacionalidad: "",
        duracion: "",
        vegana: false,
        vegetariana: false,
        imagen: "",
        pasos: [],
        url: "",
        dificultad: "Fácil",
        tipo_comida: "Principal",
        calorias: 0,
        etiquetas: [],
        ocasion: [],
        temporada: ["todo el año"],
        equipamiento: [],
        valoracion: 0,
        veces_preparada: 0,
        tiempo_preparacion: "",
        tiempo_coccion: "",
        alergenos: [],
        notas: "",
        youtube: [],
        porciones: 4,
      },
      newIngredient: "",
      newInstruction: "",
      newTag: "",
      newYoutubeUrl: "",

      // Edit user data
      editingUser: {
        id: null,
        email: "",
        displayName: "",
        name: "",
        isAdmin: false,
        isPremium: false,
        createdAt: null,
        favorites: [],
      },

      // Premium user details for modal
      selectedPremiumUser: null,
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
    // Validación del formulario de nueva receta
    isFormValid() {
      return (
        this.newRecipe.nombre.trim() !== "" &&
        this.newRecipe.nacionalidad.trim() !== "" &&
        this.newRecipe.duracion.trim() !== "" &&
        this.newRecipe.ingredientes.length > 0 &&
        this.newRecipe.pasos.length > 0
      );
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

    // Premium Details Modal methods
    closePremiumDetailsModal() {
      this.showPremiumDetailsModal = false;
      this.selectedPremiumUser = null;
    },

    confirmRemovePremium(user) {
      if (
        confirm(
          `¿Estás seguro de que quieres quitar el premium a ${user.email}?`
        )
      ) {
        this.togglePremium(user);
        this.closePremiumDetailsModal();
      }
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

    // Edit user methods
    editUser(user) {
      // Clone user data for editing
      this.editingUser = {
        id: user.id,
        email: user.email,
        displayName: user.displayName || user.name || "",
        name: user.name || user.displayName || "",
        isAdmin: user.isAdmin || false,
        isPremium: user.isPremium || false,
        createdAt: user.createdAt,
        favorites: user.favorites || [],
      };

      this.showEditUserModal = true;
    },

    closeEditUserModal() {
      this.showEditUserModal = false;
      this.resetEditingUser();
    },

    resetEditingUser() {
      this.editingUser = {
        id: null,
        email: "",
        displayName: "",
        name: "",
        isAdmin: false,
        isPremium: false,
        createdAt: null,
        favorites: [],
      };
    },

    async saveUserChanges() {
      try {
        const db = getFirestore();
        const userRef = doc(db, "users", this.editingUser.id);

        // Prepare update data - only update the name field
        const updateData = {
          name: this.editingUser.name.trim(),
          displayName: this.editingUser.name.trim(),
        };

        // Update in Firestore
        await updateDoc(userRef, updateData);

        // Update local data
        const userIndex = this.users.findIndex(
          (u) => u.id === this.editingUser.id
        );
        if (userIndex !== -1) {
          this.users[userIndex] = {
            ...this.users[userIndex],
            ...updateData,
          };
        }

        // Close modal and show success message
        this.closeEditUserModal();

        alert(
          `✅ Nombre de usuario actualizado exitosamente a: ${updateData.name}`
        );
      } catch (error) {
        console.error("Error actualizando usuario:", error);
        alert(
          "❌ Error al actualizar el usuario. Por favor, intenta nuevamente."
        );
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
      this.selectedPremiumUser = user;
      this.showPremiumDetailsModal = true;
    }, // Recipe management methods
    openRecipeForm() {
      this.resetNewRecipeForm();
      this.showNewRecipeModal = true;
    },

    closeNewRecipeModal() {
      this.showNewRecipeModal = false;
      this.resetNewRecipeForm();
    },

    resetNewRecipeForm() {
      this.newRecipe = {
        nombre: "",
        ingredientes: [],
        nacionalidad: "",
        duracion: "",
        vegana: false,
        vegetariana: false,
        imagen: "",
        pasos: [],
        url: "",
        dificultad: "Fácil",
        tipo_comida: "Principal",
        calorias: 0,
        etiquetas: [],
        ocasion: [],
        temporada: ["todo el año"],
        equipamiento: [],
        valoracion: 0,
        veces_preparada: 0,
        tiempo_preparacion: "",
        tiempo_coccion: "",
        alergenos: [],
        notas: "",
        youtube: [],
        porciones: 4,
      };
      this.newIngredient = "";
      this.newInstruction = "";
      this.newYoutubeUrl = "";
    },

    addIngredient() {
      if (this.newIngredient.trim()) {
        // Parsear ingrediente para separar cantidad y nombre
        const ingredient = this.newIngredient.trim();
        // Buscar patrón de cantidad al inicio (números + unidad)
        const match = ingredient.match(/^([\d\.\,\/\s]+[a-zA-Z]*)\s+(.+)$/);

        if (match) {
          this.newRecipe.ingredientes.push({
            cantidad: match[1].trim(),
            nombre: match[2].trim(),
          });
        } else {
          // Si no se puede parsear, usar todo como nombre con cantidad por defecto
          this.newRecipe.ingredientes.push({
            cantidad: "al gusto",
            nombre: ingredient,
          });
        }
        this.newIngredient = "";
      }
    },

    removeIngredient(index) {
      this.newRecipe.ingredientes.splice(index, 1);
    },

    addStep() {
      if (this.newInstruction.trim()) {
        this.newRecipe.pasos.push(this.newInstruction.trim());
        this.newInstruction = "";
      }
    },
    removeStep(index) {
      this.newRecipe.pasos.splice(index, 1);
    },

    addYoutubeUrl() {
      if (this.newYoutubeUrl.trim()) {
        const url = this.newYoutubeUrl.trim();
        // Validar que sea una URL de YouTube válida
        if (this.isValidYouTubeUrl(url)) {
          this.newRecipe.youtube.push(url);
          this.newYoutubeUrl = "";
        } else {
          alert("Por favor, ingresa una URL válida de YouTube");
        }
      }
    },

    removeYoutubeUrl(index) {
      this.newRecipe.youtube.splice(index, 1);
    },

    isValidYouTubeUrl(url) {
      // Expresión regular para validar URLs de YouTube
      const youtubeRegex =
        /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/;
      return youtubeRegex.test(url);
    },

    async createRecipe() {
      if (!this.isFormValid) {
        alert("Por favor, completa todos los campos obligatorios");
        return;
      }
      try {
        // Preparar datos para enviar
        const recipeData = { ...this.newRecipe };

        // Las URLs de YouTube ya están en el array, no necesitamos procesarlas

        // Crear la receta usando la API
        const response = await api.crearReceta(recipeData);

        if (response.receta) {
          // Añadir la nueva receta a la lista local
          this.recipes.push(response.receta);
          this.recipeCount = this.recipes.length;

          // Cerrar modal y mostrar mensaje de éxito
          this.closeNewRecipeModal();
          alert("¡Receta creada exitosamente!");
        }
      } catch (error) {
        console.error("Error al crear receta:", error);
        alert("Error al crear la receta. Por favor, intenta de nuevo.");
      }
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
          // Llamar a la API para eliminar la receta
          await api.eliminarReceta(recipe.id);

          // Actualizar la lista local de recetas
          this.recipes = this.recipes.filter((r) => r.id !== recipe.id);

          // Actualizar el contador de recetas
          this.recipeCount = this.recipes.length;

          // Mostrar mensaje de éxito
          alert(`La receta "${recipe.nombre}" ha sido eliminada exitosamente`);
        } catch (error) {
          console.error("Error eliminando receta:", error);
          alert("Error al eliminar la receta. Por favor, intenta nuevamente.");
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
  box-shadow: 0 0 0 0 3px rgba(102, 126, 234, 0.1);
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
  width: 50%;
  align-items: center;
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

/* Enhanced Premium Stats */
.premium-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
}

.premium-stats .stat-item {
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  text-align: left;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.premium-stats .stat-item::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(135deg, #ffd700 0%, #ffb347 100%);
}

.premium-stats .stat-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
  border-color: #ffd700;
}

.premium-stats .stat-icon {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.3);
  flex-shrink: 0;
}

.premium-stats .stat-info {
  flex: 1;
}

.premium-stats .stat-info h3 {
  font-size: 2.25rem;
  font-weight: 700;
  margin: 0 0 4px 0;
  background: linear-gradient(135deg, #2d3748 0%, #4a5568 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.1;
}

.premium-stats .stat-info p {
  margin: 0;
  color: #718096;
  font-weight: 600;
  font-size: 0.95rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Special styling for expiring subscriptions */
.premium-stats .stat-item:nth-child(2) .stat-icon {
  background: linear-gradient(135deg, #ed8936 0%, #dd6b20 100%);
  box-shadow: 0 4px 16px rgba(237, 137, 54, 0.3);
}

.premium-stats .stat-item:nth-child(2)::before {
  background: linear-gradient(135deg, #ed8936 0%, #dd6b20 100%);
}

.premium-stats .stat-item:nth-child(2):hover {
  border-color: #ed8936;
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
  width: 50%;
  justify-content: center;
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
  font-weight: 600;
  background: linear-gradient(135deg, #ffd700, #ff9500);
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
.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.1);
  border: none;
  cursor: pointer;
  transition: background 0.2s, box-shadow 0.2s, transform 0.15s;
  text-decoration: none;
  letter-spacing: 0.5px;
}

.action-btn:hover,
.action-btn:focus {
  background: linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%);
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.18);
  transform: translateY(-2px) scale(1.03);
  outline: none;
}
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

/* Edit User Modal Styles */
.edit-user-modal {
  max-width: 600px;
  max-height: 85vh;
}

.edit-user-modal .modal-header {
  background: linear-gradient(135deg, #38b2ac 0%, #319795 100%);
}

.edit-user-modal .modal-header h2 {
  display: flex;
  align-items: center;
  font-size: 1.4rem;
}

.edit-user-form {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

/* Section Styles */
.user-info-section,
.account-settings-section,
.additional-info-section {
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 24px;
  background: #f7fafc;
}

.section-header {
  margin-bottom: 20px;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 12px;
}

.section-header h3 {
  margin: 0 0 8px 0;
  font-size: 1.2rem;
  font-weight: 600;
  color: #2d3748;
}

.user-email-display {
  font-size: 14px;
  color: #667eea;
  font-weight: 500;
  background: white;
  padding: 6px 12px;
  border-radius: 20px;
  display: inline-block;
  border: 1px solid #e2e8f0;
}

/* Form Styles */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-weight: 600;
  color: #2d3748;
  font-size: 14px;
}

.form-input {
  padding: 12px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.2s ease;
  background: white;
}

.form-input:focus {
  outline: none;
  border-color: #38b2ac;
  box-shadow: 0 0 0 3px rgba(56, 178, 172, 0.1);
}

/* Info Grid */
.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.info-item {
  background: white;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}

.info-item label {
  display: block;
  font-weight: 600;
  color: #4a5568;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.info-value {
  color: #2d3748;
  font-weight: 500;
  font-size: 14px;
}

.info-value.user-id {
  font-family: monospace;
  font-size: 12px;
  color: #718096;
  word-break: break-all;
}

/* Form Actions */
.form-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding-top: 20px;
  border-top: 1px solid #e2e8f0;
  margin-top: 20px;
}

.btn-cancel,
.btn-save {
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
}

.btn-cancel {
  background: #e2e8f0;
  color: #4a5568;
}

.btn-cancel:hover {
  background: #cbd5e0;
  transform: translateY(-1px);
}

.btn-save {
  background: linear-gradient(135deg, #38b2ac, #319795);
  color: white;
}

.btn-save:hover {
  background: linear-gradient(135deg, #319795, #2c7a7b);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(56, 178, 172, 0.3);
}

/* Premium Details Modal Styles */
.premium-details-modal {
  max-width: 700px;
}

.premium-details-modal .modal-header {
  background: linear-gradient(135deg, #ffd700 0%, #ffb347 100%);
  color: #744210;
}

.premium-details-modal .modal-header h3 {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
}

.premium-icon {
  color: #744210;
}

.user-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px;
  background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
  border-radius: 12px;
  margin-bottom: 24px;
}

.user-avatar {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.user-header .user-info {
  flex: 1;
}

.user-header .user-info h4 {
  margin: 0 0 4px 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #2d3748;
}

.user-header .user-email {
  color: #718096;
  font-size: 0.95rem;
}

.user-header .premium-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  background: linear-gradient(135deg, #ffd700 0%, #ffb347 100%);
  color: #744210;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.details-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

.detail-section {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px;
}

.detail-section h5 {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 16px 0;
  font-size: 1rem;
  font-weight: 600;
  color: #2d3748;
  padding-bottom: 8px;
  border-bottom: 1px solid #e2e8f0;
}

.detail-section h5 svg {
  color: #667eea;
}

.detail-items {
  display: grid;
  gap: 12px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
}

.detail-item .label {
  font-weight: 500;
  color: #4a5568;
  font-size: 0.9rem;
}

.detail-item .value {
  font-weight: 600;
  color: #2d3748;
  text-align: right;
}

.detail-item .value.plan-name {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.detail-item .value.price {
  color: #38a169;
  font-size: 1.1rem;
}

.detail-item .value.status.active {
  color: #38a169;
}

.detail-item .value.status.expiring {
  color: #ed8936;
}

.detail-item .value.status.expired {
  color: #e53e3e;
}

.detail-item .value.no-info {
  color: #a0aec0;
  font-style: italic;
  font-weight: 400;
}

.modal-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding-top: 24px;
  margin-top: 24px;
  border-top: 1px solid #e2e8f0;
}

.modal-actions .action-btn {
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
}

.modal-actions .action-btn.secondary {
  background: #e2e8f0;
  color: #4a5568;
}

.modal-actions .action-btn.secondary:hover {
  background: #cbd5e0;
  transform: translateY(-1px);
}

.modal-actions .action-btn.danger {
  background: linear-gradient(135deg, #e53e3e 0%, #c53030 100%);
  color: white;
}

.modal-actions .action-btn.danger:hover {
  background: linear-gradient(135deg, #c53030 0%, #9c2626 100%);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(229, 62, 62, 0.3);
}

/* Responsive adjustments for premium details modal */
@media (max-width: 768px) {
  .premium-details-modal {
    max-width: 95vw;
    margin: 10px;
  }

  .user-header {
    flex-direction: column;
    text-align: center;
    gap: 12px;
  }

  .user-header .premium-badge {
    align-self: center;
  }

  .detail-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }

  .detail-item .value {
    text-align: left;
  }

  .modal-actions {
    flex-direction: column;
  }
  .modal-actions .action-btn {
    width: 100%;
    text-align: center;
  }
  .modal-actions .action-btn.secondary {
    margin-bottom: 8px;
  }
  .modal-actions .action-btn.danger {
    margin-bottom: 0;
  }
}
.user-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px;
  background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
  border-radius: 12px;
  margin-bottom: 24px;
}

.user-avatar {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.user-header .user-info {
  flex: 1;
}

.user-header .user-info h4 {
  margin: 0 0 4px 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #2d3748;
}

.user-header .user-email {
  color: #718096;
  font-size: 0.95rem;
}

.premium-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  background: linear-gradient(135deg, #ffd700 0%, #ffb347 100%);
  color: #744210;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.details-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

.detail-section {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px;
}

.detail-section h5 {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 16px 0;
  font-size: 1rem;
  font-weight: 600;
  color: #2d3748;
  padding-bottom: 8px;
  border-bottom: 1px solid #e2e8f0;
}

.detail-section h5 svg {
  color: #667eea;
}

.detail-items {
  display: grid;
  gap: 12px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
}

.detail-item .label {
  font-weight: 500;
  color: #4a5568;
  font-size: 0.9rem;
}

.detail-item .value {
  font-weight: 600;
  color: #2d3748;
  text-align: right;
}

.detail-item .value.plan-name {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.detail-item .value.price {
  color: #38a169;
  font-size: 1.1rem;
}

.detail-item .value.status.active {
  color: #38a169;
}

.detail-item .value.status.expiring {
  color: #ed8936;
}

.detail-item .value.status.expired {
  color: #e53e3e;
}

.detail-item .value.no-info {
  color: #a0aec0;
  font-style: italic;
  font-weight: 400;
}

.modal-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding-top: 24px;
  margin-top: 24px;
  border-top: 1px solid #e2e8f0;
}

.modal-actions .action-btn {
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
}

.modal-actions .action-btn.secondary {
  background: #e2e8f0;
  color: #4a5568;
}

.modal-actions .action-btn.secondary:hover {
  background: #cbd5e0;
  transform: translateY(-1px);
}

.modal-actions .action-btn.danger {
  background: linear-gradient(135deg, #e53e3e 0%, #c53030 100%);
  color: white;
}

.modal-actions .action-btn.danger:hover {
  background: linear-gradient(135deg, #c53030 0%, #9c2626 100%);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(229, 62, 62, 0.3);
}

/* Responsive adjustments for premium details modal */
@media (max-width: 768px) {
  .premium-details-modal {
    max-width: 95vw;
    margin: 10px;
  }

  .user-header {
    flex-direction: column;
    text-align: center;
    gap: 12px;
  }

  .premium-badge {
    align-self: center;
  }

  .detail-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }

  .detail-item .value {
    text-align: left;
  }
  .modal-actions {
    flex-direction: column;
  }
}

/* Estilos para el modal de nueva receta */
.new-recipe-modal {
  max-width: 900px;
  max-height: 90vh;
  overflow-y: auto;
}

.new-recipe-form {
  max-height: calc(90vh - 140px);
  overflow-y: auto;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  align-items: stretch;
  height: 100%;
}

.form-section {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid #e9ecef;
  display: flex;
  flex-direction: column;
  min-height: 500px;
  max-height: 600px;
  overflow: hidden;
}

.form-section h3 {
  margin: 0 0 16px 0;
  color: #333;
  font-size: 1.1rem;
  font-weight: 600;
  border-bottom: 2px solid #667eea;
  padding-bottom: 8px;
  flex-shrink: 0;
}

.form-section-content {
  flex: 1;
  overflow-y: auto;
  padding-right: 4px;
}

.form-section-content::-webkit-scrollbar {
  width: 6px;
}

.form-section-content::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.form-section-content::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.form-section-content::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  margin-bottom: 6px;
  font-weight: 500;
  color: #555;
  font-size: 0.9rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: 10px 12px;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  background: white;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.form-textarea {
  resize: vertical;
  min-height: 80px;
}

.dietary-options {
  display: flex;
  gap: 20px;
  margin-top: 12px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  color: #555;
}

.form-checkbox {
  width: 18px;
  height: 18px;
  accent-color: #667eea;
}

.checkmark {
  font-weight: 500;
}

/* Estilos para ingredientes */
.ingredient-input,
.step-input {
  margin-bottom: 16px;
}

.input-group {
  display: flex;
  gap: 8px;
  align-items: flex-start;
}

.input-group .form-input,
.input-group .form-textarea {
  flex: 1;
}

.add-btn {
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px 12px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  height: 44px;
}

.add-btn:hover {
  background: #5a6fd8;
}

.ingredients-list,
.steps-list,
.youtube-list {
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  background: white;
}

.ingredient-item,
.step-item,
.youtube-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  border-bottom: 1px solid #f1f3f4;
  gap: 12px;
  min-height: 48px;
}

.ingredient-item:last-child,
.step-item:last-child,
.youtube-item:last-child {
  border-bottom: none;
}

.step-item {
  align-items: flex-start;
}

.ingredient-item span,
.youtube-url {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}

.step-number {
  background: #667eea;
  color: white;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 600;
  flex-shrink: 0;
  margin-top: 2px;
}

.step-text {
  flex: 1;
  line-height: 1.4;
  color: #333;
}

/* Estilos específicos para YouTube */
.youtube-input {
  margin-bottom: 16px;
}

.youtube-info {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.youtube-icon {
  color: #ff0000;
  flex-shrink: 0;
}

.youtube-url {
  color: #333;
  font-size: 0.9rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
  min-width: 0;
}

.youtube-list {
  margin-top: 8px;
}

.remove-btn {
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.3s ease;
  flex-shrink: 0;
}

.remove-btn:hover {
  background: #c82333;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid #e9ecef;
}

.btn-secondary {
  background: #6c757d;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background-color 0.3s ease;
}

.btn-secondary:hover {
  background: #5a6268;
}

.btn-primary {
  background: #667eea;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background-color 0.3s ease;
  display: flex;
  align-items: center;
}

.btn-primary:hover:not(:disabled) {
  background: #5a6fd8;
}

.btn-primary:disabled {
  background: #adb5bd;
  cursor: not-allowed;
}

/* Responsive para el modal de nueva receta */
@media (max-width: 768px) {
  .new-recipe-modal {
    max-width: 95vw;
    margin: 10px;
  }

  .form-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .dietary-options {
    flex-direction: column;
    gap: 12px;
  }

  .modal-actions {
    flex-direction: column;
  }

  .btn-secondary,
  .btn-primary {
    width: 100%;
    justify-content: center;
  }
}
</style>
