// Dark Mode
function toggleDark() {
    document.body.classList.toggle("dark");
}

// Search Books
let search = document.getElementById("search");
if (search) {
    search.addEventListener("keyup", function () {
        let value = this.value.toLowerCase();
        let rows = document.querySelectorAll("#bookTable tr");

        rows.forEach((row, i) => {
            if (i === 0) return;
            row.style.display = row.innerText.toLowerCase().includes(value) ? "" : "none";
        });
    });
}

// Toggle Book Status
function toggleStatus(id) {
    let el = document.getElementById(id);
    el.innerText = el.innerText === "Available" ? "Issued" : "Available";
}

// Add Member
function addMember() {
    let name = document.getElementById("name").value;
    let table = document.getElementById("memberTable");

    let row = table.insertRow();
    row.innerHTML = `<td>M00X</td><td>${name}</td>`;
}

// Fine Calculation
function showFine() {
    let fine = Math.floor(Math.random() * 50);
    document.getElementById("fine").innerText = "Fine: ₹" + fine;
}

// Contact Form
function submitForm() {
    alert("Message Sent!");
    return false;
}