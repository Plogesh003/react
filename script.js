// =============================
// REQUIREMENT 1 — ADD EXPENSE
// =============================
function addExpense(expenses, newExpense) {
  expenses.push(newExpense);
  return expenses;
}

// =============================
// REQUIREMENT 2 — TOTAL EXPENSES
// =============================
function calculateTotal(expenses) {
  return expenses.reduce((total, expense) => total + expense.amount, 0);
}

// =============================
// REQUIREMENT 3 — CATEGORY SUMMARY
// =============================
function categorySummary(expenses) {
  let summary = {};
  expenses.forEach(expense => {
    summary[expense.category] = (summary[expense.category] || 0) + expense.amount;
  });
  return summary;
}

// =============================
// REQUIREMENT 4 — FILTER BY MONTH
// =============================
function getExpensesByMonth(expenses, month) {
  return expenses.filter(expense => expense.date.startsWith(month));
}

// =============================
// REQUIREMENT 5 — HIGHEST EXPENSE
// =============================
function getHighestExpense(expenses) {
  if (expenses.length === 0) return null; // Edge case: empty array
  let highest = expenses[0];
  expenses.forEach(expense => {
    if (expense.amount > highest.amount) highest = expense;
  });
  return { title: highest.title, amount: highest.amount };
}

// =============================
// TESTING THE FUNCTIONS
// =============================

// Add new expense
addExpense(expenses, { title: "Coffee", amount: 120, category: "Food", date: "2026-03-12" });
console.log("Updated Expenses:", expenses);

// Total expense
let totalSpent = calculateTotal(expenses);
console.log("Total Spent: ₹" + totalSpent);

// Category summary
console.log("Category Summary:", categorySummary(expenses));

// Expenses in March
let marchExpenses = getExpensesByMonth(expenses, "2026-03");
console.log("March Expenses:", marchExpenses);

// Highest expense
console.log("Highest Expense:", getHighestExpense(expenses));
