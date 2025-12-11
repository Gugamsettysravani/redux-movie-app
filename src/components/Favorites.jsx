import { useSelector } from "react-redux";
import MovieCard from "../components/MovieCard";

const Favorites = () => {
  const favorites = useSelector((state) => state.movies.favorites);

  return (
    <div className="px-2 sm:px-4 md:px-6 py-4">
      {favorites && favorites.length > 0 ? (
        <div>
          <h2 className="text-2xl font-bold mb-6 text-gray-800">My Wishlist</h2>
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
            {favorites.map((movie) => (
              <MovieCard key={movie.imdbID} data={movie} showRemoveBtn={true} />
            ))}
          </div>
        </div>
      ) : (
        <p className="text-center w-full mt-8 text-gray-500">No wishlist items yet.</p>
      )}
    </div>
  );
};
export default Favorites;