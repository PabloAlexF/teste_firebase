import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore' //conexão com o banco

const firebaseConfig = {
  apiKey: "AIzaSyCKQ3lZjMudUhbdmUfnCVKTTznNvZbhep0",
  authDomain: "curso-c42b7.firebaseapp.com",
  projectId: "curso-c42b7",
  storageBucket: "curso-c42b7.firebasestorage.app",
  messagingSenderId: "418808915860",
  appId: "1:418808915860:web:014abdcdd43b38f0395181",
  measurementId: "G-8DEW6MFJJB"
}; //config

const firebaseApp = initializeApp(firebaseConfig); // iniciamos o firebase

export const db = getFirestore(firebaseApp);  //inicializamos o banco
