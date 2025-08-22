import { initializeApp, getApps, getApp, type FirebaseApp } from "@firebase/app";
import { getFirestore, type Firestore } from "@firebase/firestore";
import { getStorage, type FirebaseStorage } from "@firebase/storage";
import { getAuth, type Auth } from "@firebase/auth";

// =================================================================================
// Konfigurasi ini telah dikemas kini dengan maklumat projek Firebase anda.
// =================================================================================
const firebaseConfig = {
  apiKey: "AIzaSyByLWWu-WSL1qKPKhgPuK-kr_RUWb9H8_I",
  authDomain: "my-pa-bot-465719.firebaseapp.com",
  projectId: "my-pa-bot-465719",
  storageBucket: "my-pa-bot-465719.appspot.com",
  messagingSenderId: "271599862358",
  appId: "1:271599862358:web:7cf8e6f83d97f83720b1f7"
};


// Inisialisasi Firebase menggunakan kaedah moden untuk mengelakkan inisialisasi semula
const app: FirebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Inisialisasi servis-servis Firebase
export const db: Firestore = getFirestore(app);
export const storage: FirebaseStorage = getStorage(app);
export const auth: Auth = getAuth(app);
