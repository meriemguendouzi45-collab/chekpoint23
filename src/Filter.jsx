function Filter({ titleFilter, setTitleFilter, rateFilter, setRateFilter }) {
  return (
    <div className="filter">
      <input
        type="text"
        placeholder="Search by title"
        value={titleFilter}
        onChange={(e) => setTitleFilter(e.target.value)}
      />
      <input
        type="number"
        placeholder="Min rating"
        min="0"
        max="5"
        value={rateFilter}
        onChange={(e) => setRateFilter(Number(e.target.value))}
      />
    </div>
  );
}

export default Filter;
