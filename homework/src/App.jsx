import { useState } from "react";
import MovieList from "./component/MovieList.jsx";
import FilterToggle from "./components/FilterToggle.jsx";

const App = () => {
  const [movieData, setMovieData] = useState([
    { id: 1, title: "Inception", watched: false, reaction: null },
    { id: 2, title: "Interstellar", watched: false, reaction: null }
  ]);

  const [showOnlyWatched, setShowOnlyWatched] = useState(false);

  const changeWatchedStatus = (id) => {
    setMovieData(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, watched: !item.watched, reaction: null }
          : item
      )
    );
  };

  const updateReaction = (id, reaction) => {
    setMovieData(prev =>
      prev.map(item =>
        item.id === id ? { ...item, reaction } : item
      )
    );
  };

  const visibleMovies = movieData.filter(item =>
    showOnlyWatched ? item.watched : !item.watched
  );

  return (
    <div>
      <FilterToggle
        showWatched={showOnlyWatched}
        setShowWatched={setShowOnlyWatched}
      />

      <MovieList
        movies={visibleMovies}
        onToggleWatched={changeWatchedStatus}
        onReact={updateReaction}
      />
    </div>
  );
};

export default App;
