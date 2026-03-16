import { useState } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Filter from './components/Filter';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState('All');

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((_, index) => index !== id));
  };

  const filteredExpenses = filter === 'All'
    ? expenses
    : expenses.filter(expense => expense.category === filter);

  const totalSpent = expenses.reduce((total, expense) => total + expense.amount, 0);

  return (
    <div className="app">
      <h1>Freelancer Expense Dashboard</h1>
      <ExpenseForm addExpense={addExpense} />
      <Filter setFilter={setFilter} />
      <ExpenseList
        expenses={filteredExpenses}
        deleteExpense={deleteExpense}
      />
      <div className="total-spent">Total Spent: ₹{totalSpent}</div>
    </div>
  );
}

export default App;
