import React from 'react'

const Search = ({ searchTerm, setSearchTerm }) => {
    return (
        <div className='text-white text-3xl search'>
            <div>
                <img src="./search.svg" alt="search" />
                <input type="text" placeholder="search through thousands of movies" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />

            </div>
        </div>
    )
}

export default Search;