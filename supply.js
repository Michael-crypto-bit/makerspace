// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
// TODO: import libraries for Cloud Firestore Database
// https://firebase.google.com/docs/firestore
import { arrayRemove, serverTimestamp, deleteDoc, where, query, getFirestore, collection, addDoc, getDocs, doc, updateDoc } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

// Your web app's Firebase configuration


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

export const addItem = async function(){
  const location = document.getElementById("location").value;
  const name = document.getElementById("name").value;
  const justification = document.getElementById("justification").value;
  const quantity = document.getElementById("quantity").value;
  const docRef = await addDoc(collection(db, "supplyList"), {
    // if(document.getElementById("newItem").value == ""){break: any}
    name: name,
    justification: justification,
    quantity: quantity,
    location: location,
  });
  console.log("document written with ID: ",docRef.id);
  const updateTimestamp = await updateDoc(docRef, {
    timestamp: serverTimestamp()
    
});
document.getElementById("name").value = "";
document.getElementById("justification").value = "";
document.getElementById("quantity").value = "";
}

var coll = document.getElementsByClassName("collapsible");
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

export const showSupplies = async function(location){
  console.log(localStorage.getItem('name'))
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

 const incompleteQuery = query(collection(db, "supplyList"), where("location","==",location));
 const incompleteSnapshot = await getDocs(incompleteQuery);
 console.warn("firebase successfully read"); 
 console.log("hi27"+incompleteSnapshot);

 incompleteSnapshot.forEach((item) => {
    console.log("hi63 "+item.data().name);
  
    const newPar0 = document.createElement("label");
  const newPar1 = document.createElement("label");
  if(item.data().quantity != undefined){
    newPar0.innerHTML = item.data().quantity;
    newPar0.htmlFor = item.id;
    newPar1.innerHTML = "<br><br><strong>Quantity: ";
    newPar1.htmlFor = item.id;
  }
  console.log('hi329');
  const newPar2 = document.createElement("label");
  const newPar3 = document.createElement("label");
  if(item.data().location != undefined){
    newPar2.innerHTML = item.data().location;
    newPar2.htmlFor = item.id;
    newPar3.innerHTML = "<br><br><strong>location: ";
    newPar3.htmlFor = item.id;
  }
  
  const newPar4 = document.createElement("label");
  const newPar5 = document.createElement("label");
  if(item.data().name != undefined){
    newPar4.innerHTML = item.data().name;
    newPar4.htmlFor = item.id;
    newPar5.innerHTML = "<br><br><strong>Item: ";
    newPar5.htmlFor = item.id;
  }

  itemsToDo.appendChild(newPar5);
  itemsToDo.appendChild(newPar4);
  itemsToDo.appendChild(newPar3);
  itemsToDo.appendChild(newPar2);
  itemsToDo.appendChild(newPar1);
  itemsToDo.appendChild(newPar0);
  console.log("HI45");
  itemsToDo.appendChild(document.createElement("hr"));itemsToDo.appendChild(document.createElement("br"));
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
  console.log("hi"+itemsToDo);
}
);
};