import MovieItem from "./MovieItem.jsx";

const MovieList = ({ movies, onToggleWatched, onReact }) => {
  return (
    <div>
      {movies.map(movie => (
        <MovieItem
          key={movie.id}
          movie={movie}
          onToggleWatched={onToggleWatched}
          onReact={onReact}
        />
      ))}
    </div>
  );
};

export default MovieList;
