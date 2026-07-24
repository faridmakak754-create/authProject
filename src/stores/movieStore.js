import { create } from "zustand";
import { axiosInstance } from "../utils/axios";

export const useMovieStore = create((set, get) => ({
  movies: [],
  movie: null,
  isLoading: false,
  error: null,
  search: "",

  setSearch:(search) =>set({search}),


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

  searchMovies: async (search, page, limit) => {
  try {
    set({ isLoading: true, error: null });

    const response = await axiosInstance.get("/movie/search", {
      params: {
        search,
        page,
        limit,
      },
    });

    set({
      movies:
        page === 1
          ? response.data.data.data
          : [...get().movies, ...response.data.data.data],
    });
  } catch (error) {
    set({
      error:
        error.response?.data?.message ||
        error.message ||
        "Search failed",
    });
  } finally {
    set({ isLoading: false });
  }
},

getProfileMovies: async (page, limit) => {
  try {
    const response = await axiosInstance.get(
      `/movie/movies?page=${page}&limit=${limit}`
    );

    return response.data.data.data;
  } catch (error) {
    console.log(error);
    return [];
  }
},
   

}));