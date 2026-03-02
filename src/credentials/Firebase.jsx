import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAMiOiaCtTIv236T2xxLcoloWoSgRYaIHQ",
  authDomain: "sip-and-bite-login-signup.firebaseapp.com",
  projectId: "sip-and-bite-login-signup",
  storageBucket: "sip-and-bite-login-signup.firebasestorage.app",
  messagingSenderId: "171198928759",
  appId: "1:171198928759:web:776838ce03b754bd3f3372"
};

const app = initializeApp(firebaseConfig);
getAnalytics(app); 

export const auth = getAuth(app); 
