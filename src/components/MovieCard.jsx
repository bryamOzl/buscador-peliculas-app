import React from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

function MovieCard({ movie, onAddFavorite, onClick }) {
    return (
        <div className="movie-card" onClick={() => onClick(movie.imdbID)}>
            <img
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://placehold.co/300x500'}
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