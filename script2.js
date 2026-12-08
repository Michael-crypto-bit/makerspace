// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import {arrayRemove, serverTimestamp, deleteDoc, where, query, getFirestore, collection, addDoc, getDocs, doc, updateDoc } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";
import {  getAuth, signInWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/10.0.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCinc3NEqDVIxyM4fJ7P8CRo4xMAc1IaXg",
  authDomain: "makerspace-18269.firebaseapp.com",
  projectId: "makerspace-18269",
  storageBucket: "makerspace-18269.firebasestorage.app",
  messagingSenderId: "343570133102",
  appId: "1:343570133102:web:5311039f12a0af24e8367f",
  measurementId: "G-ME346D5CEX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export const adminSignIn = async function(){//admin transition function that pulls the email and password for the login page, and then transitions to check.html where it will actually check if admin or not
    const adminEmail = document.getElementById('adminEmail').value;
    const password = document.getElementById('aPassword').value;
localStorage.setItem('e',adminEmail);
localStorage.setItem('p',password);
window.location.href = 'check.html';
};

export const studentSignIn = async function(){//student sign in function, that is done on page, then forwarding to home page on a successful sign in, otherwise remains on login page
    const studentEmail = document.getElementById('studentEmail').value;
    const password = document.getElementById('sPassword').value;

    signInWithEmailAndPassword(auth, studentEmail, password)//firebase authentication
        .then((userCredential) => {
            const user = userCredential.user;
            console.log('Signed in as:', user.email);
            localStorage.setItem('admin', false);
            localStorage.setItem('name', studentEmail);
            window.location.href = 'home.html';
        })
        .catch((error) => {
            const err = confirm("sign in error please check username and password")
            document.getElementById('studentEmail').value = "";
            document.getElementById('sPassword').value = "";
            console.error('Sign in error:', error.message);
        });
};

export const showStudentWindow = async function(){ //displays the student sign in popup on click
  const form = document.getElementById('studentLoginForm');

  const currentDisplay = window.getComputedStyle(form).display;
  if (currentDisplay === 'none' || form.style.display === '') {
      form.style.display = 'block'; 
  } else {
      form.style.display = 'none';
  }
};

export const showAdminWindow = async function(){ //displays the admin sign in popup on click
  const form = document.getElementById('adminLoginForm');

  const currentDisplay = window.getComputedStyle(form).display;
  if (currentDisplay === 'none' || form.style.display === '') {
      form.style.display = 'block'; 
  } else {
      form.style.display = 'none';
  }
};