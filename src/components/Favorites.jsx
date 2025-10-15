import { useSelector } from "react-redux";
import MovieCard from "../components/MovieCard";

const Favorites = () => {
  const favorites = useSelector((state) => state.movies.favorites);

  return (
    <div className="flex flex-wrap">
      {favorites && favorites.length > 0 ? (
        favorites.map((movie) => (
          <MovieCard key={movie.imdbID} data={movie} />
        ))
      ) : (
        <p className="text-center w-full mt-8 text-gray-500">No favorites yet.</p>
      )}
    </div>
  );
};
export default Favorites;