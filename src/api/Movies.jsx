import axios from "axios";
import { filterValue, setMovies } from "../utils/MovieSlice";
import { searchValue } from "../utils/MovieSlice";

// Thunk action creator
export const getMovies = () => async (dispatch) => {
    const url = "https://www.omdbapi.com/?i=tt3896198&apikey=ffa2507e&s=horror";
    try {
        const { data } = await axios.get(url);
        console.log("data", data);
        dispatch(setMovies(data.Search));
        dispatch(searchValue(""));
        dispatch(filterValue(""));
        return data;
    } catch (error) {
        console.log("Error while fetching movies", error);
    }
};