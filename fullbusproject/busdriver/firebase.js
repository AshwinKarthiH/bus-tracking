// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCHyMdNoLN1Qiyja6vqefmeJUfLGeCB4i4",
  authDomain: "bustracking-afe80.firebaseapp.com",
  databaseURL: "https://bustracking-afe80-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "bustracking-afe80",
  storageBucket: "bustracking-afe80.firebasestorage.app",
  messagingSenderId: "1011085606910",
  appId: "1:1011085606910:web:1a3409f74538536cac0aaf",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);

