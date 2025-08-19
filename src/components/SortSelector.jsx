const SortSelector = ({ sortby, handleSort }) => {
  return (
    <div className="controls">
      <label htmlFor="sort">Show</label>
      <select name="sort" id="sort" value={sortby} onChange={handleSort}>
        <option value="market_cap_desc">
          Market Cap (Hight to Low)
        </option>
        <option value="price_asc">Price (Low to High)</option>
        <option value="price_desc">Price (Hight to Low)</option>
        <option value="change_desc">24H Change (Hight to Low)</option>
        <option value="change_asc">24H Change (Low to High)</option>
      </select>
    </div>
  );
};

export default SortSelector;
