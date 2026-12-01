// Firebase configuration for RoadCast public showcase
// Project: yol-hikayeleri (from .firebaserc and admin/index.html)

export const firebaseConfig = {
  apiKey: 'AIzaSyCwZQnJJDhjVF4reZubRTZmlwPA5Gz3sKg',
  authDomain: 'yol-hikayeleri.firebaseapp.com',
  projectId: 'yol-hikayeleri',
  storageBucket: 'yol-hikayeleri.firebasestorage.app',
  messagingSenderId: '105033776635',
  appId: '1:105033776635:android:39a6dd5f5cd617554c9f5e'
};

let app = null;
let db = null;

export async function initFirebase() {
  if (app) return { app, db };
  
  try {
    const { initializeApp } = await import('https://www.gstatic.com/firebasejs/10.12.4/firebase-app.js');
    const { getFirestore } = await import('https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js');
    
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    
    return { app, db };
  } catch (error) {
    console.warn('Firebase initialization failed, using fallback data:', error);
    return { app: null, db: null };
  }
}

export function getDb() {
  return db;
}

export function isFirebaseReady() {
  return !!db;
}