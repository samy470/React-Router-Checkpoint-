import MovieCard from './MovieCard';

const MovieList = ({ movies, onMovieClick }) => {
  if (movies.length === 0) {
    return (
      <div className="no-movies">
        <p>No movies found matching your criteria. Try adjusting your filters!</p>
      </div>
    );
  }

  return (
    <div className="movie-list">
      {movies.map(movie => (
        <div key={movie.id} onClick={() => onMovieClick(movie.id)} style={{ cursor: 'pointer' }}>
          <MovieCard movie={movie} />
        </div>
      ))}
    </div>
  );
};

export default MovieList;