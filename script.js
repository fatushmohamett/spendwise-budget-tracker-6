
// Store all expenses in an array
let expenses = [];
let budget = 0;

// Get HTML elements
const budgetForm = document.getElementById("budgetForm");
const expenseForm = document.getElementById("expenseForm");

const totalBudget = document.getElementById("totalBudget");
const totalExpenses = document.getElementById("totalExpenses");
const balanceElement = document.getElementById("balance");
const expenseList = document.getElementById("expenseList");
const statusElement = document.getElementById("status");

// Format money
function formatMoney(amount) {
    return "KSh " + amount.toLocaleString("en-KE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Set budget using a form event
budgetForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const newBudget = Number(
        document.getElementById("budget").value
    );

    if (newBudget <= 0 || !Number.isFinite(newBudget)) {
        alert("Please enter a valid budget!");
        return;
    }

    budget = newBudget;

    updateDashboard();
    budgetForm.reset();
});

// Add new expense
expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("expenseName").value;
    const amount = Number(
        document.getElementById("expenseAmount").value
    );
    const category = document.getElementById("expenseCategory").value;

    if (name.trim() === "" || amount <= 0 ||
        !Number.isFinite(amount) || category === "") {
        alert("Please enter valid expense details!");
        return;
    }

    if (budget <= 0) {
        alert("Please set your budget first!");
        return;
    }

    // Store expense as an object in the array
    expenses.push({
        name: name,
        amount: amount,
        category: category
    });

    expenseForm.reset();
    updateDashboard();
});

// Calculate total expenses using a loop
function calculateTotal() {
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i].amount;
    }

    return total;
}

// Update dashboard using DOM manipulation
function updateDashboard() {
    const total = calculateTotal();
    const remaining = budget - total;

    totalBudget.textContent = formatMoney(budget);
    totalExpenses.textContent = formatMoney(total);
    balanceElement.textContent = formatMoney(remaining);

    // Display budget feedback using conditionals
    if (budget === 0) {
        statusElement.textContent = "Please set your budget.";
    } else if (remaining < 0) {
        statusElement.textContent =
            "Warning! You have exceeded your budget.";
    } else if (remaining === 0) {
        statusElement.textContent =
            "Your budget has been fully spent.";
    } else if (remaining <= budget * 0.2) {
        statusElement.textContent =
            "Warning! Your remaining budget is low.";
    } else {
        statusElement.textContent =
            "Great! You are within your budget.";
    }

    displayExpenses();
}

// Display all expenses using a loop
function displayExpenses() {
    expenseList.innerHTML = "";

    if (expenses.length === 0) {
        expenseList.innerHTML =
            "<li>No expenses added yet.</li>";
        return;
    }

    expenses.forEach(function(expense, index) {
        const li = document.createElement("li");

        li.textContent =
            expense.name + " - " +
            formatMoney(expense.amount) + " (" +
            expense.category + ") ";

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            expenses.splice(index, 1);
            updateDashboard();
        });

        li.appendChild(deleteButton);
        expenseList.appendChild(li);
    });
}

// Show the initial dashboard
updateDashboard();
