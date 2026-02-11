import React, { useState } from 'react';
import MovieList from './MovieList';
import Filter from './Filter';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import MovieDetail from './MovieDetail';

function HomePage() {
  const navigate = useNavigate();
  const initialMovies = [
    {
      id: 1,
      title: "Inception",
      description: "A thief who steals corporate secrets through dream-sharing technology.",
      posterURL: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg",
      rating: 8.8,
      trailerLink: "https://www.youtube.com/embed/YoHD9XEInc0",
    },
    {
      id: 2,
      title: "The Dark Knight",
      description: "Batman faces the Joker, a criminal mastermind who seeks to undermine society.",
      posterURL: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg",
      rating: 9.0,
            trailerLink: "https://www.youtube.com/embed/EXeTwQWrcwY"

    },
    {
      id: 3,
      title: "Interstellar",
      description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      posterURL: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg",
      rating: 8.6,
            trailerLink: "https://www.youtube.com/embed/zSWdZVtXT7E"

    }
  ];

  const [movies, setMovies] = useState(initialMovies);
  const [filterTitle, setFilterTitle] = useState('');
  const [filterRating, setFilterRating] = useState(0);

  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: 0,
    trailerLink: ''  
  });

  const filteredMovies = movies.filter(movie => {
    const matchesTitle = movie.title.toLowerCase().includes(filterTitle.toLowerCase());
    const matchesRating = filterRating === 0 || movie.rating >= filterRating;
    return matchesTitle && matchesRating;
  });

  const handleAddMovie = (e) => {
    e.preventDefault();
    if (newMovie.title && newMovie.description && newMovie.posterURL) {
      const movieToAdd = {
        ...newMovie,
        id: movies.length + 1,
        rating: parseFloat(newMovie.rating)
      };
      setMovies([...movies, movieToAdd]);
      setNewMovie({
        title: '',
        description: '',
        posterURL: '',
        rating: 0,
        trailerLink: ''  
      });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewMovie({
      ...newMovie,
      [name]: value
    });
  };

  const handleMovieClick = (movieId) => {
  navigate(`/movie/${movieId}`);
};

  return (
    <div className="app">
      <header className="app-header">
        <h1>My Movie Collection</h1>
      </header>
      
      <div className="container">
        <div className="add-movie-form">
          <h2>Add New Movie</h2>
          <form onSubmit={handleAddMovie}>
            <div className="form-group">
              <input
                type="text"
                name="title"
                placeholder="Movie Title"
                value={newMovie.title}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="description"
                placeholder="Description"
                value={newMovie.description}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="url"
                name="posterURL"
                placeholder="Poster URL"
                value={newMovie.posterURL}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Rating (0-10):</label>
              <input
                type="number"
                name="rating"
                min="0"
                max="10"
                step="0.1"
                value={newMovie.rating}
                onChange={handleInputChange}
              />
            </div>
            <button type="submit" className="add-btn">Add Movie</button>
          </form>
        </div>

        <Filter
          filterTitle={filterTitle}
          setFilterTitle={setFilterTitle}
          filterRating={filterRating}
          setFilterRating={setFilterRating}
        />

        <div className="movie-count">
          Showing {filteredMovies.length} of {movies.length} movies
        </div>

        <MovieList movies={filteredMovies} onMovieClick={handleMovieClick} />
      </div>
    </div>
  );
}

export default HomePage;