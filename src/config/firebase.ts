import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// TODO: Reemplaza estas variables con las credenciales de tu proyecto de Firebase
const firebaseConfig = {
	apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "dummy-api-key",
	authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "dummy-auth-domain.firebaseapp.com",
	projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "dummy-project-id",
	storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "dummy-project-id.appspot.com",
	messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "00000000000",
	appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:00000000000:web:0000000000000000"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar la instancia de autenticación para usarla en la app
export const auth = getAuth(app);
