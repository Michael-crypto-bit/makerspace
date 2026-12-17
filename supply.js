// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";

import { arrayRemove, serverTimestamp, deleteDoc, where, query, getFirestore, collection, addDoc, getDocs, doc, updateDoc } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";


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

export const addItem = async function(){ //adds a new supply item (later request) to the supplyList container on firebase, only called from supply.html
  const location = document.getElementById("location").value;
  const name = document.getElementById("name").value;
  const justification = document.getElementById("justification").value;
  const quantity = document.getElementById("quantity").value;
  const docRef = await addDoc(collection(db, "supplyList"), {
    name: name,
    justification: justification,
    quantity: quantity,
    location: location,
    requested: true,
  });
  console.log("document written with ID: ",docRef.id);
  const updateTimestamp = await updateDoc(docRef, {
    timestamp: serverTimestamp()
    
});
  document.getElementById("name").value = "";
  document.getElementById("justification").value = "";
  document.getElementById("quantity").value = "";
}

var coll = document.getElementsByClassName("collapsible"); //collapsible list framework for the supply list on supply.html page
var i;

for (i = 0; i < coll.length; i++) {
  coll[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var content = this.nextElementSibling;
    if (content.style.display === "block") {
      content.style.display = "none";
    } else {
      content.style.display = "block";
    }
  });
}

export const showSupplies = async function(location){ //displays supplies in each respective dropdown location on supply.html
// collapsible list are called for simplicity 1, 2, 3, or 4, as that is the value of the dropdowns on supply.html
  var itemsToDo;
  if(location == "4"){
    itemsToDo = document.getElementById("4");
    itemsToDo.innerHTML = "";
  }
  else if(location == "3"){
    itemsToDo = document.getElementById("3");
    itemsToDo.innerHTML = "";
  }
  else if(location == "2"){
    itemsToDo = document.getElementById("2");
    itemsToDo.innerHTML = "";
  }
  else{
    itemsToDo = document.getElementById("1");
    itemsToDo.innerHTML = "";
  }

 const incompleteQuery = query(collection(db, "supplyList"), where("location","==",location), where("requested","==",false));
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

  itemsToDo.appendChild(newPar5);
  itemsToDo.appendChild(newPar4); //pushes to different locations 1 of 4 so need somewhat hard coding
  
  itemsToDo.appendChild(document.createElement("hr"));
  itemsToDo.appendChild(document.createElement("br"));
  if(location == "4"){
    document.getElementById("4").value = itemsToDo;
  }
  else if(location == "3"){
    document.getElementById("3").value = itemsToDo;
  }
  else if(location == "2"){
    document.getElementById("2").value = itemsToDo;
  }
  else{
    document.getElementById("1").value = itemsToDo;
  }
}
);
};