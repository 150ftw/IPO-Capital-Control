import { initializeApp, getApps } from "firebase/app";
import { getFirestore, doc, onSnapshot, setDoc, getDoc } from "firebase/firestore";

const CONFIG_KEY = "ipo-firebase-config-v1";

export const defaultFirebaseConfig = {
  apiKey: "AIzaSyAGBOUvQP4Dke1VXiyXMxPV-6m5JEmBdw8",
  authDomain: "ipo-capital-control-dashboard.firebaseapp.com",
  projectId: "ipo-capital-control-dashboard",
  storageBucket: "ipo-capital-control-dashboard.firebasestorage.app",
  messagingSenderId: "438930243017",
  appId: "1:438930243017:web:a8c387b9404f8dc5053c18",
  measurementId: "G-4FSRZ7SDRK"
};

let app = null;
let db = null;
let unsubscribeListener = null;

export function loadSavedFirebaseConfig() {
  try {
    const raw = localStorage.getItem(CONFIG_KEY);
    return raw ? JSON.parse(raw) : defaultFirebaseConfig;
  } catch (e) {
    return defaultFirebaseConfig;
  }
}

export function saveFirebaseConfig(config) {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
}

export function removeFirebaseConfig() {
  localStorage.removeItem(CONFIG_KEY);
  if (unsubscribeListener) {
    unsubscribeListener();
    unsubscribeListener = null;
  }
  app = null;
  db = null;
}

export function initFirebase(config = defaultFirebaseConfig) {
  try {
    if (!config || !config.apiKey || !config.projectId) {
      return { success: false, error: "Missing required API key or Project ID" };
    }
    const existingApps = getApps();
    if (existingApps.length > 0) {
      app = existingApps[0];
    } else {
      app = initializeApp(config);
    }
    db = getFirestore(app);
    return { success: true, db };
  } catch (err) {
    console.error("Firebase Init Error:", err);
    return { success: false, error: err.message };
  }
}

export function isFirebaseReady() {
  return app !== null && db !== null;
}

export function subscribeToFirebaseState(onUpdate, onError) {
  if (!db) {
    if (onError) onError(new Error("Firebase is not initialized"));
    return () => {};
  }
  
  if (unsubscribeListener) {
    unsubscribeListener();
  }

  const docRef = doc(db, "ipo_dashboard", "master_state");
  
  unsubscribeListener = onSnapshot(docRef, (docSnap) => {
    if (docSnap.exists()) {
      onUpdate(docSnap.data());
    } else {
      onUpdate(null);
    }
  }, (err) => {
    console.error("Firestore Snapshot Error:", err);
    if (onError) onError(err);
  });

  return unsubscribeListener;
}

export async function pushStateToFirebase(state) {
  if (!db) {
    throw new Error("Firebase Firestore is not initialized. Please configure Firebase settings first.");
  }
  const docRef = doc(db, "ipo_dashboard", "master_state");
  const cleanState = {
    pool: Number(state.pool || 0),
    reserve: Number(state.reserve || 0),
    pans: Array.isArray(state.pans) ? state.pans : [],
    ipos: Array.isArray(state.ipos) ? state.ipos : [],
    lastUpdated: new Date().toISOString()
  };
  await setDoc(docRef, cleanState);
  return cleanState;
}

export async function fetchStateFromFirebase() {
  if (!db) return null;
  const docRef = doc(db, "ipo_dashboard", "master_state");
  const snap = await getDoc(docRef);
  return snap.exists() ? snap.data() : null;
}
