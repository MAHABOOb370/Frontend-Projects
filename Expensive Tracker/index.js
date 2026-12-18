
// Get HTML Elements

const expenseForm = document.getElementById("expenseForm");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");

const expenseList = document.getElementById("expenseList");
const totalExpense = document.getElementById("totalExpense");

// Store expenses

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Display Expenses

function displayExpenses() {

    expenseList.innerHTML = "";

    if (expenses.length === 0) {

        expenseList.innerHTML = `
            <li class="empty-message">
                No expenses added yet.
            </li>
        `;

    }

    expenses.forEach(function(expense, index) {

        const li = document.createElement("li");

        li.className = "expense-item";

        li.innerHTML = `
            <div>
                <strong>${expense.title}</strong>
                <p>${expense.category}</p>
            </div>

            <div class="expense-right">
                <strong>₹${expense.amount.toFixed(2)}</strong>

                <button class="delete-btn" data-index="${index}">
                    Delete
                </button>
            </div>
        `;

        expenseList.appendChild(li);

    });

    calculateTotal();

    localStorage.setItem("expenses", JSON.stringify(expenses));

}

// Add Expense

expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);
    const category = categoryInput.value;

    if (title === "" || !Number.isFinite(amount) || amount <= 0 || category === "") {
        alert("Please enter valid expense details.");
        return;
    }

    const expense = {
        title: title,
        amount: amount,
        category: category
    };

    expenses.push(expense);

    displayExpenses();

    expenseForm.reset();

});

// Calculate Total

function calculateTotal() {

    let total = 0;

    expenses.forEach(function(expense) {

        total = total + expense.amount;

    });

    totalExpense.textContent = "₹" + total.toFixed(2);

}

// Delete Expense

expenseList.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {

        const index = Number(event.target.dataset.index);

        expenses.splice(index, 1);

        displayExpenses();

    }

});

// Load saved expenses when page opens

displayExpenses();
