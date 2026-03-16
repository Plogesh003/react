const ExpenseItem = ({ expense, deleteExpense, id }) => {
  return (
    <div className="expense-item">
      <span>{expense.title} - ₹{expense.amount} - {expense.category}</span>
      <button onClick={() => deleteExpense(id)}>Delete</button>
    </div>
  );
};

export default ExpenseItem;
