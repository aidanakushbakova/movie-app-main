const FilterToggle = ({ showWatched, setShowWatched }) => {
  const handleClick = () => {
    setShowWatched(prev => !prev);
  };

  return (
    <button onClick={handleClick}>
      {showWatched ? "Скрыть просмотренные" : "Показать просмотренные"}
    </button>
  );
};

export default FilterToggle;
