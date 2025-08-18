// src/components/MovieDetails.jsx
import React from 'react';
import { FaTimes, FaStar, FaFilm, FaCalendarAlt, FaTheaterMasks } from 'react-icons/fa';

function MovieDetails({ movie, onClose }) {
    return (
        <div className="modal-overlay">
            <div className="modal">
                <button onClick={onClose} className="close-btn">
                    <FaTimes />
                </button>
                <div className="modal-content">
                    <img
                        src={movie.Poster !== 'N/A' ? movie.Poster : 'https://placehold.co/300x500'}
                        alt={movie.Title}
                    />
                    <div className="details">
                        <h2>{movie.Title} ({movie.Year})</h2>
                        <p><FaStar /> Rating: {movie.imdbRating}</p>
                        <p><FaFilm /> Tipo: {movie.Type}</p>
                        <p><FaCalendarAlt /> Año: {movie.Year}</p>
                        <p><FaTheaterMasks /> Género: {movie.Genre}</p>
                        <p>Director: {movie.Director}</p>
                        <p>Actores: {movie.Actors}</p>
                        <p>Sinopsis: {movie.Plot}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MovieDetails;