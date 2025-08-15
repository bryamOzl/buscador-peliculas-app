import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import MovieCard from './components/MovieCard';
import './styles/App.css';

function App() {
    const [movies, setMovies] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [favorites, setFavorites] = useState([]);

    // Buscar películas
    const searchMovies = async (title) => {
        const response = await axios.get(
            `https://www.omdbapi.com/?s=${title}&apikey=${import.meta.env.VITE_OMDB_API_KEY}`
        );
        if (response.data.Search) {
            setMovies(response.data.Search);
        }
    };

    // Guardar en favoritos
    const addToFavorites = (movie) => {
        if (!favorites.some((fav) => fav.imdbID === movie.imdbID)) {
            setFavorites([...favorites, movie]);
        }
    };

    const uniqueMovies = movies.filter(
        (movie, index, self) => index === self.findIndex((m) => m.imdbID === movie.imdbID)
    );
    {
        uniqueMovies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
        ))
    }

    return (
        <div className="app">
            <h1>Buscador de Películas</h1>
            <SearchBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                searchMovies={searchMovies}
            />

            <div className="movies-container">
                {uniqueMovies.map((movie) => (
                    <MovieCard
                        key={`movie-${movie.imdbID}`}  // Prefijo único
                        movie={movie}
                        onAddFavorite={addToFavorites}
                    />
                ))}
            </div>

            <div className="favorites-section">
                <h2>Favoritos ({favorites.length})</h2>
                {favorites.map((movie) => (
                    <MovieCard
                        key={`fav-${movie.imdbID}`}  // Prefijo único
                        movie={movie}
                    />
                ))}
            </div>
        </div>
    );
}

export default App;