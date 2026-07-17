import React from "react";

const Search = ({ searchTerm, setSearchTerm }) => {
    return (
        <div className="search">
            <div><img src="search.svg" alt="search" className="bg-gray-100 rounded-lg" />
            <input type="text" placeholder="Search mo lang baka andito" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} /></div>
        </div>
    )
}

export default Search