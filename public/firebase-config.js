import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getDatabase,
  ref,
  get,
  set,
  update,
  onValue,
  remove
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCDHMb0hRJOLnNKTp0krtIwwJAPfxh9vws",
  authDomain: "jogo-do-milhao-edicarsia.firebaseapp.com",
  databaseURL: "https://jogo-do-milhao-edicarsia-default-rtdb.firebaseio.com",
  projectId: "jogo-do-milhao-edicarsia",
  storageBucket: "jogo-do-milhao-edicarsia.firebasestorage.app",
  messagingSenderId: "118141885072",
  appId: "1:118141885072:web:b998fc19b0e971c4f41615",
  measurementId: "G-4LQP7QTB4H"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, get, set, update, onValue, remove };