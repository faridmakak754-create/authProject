import { create } from "zustand";
import { axiosInstance } from "../utils/axios";

export const useMovieStore = create((set, get) => ({
  movies: [],
  movie: null,
  isLoading: false,
  error: null,

  getMovies: async (page,limit) => {
    try {
      set({ isLoading: true, error: null });

      const response = await axiosInstance.get(  `/movie/movies?page=${page}&limit=${limit}`);


      set({ movies: [...get().movies, ...response.data.data.data]});
    } catch (error) {
      set({ error: error.response?.data?.message || error.message || "Failed to fetch movies"});
    } finally {
      set({ isLoading: false });
    }
  },
}));