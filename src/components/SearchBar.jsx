import React from 'react';
import { FaSearch } from 'react-icons/fa';

function SearchBar({ searchTerm, setSearchTerm, searchMovies, year, setYear, type, setType }) {
    return (
        <div className="search-bar">
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar películas..."
                onKeyPress={(e) => e.key === 'Enter' && searchMovies(searchTerm, year, type)}
            />
            <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="">Todos</option>
                <option value="movie">Película</option>
                <option value="series">Serie</option>
                <option value="episode">Episodio</option>
            </select>
            <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="Año (ej: 2020)"
            />
            <button onClick={() => searchMovies(searchTerm, year, type)}>
                <FaSearch />
            </button>
        </div>
    );
}

export default SearchBar;