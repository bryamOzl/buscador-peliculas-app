import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import MovieCard from './components/MovieCard';
import MovieDetails from './components/MovieDetails';
import './styles/App.css';

function App() {
    const [movies, setMovies] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [favorites, setFavorites] = useState([]);

    const [selectedMovie, setSelectedMovie] = useState(null);
    const [movieDetails, setMovieDetails] = useState(null);

    const [year, setYear] = useState('');
    const [type, setType] = useState('');

    const [currentPage, setCurrentPage] = useState(1);
    const [totalResults, setTotalResults] = useState(0);


    // Cargar favoritos al inicio
    useEffect(() => {
        const savedFavorites = localStorage.getItem('movieFavorites');
        if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
    }, []);

    // Guardar favoritos cuando cambien
    useEffect(() => {
        localStorage.setItem('movieFavorites', JSON.stringify(favorites));
    }, [favorites]);

    // Buscar películas
    const searchMovies = async (title, year = '', type = '', page = 1) => {
        const response = await axios.get(
            `https://www.omdbapi.com/?s=${title}&y=${year}&type=${type}&page=${page}&apikey=${import.meta.env.VITE_OMDB_API_KEY}`
        );
        if (response.data.Search) {
            setMovies(page === 1 ? response.data.Search : [...movies, ...response.data.Search]);
            setTotalResults(parseInt(response.data.totalResults));
        }
    };

    // Función para cargar más películas:
    const loadMoreMovies = () => {
        const nextPage = currentPage + 1;
        searchMovies(searchTerm, year, type, nextPage);
        setCurrentPage(nextPage);
    };

    // Guardar en favoritos
    const addToFavorites = (movie) => {
        if (!favorites.some((fav) => fav.imdbID === movie.imdbID)) {
            const updatedFavorites = [...favorites, movie];
            setFavorites(updatedFavorites);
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

    // Función para obtener detalles completos
    const fetchMovieDetails = async (id) => {
        const response = await axios.get(
            `https://www.omdbapi.com/?i=${id}&apikey=${import.meta.env.VITE_OMDB_API_KEY}`
        );
        setMovieDetails(response.data);
        setSelectedMovie(id);
    };

    return (
        <div className="app">
            <h1>Buscador de Películas</h1>
            <SearchBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                searchMovies={searchMovies}
                year={year}
                setYear={setYear}
                type={type}
                setType={setType}
            />

            <div className="movies-container">
                {uniqueMovies.map((movie) => (
                    <MovieCard
                        key={`movie-${movie.imdbID}`}  // Prefijo único
                        movie={movie}
                        onAddFavorite={addToFavorites}
                        onClick={fetchMovieDetails}
                    />
                ))}
            </div>

            {movies.length > 0 && movies.length < totalResults && (
                <button onClick={loadMoreMovies} className="load-more">Cargar más</button>
            )}

            <div className="favorites-section">
                <h2>Favoritos ({favorites.length})</h2>
                {favorites.map((movie) => (
                    <MovieCard
                        key={`fav-${movie.imdbID}`}  // Prefijo único
                        movie={movie}
                        onClick={fetchMovieDetails}
                    />
                ))}
            </div>
            {selectedMovie && movieDetails && (
                <MovieDetails
                    movie={movieDetails}
                    onClose={() => setSelectedMovie(null)}
                />
            )}
        </div>
    );
}

export default App;