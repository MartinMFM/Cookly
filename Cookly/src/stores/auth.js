import { defineStore } from 'pinia';
import { auth } from '@/firebase';
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendEmailVerification,
  onAuthStateChanged
} from "firebase/auth";
import { doc, setDoc, getFirestore, serverTimestamp } from "firebase/firestore";
import { db } from "@/firebase";

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    loading: false,
    error: null,
    authChecked: false
  }),
  getters: {
    isAuthenticated: (state) => !!state.user,
    isEmailVerified: (state) => state.user?.emailVerified || false
  },
  actions: {
    async register({ email, password, name }) {
      this.loading = true;
      this.error = null;
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        this.user = userCredential.user;
        
        // Añade esta parte para crear el documento en Firestore
        await setDoc(doc(db, "users", userCredential.user.uid), {
          name: name,
          email: email,
          premium: {
            active: false,
            type: null,
            startDate: null,
            endDate: null,
            stripeSubscriptionId: null
          },
          savedRecipes: [],
          favorites: [],
          createdAt: serverTimestamp()
        });
    
        await this.sendVerificationEmail();
        return true;
        
      } catch (error) {
        this.error = this.getFirebaseError(error.code);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async sendVerificationEmail() {
      if (!auth.currentUser) throw new Error("No hay usuario autenticado");
      
      try {
        await sendEmailVerification(auth.currentUser);
        return true;
      } catch (error) {
        console.error("Error al enviar el correo de verificación:", error);
        throw error;
      }
    },

    async login({ email, password }) {
      this.loading = true;
      this.error = null;
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        this.user = userCredential.user;
        
        if (!this.user.emailVerified) {
          this.error = "Por favor verifica tu correo electrónico antes de iniciar sesión";
          await this.logout();
          return false;
        }
        
        await this.fetchUserData(this.user.uid);
        return true;
        
      } catch (error) {
        this.error = this.getFirebaseError(error.code);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async saveUserData(userData) {
      const { db } = await import('@/firebase');
      const { doc, setDoc } = await import('firebase/firestore');
      
      await setDoc(doc(db, "users", userData.uid), {
        name: userData.name,
        email: userData.email,
        emailVerified: userData.emailVerified || false,
        createdAt: userData.createdAt,
        updatedAt: new Date()
      }, { merge: true });
    },

    async fetchUserData(uid) {
      const { db } = await import('@/firebase');
      const { doc, getDoc } = await import('firebase/firestore');
      
      try {
        const userDoc = await getDoc(doc(db, "users", uid));
        if (userDoc.exists()) {
          this.userData = userDoc.data();
        } else {
          console.warn("No user data found in Firestore for UID:", uid);
          this.userData = null;
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        throw error;
      }
    },

    async logout() {
      this.loading = true;
      try {
        await signOut(auth);
        this.user = null;
        this.userData = null;
      } catch (error) {
        this.error = this.getFirebaseError(error.code);
      } finally {
        this.loading = false;
      }
    },

    async cancelPremiumSubscription() {
      try {
        if (!this.user?.premium?.stripeSubscriptionId) return;
        
        const response = await fetch('https://us-central1-TU_PROYECTO.cloudfunctions.net/cancelSubscription', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${await getAuth().currentUser.getIdToken()}`
          },
          body: JSON.stringify({
            subscriptionId: this.user.premium.stripeSubscriptionId
          })
        });
        
        if (!response.ok) throw new Error('Error al cancelar');
        
        // Actualiza el estado local
        this.user.premium.active = false;
        return true;
      } catch (error) {
        console.error(error);
        throw error;
      }
    },

    initializeAuthListener() {
      onAuthStateChanged(auth, (user) => {
        this.user = user;
        this.authChecked = true;
      });
    },

    getFirebaseError(code) {
      const errors = {
        'auth/email-already-in-use': 'El correo ya está en uso',
        'auth/invalid-email': 'Correo electrónico inválido',
        'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres',
        'auth/user-not-found': 'Usuario no encontrado',
        'auth/wrong-password': 'Contraseña incorrecta',
        'auth/too-many-requests': 'Demasiados intentos. Intenta más tarde.',
        'auth/requires-recent-login': 'Esta operación es sensible y requiere autenticación reciente',
        'auth/email-already-exists': 'El correo electrónico ya está en uso por otro usuario',
        'auth/operation-not-allowed': 'La autenticación por correo electrónico no está habilitada'
      };
      return errors[code] || 'Ocurrió un error. Por favor inténtalo de nuevo.';
    }
  }
});