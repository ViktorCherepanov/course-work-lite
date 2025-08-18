import { initializeApp } from '@angular/fire/app';
import { getAuth } from '@angular/fire/auth';
import { getFirestore } from '@angular/fire/firestore';
import { getStorage } from '@angular/fire/storage';
import { getAnalytics } from '@angular/fire/analytics';

const firebaseConfig = {
  apiKey: 'AIzaSyBlDvdEPizDRSi3e8fJq-6r86XyECTYNNM',
  authDomain: 't-bank-course-work.firebaseapp.com',
  projectId: 't-bank-course-work',
  storageBucket: 't-bank-course-work.firebasestorage.app',
  messagingSenderId: '1079532619587',
  appId: '1:1079532619587:web:5edea4fe7edeb9593a51f6',
  measurementId: 'G-1FQW65G51W',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const firestore = getFirestore(app);
export const storage = getStorage(app);
export const analytics = getAnalytics(app);
