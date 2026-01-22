# Cash-Flow Tracker – Level 1

## Project Description
This project is a Cash-Flow (Salary & Expense) Tracker built using HTML, CSS, and JavaScript.
The application allows users to enter their total salary, add expenses, and see the remaining
balance update instantly without reloading the page.

This project focuses on JavaScript logic, DOM manipulation, and basic validation.

---

## Technologies Used
- HTML: Structure of the webpage
- CSS: Styling and layout
- JavaScript: Logic, calculations, and DOM manipulation

---

## Features Implemented (Level 1)

### 1. Salary Input
- User enters their total salary.
- Salary is converted from string to number using `Number()` to avoid calculation errors.
- Entered salary is displayed on the screen.

### 2. Expense Input
- User enters an expense name and expense amount.
- Expense is added dynamically to a list below the form.

### 3. Automatic Calculation
- Total expenses are calculated automatically.
- Remaining balance is calculated using:
  
  Remaining Balance = Total Salary − Total Expenses

- The balance updates in real-time whenever a new expense is added.

### 4. Validation
- Salary must be greater than zero.
- Expense name cannot be empty.
- Expense amount must be a positive number.
- Invalid inputs are prevented using JavaScript validation.

---

## JavaScript Logic Explanation
- DOM elements are accessed using `getElementById`.
- Event listeners are used for button clicks.
- Expense data is handled using variables and updated dynamically.
- Calculations are performed using numeric values to ensure correct math operations.

--