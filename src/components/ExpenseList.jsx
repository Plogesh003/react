import ExpenseItem from './ExpenseItem';

const ExpenseList = ({ expenses, deleteExpense }) => {
  return (
    <div className="expense-list">
      {expenses.length === 0 ? (
        <p>No expenses yet. Add one!</p>
      ) : (
        expenses.map((expense, index) => (
          <ExpenseItem
            key={index}
            id={index}
            expense={expense}
            deleteExpense={deleteExpense}
          />
        ))
      )}
    </div>
  );
};

export default ExpenseList;
