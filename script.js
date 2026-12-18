
const form = document.getElementById("expense-form");
const expenseName = document.getElementById("expense-name");
const expenseAmount = document.getElementById("expense-amount");
const expenseList = document.getElementById("expense-list");
const total = document.getElementById("total");

let expenses = [];

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);

    if (!name || !Number.isFinite(amount) || amount <= 0) return;

    const expense = {
        id: Date.now(),
        name: name,
        amount: amount
    };

    expenses.push(expense);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    displayExpenses();

    form.reset();
});

function displayExpenses() {
    expenseList.innerHTML = "";

    let sum = 0;

    expenses.forEach(function(expense) {
        sum += expense.amount;

        const li = document.createElement("li");

        li.className = "list-group-item d-flex justify-content-between align-items-center";

        const span = document.createElement("span");
        span.textContent = `${expense.name} - ₹${expense.amount}`;

        const button = document.createElement("button");
        button.className = "btn btn-danger btn-sm";
        button.textContent = "Delete";

        button.addEventListener("click", function() {
            expenses = expenses.filter(item => item.id !== expense.id);

            localStorage.setItem("expenses", JSON.stringify(expenses));

            displayExpenses();
        });

        li.append(span, button);
        expenseList.appendChild(li);
    });

    total.textContent = sum.toFixed(2);
}
