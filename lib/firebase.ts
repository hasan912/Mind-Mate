import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
    apiKey: "AIzaSyDui7woSF1SvgNrZVLDybyfaoNeHziXSBw",
  authDomain: "mental-health-3e2c9.firebaseapp.com",
  projectId: "mental-health-3e2c9",
  storageBucket: "mental-health-3e2c9.firebasestorage.app",
  messagingSenderId: "786260717378",
  appId: "1:786260717378:web:b33c9e904658f5ebc922db",
  measurementId: "G-7DZEZD9XZ0"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
