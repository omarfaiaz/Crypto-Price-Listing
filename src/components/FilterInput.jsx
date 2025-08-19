const FilterInput = ({ filter, handleChange }) => {
  return (
    <div className="filter">
      <input
        type="text"
        value={filter}
        placeholder="Search coins by name"
        onChange={handleChange}
      />
    </div>
  );
};

export default FilterInput;
