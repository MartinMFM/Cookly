import { defineStore } from 'pinia';
import { auth } from '@/firebase';
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";
import { doc, setDoc, getFirestore } from "firebase/firestore";

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    userData: null, 
    loading: false,
    error: null
  }),
  getters: {
    isAuthenticated: (state) => !!state.user,
    currentUser: (state) => state.user,
    currentUserData: (state) => state.userData
  },
  actions: {
    async login({ email, password }) {
      this.loading = true;
      this.error = null;
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        this.user = userCredential.user;
        await this.fetchUserData(userCredential.user.uid);
      } catch (error) {
        this.error = this.getFirebaseError(error.code);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async register({ name, email, password }) {
      this.loading = true;
      this.error = null;
      try {

        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        this.user = userCredential.user;
        
        await this.saveUserToFirestore({
          uid: userCredential.user.uid,
          name,
          email,
          createdAt: new Date(),
          role: 'user', 
          favorites: [] 
        });
        
        await this.fetchUserData(userCredential.user.uid);
        
      } catch (error) {
        this.error = this.getFirebaseError(error.code);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async saveUserToFirestore(userData) {
      const { db } = await import('@/firebase');
      try {
        await setDoc(doc(db, "users", userData.uid), {
          name: userData.name,
          email: userData.email,
          createdAt: userData.createdAt,
          role: userData.role,
          favorites: userData.favorites || [],
          updatedAt: new Date()
        });
      } catch (error) {
        console.error("Error saving user to Firestore:", error);
        throw error;
      }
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

    initializeAuthListener() {
      onAuthStateChanged(auth, async (user) => {
        this.user = user;
        if (user) {
          await this.fetchUserData(user.uid);
        } else {
          this.userData = null;
        }
      });
    },

    getFirebaseError(code) {
      const errors = {
        'auth/email-already-in-use': 'El correo ya está en uso',
        'auth/invalid-email': 'Correo electrónico inválido',
        'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres',
        'auth/user-not-found': 'Usuario no encontrado',
        'auth/wrong-password': 'Contraseña incorrecta',
        'auth/too-many-requests': 'Demasiados intentos. Intenta más tarde.'
      };
      return errors[code] || 'Ocurrió un error';
    }
  }
});