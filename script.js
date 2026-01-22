let salary = 0;
let totalExpenses = 0;

// Elements
const salaryInput = document.getElementById("salaryInput");
const setSalaryBtn = document.getElementById("setSalaryBtn");

const totalSalaryEl = document.getElementById("totalSalary");
const totalExpensesEl = document.getElementById("totalExpenses");
const remainingBalanceEl = document.getElementById("remainingBalance");

const expenseNameInput = document.getElementById("expenseName");
const expenseAmountInput = document.getElementById("expenseAmount");
const addExpenseBtn = document.getElementById("addExpenseBtn");
const expenseList = document.getElementById("expenseList");

// Set Salary
setSalaryBtn.addEventListener("click", () => {
  const value = Number(salaryInput.value);

  if (value <= 0) {
    alert("Please enter a valid salary");
    return;
  }

  salary = value;
  totalSalaryEl.textContent = salary;
  updateBalance();
});

// Add Expense
addExpenseBtn.addEventListener("click", () => {
  const name = expenseNameInput.value.trim();
  const amount = Number(expenseAmountInput.value);

  if (name === "" || amount <= 0) {
    alert("Expense name and amount must be valid");
    return;
  }

  // Add to list
  const li = document.createElement("li");
  li.textContent = `${name} - ₹${amount}`;
  expenseList.appendChild(li);

  totalExpenses += amount;
  totalExpensesEl.textContent = totalExpenses;

  updateBalance();

  // Clear inputs
  expenseNameInput.value = "";
  expenseAmountInput.value = "";
});

// Update Balance
function updateBalance() {
  const remaining = salary - totalExpenses;
  remainingBalanceEl.textContent = remaining;
}