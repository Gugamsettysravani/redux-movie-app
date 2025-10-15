import React from "react";
import { useDispatch } from "react-redux";
import { addFavorite } from "../utils/MovieSlice";  

const MovieCard = ({data}) => {
    const { Title, Year, Type, Poster } = data;

    const dispatch = useDispatch();

    const handleAddFavorite = () => {
        dispatch(addFavorite(data));
    };  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 w-64 m-4">
      <img src={Poster} alt={Title} className="w-full h-90 object-cover" />
      <div className="p-4 flex flex-col items-start">
        <h3 className="text-lg font-semibold mb-2 truncate w-full">{Title}</h3>

        <p className="text-gray-600 text-sm mb-1">Released on: {Year}</p>
        <p className="text-gray-500 text-sm tracking-wide"> type:{Type}</p>
        <button onClick={handleAddFavorite}
          className="text-red-500 p-1 hover:text-red-600 mb-2"
          title="Add to Favorites" 
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 24 24"
            className="w-6 h-6"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
