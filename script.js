// ---------------- PAGE NAVIGATION ----------------

function showPage(pageId) {
    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.add("hidden");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.remove("hidden");
    }
}


// ---------------- PERMANENT STOCK STORAGE ----------------

// Load previously saved stock from Local Storage
let stockRecords = [];

try {
    stockRecords = JSON.parse(localStorage.getItem("iolStockRecords")) || [];
} catch (error) {
    stockRecords = [];
}


// Get the form and table
const stockForm = document.getElementById("stockForm");
const stockTableBody = document.getElementById("stockTableBody");


// ---------------- DISPLAY STOCK ----------------

function displayStock() {

    // Clear the old table rows
    stockTableBody.innerHTML = "";

    // Display each saved record
    stockRecords.forEach(function(stock) {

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

        details.forEach(function(detail) {

            const cell = document.createElement("td");

            cell.textContent = detail;

            row.appendChild(cell);

        });

        stockTableBody.appendChild(row);

    });
}


// ---------------- ADD NEW STOCK ----------------

stockForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const newStock = {

        manufacturer: document.getElementById("manufacturer").value,
        lensModel: document.getElementById("lensModel").value,
        lensPower: document.getElementById("lensPower").value,
        serialNumber: document.getElementById("serialNumber").value,
        batchNumber: document.getElementById("batchNumber").value,
        expiryDate: document.getElementById("expiryDate").value,
        quantity: document.getElementById("quantity").value

    };

    // Add the new record to the array
    stockRecords.push(newStock);

    // Save all stock records permanently in this browser
    localStorage.setItem("iolStockRecords", JSON.stringify(stockRecords));

    // Display saved stock
    displayStock();

    // Clear the form
    stockForm.reset();

    alert("Stock saved successfully!");

});


// ---------------- LOAD SAVED STOCK ----------------

// Display records when website opens
displayStock();
