// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";

import { arrayRemove, serverTimestamp, deleteDoc, where, query, getFirestore, collection, addDoc, getDocs, doc, updateDoc, Timestamp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

import { getAuth, signOut } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-auth.js";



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

export const showName = async function() {
  console.log(localStorage.getItem('name'))
  if (window.location.href.includes("home")||window.location.href.includes("admin")||window.location.href.includes("supply")) {
    document.getElementById("loggedin").innerHTML = localStorage.getItem('name');
  }
}

export const showItems = async function(){ // shows all service hour options on BOTH home and admin page, with the only difference that the home page requires you to claim before completing, where the admin page just completes
 const itemsToDo = document.getElementById("output");
 itemsToDo.innerHTML = "";

 const incompleteQuery = query(collection(db, "makerspace"), where("completed", "==", false)); //only pulls non-completed items
 const incompleteSnapshot = await getDocs(incompleteQuery);
 console.warn("firebase successfully read"); 
 incompleteSnapshot.forEach((item) => {
  const newPar = document.createElement("label");
  newPar.innerHTML = item.data().name;
  newPar.htmlFor = item.id;
  const newPar2 = document.createElement("label");
  if(item.data().category != undefined){
    newPar2.innerHTML = "<h3><strong>"+item.data().category+":";
    newPar2.htmlFor = item.id;
  }

  const newPar4 = document.createElement("label");
  const newPar5 = document.createElement("label");
  if(item.data().inProgress != undefined){
    newPar4.innerHTML = item.data().inProgress;
    newPar4.htmlFor = item.id;
    newPar5.innerHTML = "<br><br><strong>in progress: ";
    newPar5.htmlFor = item.id;
  }
  const checkbox = document.createElement("button");
  if(item.data().inProgress == true || window.location.href.includes("adminLogin")){
      checkbox.innerHTML = "complete";
      checkbox.onclick = async function(){
      await updateDoc(doc(db, "makerspace", item.id), {completed: true, inProgress: false, user: localStorage.getItem('name')});
      showItems();
    }
  }
  else{
    checkbox.innerHTML = "claim";
    checkbox.onclick = async function(){
      await updateDoc(doc(db, "makerspace", item.id), {inProgress: true, user: localStorage.getItem('name')});
      showItems();
    };
    }

  const newPar6 = document.createElement("label");
  if(item.data().user != ""){
    newPar6.innerHTML = "<br><strong>claimer: </strong>"+item.data().user;
    newPar6.htmlFor = item.id;
  }
  else{
    newPar6.innerHTML = "<strong><br>unclaimed</strong>";
    newPar6.htmlFor = item.id;
  }
  const newPar7 = document.createElement("label");
  if(item.data().notes !="" && item.data().notes != undefined){
    newPar7.innerHTML = "<br><br><strong> comments by claimer:</strong> <br>"+item.data().notes+"<br>";
    newPar7.htmlFor = item.id
  }

  const cardDiv = document.createElement("div");
  cardDiv.className = "card";

  //Category + Task Name
  const topSection = document.createElement("div");
  topSection.className = "card-top";
  topSection.appendChild(newPar);
  topSection.appendChild(newPar2);

  //In Progress + Claimer + Notes
  const middleSection = document.createElement("div");
  middleSection.className = "card-middle";
  middleSection.appendChild(newPar5);
  middleSection.appendChild(newPar4);
  middleSection.appendChild(newPar6);
  middleSection.appendChild(newPar7);
  middleSection.appendChild(checkbox);


  

  cardDiv.appendChild(topSection);
  cardDiv.appendChild(middleSection);

  itemsToDo.appendChild(cardDiv);
  }
  );
};


export const addItem = async function(item){ //pushes a new service hour opportunity to firebase, called from the admin page form
  const dropdown = document.getElementById("dropdown").value;
  const dueDate = document.getElementById("calendar").value;
  const dateObject = new Date(`${dueDate}T00:00:00`);

    // 2. Convert the JS Date into a Firebase Timestamp
    const firebaseTimestamp = Timestamp.fromDate(dateObject);
  const docRef = await addDoc(collection(db, "makerspace"), {
    name: item,
    completed: false,
    user: "",
    inProgress: false,
    category: dropdown,
    dueDate: firebaseTimestamp,
  });
  console.log("document written with ID: ",docRef.id);
  const updateTimestamp = await updateDoc(docRef, {
    timestamp: serverTimestamp()
    
});
  document.getElementById("input").value = "";
  showItems();
}
export function logout(){ // Sign out from Firebase AND clear localStorage items
  const auth = getAuth();
  signOut(auth)
  .then(() => {
    localStorage.removeItem("p"); // Clean up stored variables
    localStorage.removeItem('p');
    localStorage.removeItem('e');
    localStorage.removeItem('name');
    localStorage.setItem('admin',false);
      console.log("Signed out successfully");
    window.location.href = 'login.html';
  })
  .catch((error) => {
    console.error("Sign out error:", error);
  });
}

export const showRequests = async function(){ //displays supply request on admin page
    var itemsToDo;
    itemsToDo = document.getElementById("requests");
    itemsToDo.innerHTML = "";

 const incompleteQuery = query(collection(db, "supplyList"), where("requested","==",true));
 const incompleteSnapshot = await getDocs(incompleteQuery);
 console.warn("firebase successfully read"); 
 incompleteSnapshot.forEach((item) => {
  const newPar4 = document.createElement("label");
  const newPar5 = document.createElement("label");
  if(item.data().name != undefined){
    newPar4.innerHTML = item.data().name;
    newPar4.htmlFor = item.id;
    newPar5.innerHTML = "<br><br><strong>Item: ";
    newPar5.htmlFor = item.id;
  }

  const checkbox = document.createElement("button");
      checkbox.innerHTML = "complete";
      checkbox.onclick = async function(){
      await updateDoc(doc(db, "supplyList", item.id), {requested: false});
      showRequests();
    }
    const deletebox = document.createElement("button");
      deletebox.innerHTML = "delete";
      deletebox.onclick = async function(){
      await deleteDoc(doc(db, "supplyList", item.id));
      showRequests();
    }

    const newPar2 = document.createElement("label");
  const newPar3 = document.createElement("label");
  if(item.data().justification != ""){
    newPar2.innerHTML = item.data().justification;
    newPar2.htmlFor = item.id;
    newPar3.innerHTML = "<br><br><strong>justification: ";
    newPar3.htmlFor = item.id;
  }

  const cardDiv = document.createElement("div");
  cardDiv.className = "card";

  cardDiv.appendChild(newPar5);
  cardDiv.appendChild(newPar4);
  cardDiv.appendChild(checkbox);
  cardDiv.appendChild(deletebox);
  cardDiv.appendChild(newPar3);
  cardDiv.appendChild(newPar2);
  cardDiv.appendChild(document.createElement("br"));
  itemsToDo.appendChild(cardDiv);
  
  document.getElementById("requests").value = itemsToDo;
}
);
};
