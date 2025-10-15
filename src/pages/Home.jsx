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
    <div className='flex flex-wrap'>
      {movies?.length > 0 &&
        movies.map((movie) => (
          <MovieCard key={movie.imdbID} data={movie} />
        ))}
    </div>
  );
};
export default Home