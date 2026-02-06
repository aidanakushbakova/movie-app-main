import WatchedButton from "./WatchedButton.jsx";
import LikeDislike from "./LikeDislike.jsx";

const MovieItem = ({ movie, onToggleWatched, onReact }) => {
  return (
    <div>
      <h3>{movie.title}</h3>

      <WatchedButton
        watched={movie.watched}
        onToggle={() => onToggleWatched(movie.id)}
      />

      {movie.watched && (
        <LikeDislike
          reaction={movie.reaction}
          onLike={() => onReact(movie.id, "like")}
          onDislike={() => onReact(movie.id, "dislike")}
        />
      )}
    </div>
  );
};

export default MovieItem;
