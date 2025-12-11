import React,{useEffect} from 'react'
import Navbar from '../components/Navbar'
import { useDispatch, useSelector } from 'react-redux'
import { getMovies } from '../api/Movies'
import MovieCard from '../components/MovieCard'


const Home = () => {
  const dispatch = useDispatch();
  // const movies = useSelector((state) => {
  //   const allMovies = state.movies.movies || [];
  //   const filter = state.movies.filterValue;
  //   if (filter) {
  //     return allMovies.filter((movie) =>
  //       movie.Title.toLowerCase().includes(filter.toLowerCase())
  //     );
  //   }
  //   return allMovies;
  // });
  const movies = useSelector((state) => {
  const allMovies = state.movies.movies || [];
  const filter = state.movies.filterValue;
  const type = state.movies.type;
  return allMovies.filter((movie) => {
    const matchesTitle = filter
      ? movie.Title.toLowerCase().includes(filter.toLowerCase())
      : true;
    const matchesType = type ? movie.Type === type : true; // type and movie.Type must match in case
    return matchesTitle && matchesType;
  });
});

  useEffect(() => {
    dispatch(getMovies());
  }, [dispatch]);

  return (
    <div className='px-2 sm:px-4 md:px-6 py-4'>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
        {movies?.length > 0 &&
          movies.map((movie) => (
            <MovieCard key={movie.imdbID} data={movie} />
          ))}
      </div>
    </div>
  );
};
export default Home