import React from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

function MovieCard({ movie, onAddFavorite }) {
    return (
        <div className="movie-card">
            <img
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
                alt={movie.Title}
            />
            <div className="movie-info">
                <h3>{movie.Title}</h3>
                <p>{movie.Year}</p>
                {onAddFavorite && (
                    <button onClick={() => onAddFavorite(movie)} className="favorite-btn">
                        <FaRegHeart /> Favorito
                    </button>
                )}
            </div>
        </div>
    );
}

export default MovieCard;