import React from 'react';
import { FaSearch } from 'react-icons/fa';

function SearchBar({ searchTerm, setSearchTerm, searchMovies }) {
    return (
        <div className="search-bar">
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar películas..."
                // onKeyPress={(e) => e.key === 'Enter' && searchMovies(searchTerm)}
            />
            <button onClick={() => searchMovies(searchTerm)}>
                <FaSearch />
            </button>
        </div>
    );
}

export default SearchBar;