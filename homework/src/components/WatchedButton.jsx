const WatchedButton = ({ watched, onToggle }) => {
  return (
    <button onClick={onToggle}>
      {watched ? "Уже смотрел" : "Отметить просмотр"}
    </button>
  );
};

export default WatchedButton;
