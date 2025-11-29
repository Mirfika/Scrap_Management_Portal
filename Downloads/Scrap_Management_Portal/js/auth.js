import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { 
  getFirestore,
  doc,
  setDoc,
  getDoc 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// SIGN UP
window.signup = async function(){
  let email = document.getElementById("signup-email").value;
  let pass = document.getElementById("signup-password").value;

  const userCred = await createUserWithEmailAndPassword(auth,email,pass);
  const uid = userCred.user.uid;

  // Give role = customer
  await setDoc(doc(db,"users",uid),{
    email:email,
    role:"customer"
  });

  alert("Signup successful!");
  location.href="user-dashboard.html";
};

// LOGIN
window.login = async function(){
  let email = document.getElementById("login-email").value;
  let pass = document.getElementById("login-password").value;

  const uc = await signInWithEmailAndPassword(auth,email,pass);
  const uid = uc.user.uid;

  const snap = await getDoc(doc(db,"users",uid));
  const role = snap.data().role;

  if(role === "admin") location.href="admin-dashboard.html";
  else location.href="user-dashboard.html";
};

setDoc(doc(db, "users", uid), {
    email: email,
    role: "customer"
  });

import { GoogleAuthProvider, signInWithPopup } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
const provider = new GoogleAuthProvider();

window.googleLogin = async function () {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
  
    const snap = await getDoc(doc(db, "users", user.uid));
    if (!snap.exists()) return alert("No role assigned.");
  
    if (snap.data().role !== "admin") return alert("Not an admin!");
  
    location.href = "admin-dashboard.html";
  };

  const provider = new GoogleAuthProvider();

window.customerGoogleLogin = async function () {
  hideMsg();
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    const userRef = doc(db, "users", user.uid);
    let snap = await getDoc(userRef);

    // Auto-create user if missing
    if (!snap.exists()) {
      await setDoc(userRef, {
        email: user.email,
        role: "customer" // assign customer role automatically
      });
      snap = await getDoc(userRef);
    }

    const role = snap.data().role;
    if (role !== "customer") {
      showMsg("This Google account is not a customer.");
      return;
    }

    window.location.href = "user-dashboard.html";

  } catch (err) {
    console.error(err);
    showMsg(err.message);
  }
};