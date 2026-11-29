// ---------------- FIREBASE CONNECTION ----------------

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
    getFirestore,
    collection,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    doc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import {
    getAuth,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCYBVJJ2cp1jstKRFwbnutevPytJ996vmM",
  authDomain: "iol-track-clinic.firebaseapp.com",
  projectId: "iol-track-clinic",
  storageBucket: "iol-track-clinic.firebasestorage.app",
  messagingSenderId: "844400968636",
  appId: "1:844400968636:web:28891691fe922fa05221b9"
};
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore database
const db = getFirestore(app);

// Initialize Authentication
const auth = getAuth(app);

// Stock collection
const stockCollection = collection(db, "iol_stock");
// ---------------- PAGE NAVIGATION ----------------
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    const selectedPage = document.getElementById(pageId);
    if (selectedPage) selectedPage.classList.remove("hidden");
}
window.showPage = showPage;
// Load saved stock
let stockRecords = [];

try {
    stockRecords = JSON.parse(localStorage.getItem("iolStockRecords")) || [];
} catch (error) {
    stockRecords = [];
}

const stockForm = document.getElementById("stockForm");
const stockTableBody = document.getElementById("stockTableBody");

let editingIndex = null;

// Save stock to browser storage
function saveStock() {
    localStorage.setItem("iolStockRecords", JSON.stringify(stockRecords));
}

// Display stock table
function displayStock() {
    stockTableBody.innerHTML = "";

    stockRecords.forEach((stock, index) => {
        const row = document.createElement("tr");

        const details = [
            stock.manufacturer,
            stock.lensModel,
            stock.lensPower + " D",
            stock.serialNumber,
            stock.batchNumber,
            stock.expiryDate,
            stock.quantity
        ];

        details.forEach(detail => {
            const cell = document.createElement("td");
            cell.textContent = detail;
            row.appendChild(cell);
        });

        // Action buttons
        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.type = "button";
        editButton.style.backgroundColor = "#2563eb";
        editButton.style.color = "white";
        editButton.onclick = () => editStock(index);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.style.backgroundColor = "#dc2626";
        deleteButton.style.color = "white";
        deleteButton.onclick = () => deleteStock(index);

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        stockTableBody.appendChild(row);
    });
}

// Edit stock record
function editStock(index) {
    const stock = stockRecords[index];

    document.getElementById("manufacturer").value = stock.manufacturer;
    document.getElementById("lensModel").value = stock.lensModel;
    document.getElementById("lensPower").value = stock.lensPower;
    document.getElementById("serialNumber").value = stock.serialNumber;
    document.getElementById("batchNumber").value = stock.batchNumber;
    document.getElementById("expiryDate").value = stock.expiryDate;
    document.getElementById("quantity").value = stock.quantity;

    editingIndex = index;

    const submitButton = stockForm.querySelector("button[type='submit']");
    submitButton.textContent = "Save Update";

    // Show stock page
    showPage("stock");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Delete stock record
function deleteStock(index) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this stock record?"
    );

    if (!confirmDelete) return;

    stockRecords.splice(index, 1);
    saveStock();
    displayStock();

    alert("Stock record deleted successfully!");
}

// Add or update stock
stockForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const stockData = {
        manufacturer: document.getElementById("manufacturer").value,
        lensModel: document.getElementById("lensModel").value,
        lensPower: document.getElementById("lensPower").value,
        serialNumber: document.getElementById("serialNumber").value,
        batchNumber: document.getElementById("batchNumber").value,
        expiryDate: document.getElementById("expiryDate").value,
        quantity: document.getElementById("quantity").value
    };

    if (editingIndex !== null) {
        stockRecords[editingIndex] = stockData;
        alert("Stock updated successfully!");
        editingIndex = null;

        stockForm.querySelector("button[type='submit']").textContent = "Add Stock";
    } else {
        stockRecords.push(stockData);
        alert("Stock added successfully!");
    }

    saveStock();
    displayStock();
    stockForm.reset();
});

// Cancel editing
function cancelEdit() {
    editingIndex = null;
    stockForm.reset();
    stockForm.querySelector("button[type='submit']").textContent = "Add Stock";
}

// Initial display
displayStock();
// -------- FIREBASE LOGIN SYSTEM --------

const loginForm = document.getElementById("loginForm");
const loginScreen = document.getElementById("loginScreen");
const loginMessage = document.getElementById("loginMessage");

if (loginForm) {
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        try {
            await signInWithEmailAndPassword(auth, email, password);

            loginMessage.textContent = "Login successful!";
            loginMessage.style.color = "green";

            loginScreen.classList.add("hidden");

            alert("Welcome to IOL Track Clinic!");

        } catch (error) {
            loginMessage.textContent = "Invalid email or password.";
            loginMessage.style.color = "red";

            console.error("Login error:", error);
        }
    });
}
// -------- CHECK FIREBASE LOGIN STATUS --------

onAuthStateChanged(auth, (user) => {

    if (user) {
        // User is logged in
        document.body.classList.add("authenticated");
        loginScreen.classList.add("hidden");

        console.log("User is logged in:", user.email);

    } else {
        // User is logged out
        document.body.classList.remove("authenticated");
        loginScreen.classList.remove("hidden");

        console.log("Please log in to access IOL Track.");
    }

});
