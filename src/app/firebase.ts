import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyCL6vaCaLrkMYZbl67ME9dsSNJDM_pb8fY',
  authDomain: 'mini-crm-eaf70.firebaseapp.com',
  projectId: 'mini-crm-eaf70',
  storageBucket: 'mini-crm-eaf70.firebasestorage.app',
  messagingSenderId: '63059403399',
  appId: '1:63059403399:web:1d487b552fb1e15e470e22',
};

export const auth = getAuth(initializeApp(firebaseConfig));