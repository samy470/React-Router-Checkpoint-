import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Copy your movies array from App.js here
  const movies = [
    {
      id: 1,
      title: "Inception",
      description: "A thief who steals corporate secrets through dream-sharing technology. Dom Cobb is a skilled thief, the absolute best in the dangerous art of extraction, stealing valuable secrets from deep within the subconscious during the dream state.",
      posterURL: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg",
      rating: 8.8,
      trailerLink: "https://www.youtube.com/embed/YoHD9XEInc0"
    },
    {
      id: 2,
      title: "The Dark Knight",
      description: "Batman faces the Joker, a criminal mastermind who seeks to undermine society. When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
      posterURL: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg",
      rating: 9.0,
      trailerLink: "https://www.youtube.com/embed/EXeTwQWrcwY"
    },
    {
      id: 3,
      title: "Interstellar",
      description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival. Earth's future has been riddled by disasters, famines, and droughts. A group of astronauts embark on a dangerous mission through a wormhole near Saturn in search of a new habitable planet.",
      posterURL: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg",
      rating: 8.6,
      trailerLink: "https://www.youtube.com/embed/zSWdZVtXT7E"
    }
  ];

  const movie = movies.find(m => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="movie-detail-not-found">
        <h2>Movie not found</h2>
        <button onClick={() => navigate('/')} className="back-btn">
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="movie-detail">
      <button onClick={() => navigate('/')} className="back-btn">
        ← Back to Home
      </button>
      
      <div className="movie-detail-content">
        <div className="movie-detail-poster">
          <img src={movie.posterURL} alt={movie.title} />
          <div className="movie-detail-rating">
            <span className="rating-label">Rating:</span>
            <span className="rating-value">{movie.rating}/10</span>
          </div>
        </div>
        
        <div className="movie-detail-info">
          <h1 className="movie-detail-title">{movie.title}</h1>
          
          <div className="movie-detail-description">
            <h3>Description</h3>
            <p>{movie.description}</p>
          </div>
          
          <div className="movie-detail-trailer">
            <h3>Trailer</h3>
            <div className="trailer-container">
              <iframe
                width="100%"
                height="400"
                src={movie.trailerLink}
                title={`${movie.title} trailer`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;