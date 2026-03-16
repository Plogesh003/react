const Filter = ({ setFilter }) => {
  return (
    <select onChange={(e) => setFilter(e.target.value)} className="filter">
      <option value="All">All</option>
      <option value="Food">Food</option>
      <option value="Travel">Travel</option>
      <option value="Shopping">Shopping</option>
    </select>
  );
};

export default Filter;
