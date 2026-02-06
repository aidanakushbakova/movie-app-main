const LikeDislike = ({ reaction, onLike, onDislike }) => {
  return (
    <div>
      <button onClick={onLike}>
        👍 {reaction === "like" ? "выбрано" : ""}
      </button>

      <button onClick={onDislike}>
        👎 {reaction === "dislike" ? "выбрано" : ""}
      </button>
    </div>
  );
};

export default LikeDislike;
