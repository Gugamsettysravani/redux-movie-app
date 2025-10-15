import { configureStore } from "@reduxjs/toolkit";
import MovieReducer from "./MovieSlice";

const Store=configureStore({
    reducer:{
        movies:MovieReducer

    }
})
export default Store;