import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { filterValue, searchValue } from "../utils/MovieSlice";
import { Link } from "react-router-dom";
import { setType } from "../utils/MovieSlice";


const Navbar = () => {
  const dispatch = useDispatch();
  // Access favorites array from Redux store
  const favorites = useSelector((state) => state.movies.favorites);

  // Count of favorites
  const favoritesCount = favorites.length;

  const search = useSelector((state) => state.movies.searchValue);
  console.log("search", search);

  const searchbyMovies = (e) => {
    dispatch(searchValue(e.target.value));
  };

  const flitered = () => {
    dispatch(filterValue(search));
  };

  return (
    <div>
      <nav className="bg-gray-800 text-white px-6 py-4 flex flex-col sm:flex-row sm:justify-between sm:items-center">
        <h1 className="text-2xl font-bold mb-2 sm:mb-0 cursor-pointer">
          MovieApp
        </h1>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <input
            type="text"
            id="search"
            placeholder="Search movies..."
            onChange={searchbyMovies}
            className="bg-gray-800 text-white px-4 py-2 rounded placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={flitered}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded transition-colors duration-200"
          >
            Search
          </button>

          
          
          <ul className="flex space-x-4">
            <li>
              <Link to="/" className="hover:text-gray-300 font-semibold cursor-pointer">

                Home
              </Link>
            </li>
            <li>
              <Link to="/favorites" className="hover:text-gray-300 font-semibold cursor-pointer">
                Favorites({favoritesCount})
              </Link>
            </li>
          </ul>


          <select
            id="genre" onChange={e=>dispatch(setType(e.target.value))}
            className="bg-gray-800 cursor-pointer text-white px-4 py-2 rounded hover:bg-gray-700 focus:outline-none"
          >
            <option value="">All Types</option>
            <option value="movie">Movie</option>
            <option value="series">Series</option>
            <option value="episode">Episode</option>
            
          </select>

         
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
