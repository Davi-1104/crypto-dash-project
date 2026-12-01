const FilterInput = ({filter, onFilterInput}) => {
  return (
    <div className="filter">
      <input
        placeholder="Filter coin by name or symbol"
        type="text"
        value={filter}
        onChange={(e) => onFilterInput(e.target.value)}
      />
    </div>
  );
};

export default FilterInput;
