import { createSlice } from "@reduxjs/toolkit";

const MovieSlice=createSlice({
    name:"movies",
    searchValue:"",
    filterValue:"",
    type:"",
    
    initialState:{
        movies:[],
        favorites:[],
    },
    reducers:{
        setMovies:(state,action)=>{
            state.movies=action.payload;
        },
        searchValue:(state,action)=>{
            state.searchValue=action.payload;
        },
        filterValue:(state,action)=>{
            state.filterValue=action.payload;
        },
        setType:(state,action)=>{
            state.type=action.payload;
        },
         addFavorite: (state, action) => {
      const movie = action.payload;
      const exists = state.favorites.some(
        (fav) => fav.imdbID === movie.imdbID
      );

      if (!exists) {
        state.favorites.push(movie);
      }
    },
  },




    
})

export const {setMovies,searchValue,filterValue,setType,addFavorite}=MovieSlice.actions;
export default MovieSlice.reducer;