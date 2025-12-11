import React from "react";
import { useDispatch } from "react-redux";
import { addFavorite, removeFavorite } from "../utils/MovieSlice";  

const MovieCard = ({data, showRemoveBtn=false}) => {
    const { Title, Year, Type, Poster, imdbID } = data;

    const dispatch = useDispatch();

    const handleAddFavorite = () => {
        dispatch(addFavorite(data));
    };

    const handleRemoveFavorite = () => {
        dispatch(removeFavorite(imdbID));
    };  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 w-full">
      <img src={Poster} alt={Title} className="w-full h-64 sm:h-80 object-cover rounded-t" />
      <div className="p-3 sm:p-4 flex flex-col items-start">
        <h3 className="text-base sm:text-lg font-semibold mb-2 truncate w-full">{Title}</h3>

        <p className="text-gray-600 text-xs sm:text-sm mb-1">Released on: {Year}</p>
        <p className="text-gray-500 text-xs sm:text-sm tracking-wide"> type:{Type}</p>
        <div className="flex gap-2 w-full">
          {showRemoveBtn ? (
            <button onClick={handleRemoveFavorite}
              className="text-red-500 p-1 hover:text-red-600 transition-colors"
              title="Remove from Wishlist" 
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-5 h-5 sm:w-6 sm:h-6"
              >
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
              </svg>
            </button>
          ) : (
            <button onClick={handleAddFavorite}
              className="text-red-500 p-1 hover:text-red-600 transition-colors"
              title="Add to Wishlist" 
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-5 h-5 sm:w-6 sm:h-6"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;