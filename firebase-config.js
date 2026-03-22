// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCgI248gmKKt_6OiuijPvLp-ie6rH8OYf8",
  authDomain: "speedx-17207.firebaseapp.com",
  databaseURL: "https://speedx-17207-default-rtdb.firebaseio.com",
  projectId: "speedx-17207",
  storageBucket: "speedx-17207.firebasestorage.app",
  messagingSenderId: "697619747513",
  appId: "1:697619747513:web:6bfc12435b2c5815058168",
  measurementId: "G-HHQMSWQJZF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };