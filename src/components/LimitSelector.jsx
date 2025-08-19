const LimitSelector = ({ limit, handleFilter }) => {
  return (
    <div className="controls">
      <label htmlFor="limit">Show</label>
      <select name="limit" id="limit" value={limit} onChange={handleFilter}>
        <option value="5">5</option>
        <option value="10">
          10
        </option>
        <option value="15">15</option>
        <option value="20">20</option>
        <option value="25">25</option>
        <option value="30">30</option>
      </select>
    </div>
  );
};

export default LimitSelector;
