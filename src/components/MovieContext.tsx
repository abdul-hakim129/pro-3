import {
  createContext,
  useState,
  useEffect,
  useContext,
  type ReactNode,
} from "react";

interface Moviess {
  id?: number;
  title?: string;
}

// ১. কনটেক্সটের জন্য প্রপার ইন্টারফেস (এটি আপনার ts(2353) এরর ফিক্স করবে)
interface MovieContextType {
  favmovies: Moviess[];
  addFavorites: (movie: Moviess) => void;
  removeFromFavorites: (movieId: number) => void;
  isFav: (movieId: number) => boolean; // ← MUST be boolean
}

// ২. createContext-এ সঠিক টাইপ দেওয়া
const MovieContext = createContext<MovieContextType | undefined>(undefined);

export const useMovie = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error("useMovie must be used within a MovieProvider");
  }
  return context;
};

export const MovieProvider = ({ children }: { children: ReactNode }) => {
  // ৩. useState-এ <Movie[]> যোগ করা (এটি ts(2345) এরর ফিক্স করবে)
  const [favmovies, setfavmovies] = useState<Moviess[]>([]);

  useEffect(() => {
    const storefavs = localStorage.getItem("favorites");
    if (storefavs) {
      try {
        setfavmovies(JSON.parse(storefavs));
      } catch (e) {
        console.error("Error parsing favorites", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favmovies));
  }, [favmovies]);

  const addFavorites = (movie: Moviess) => {
    // ডুপ্লিকেট মুভি অ্যাড হওয়া রোধ করতে এই চেকটি দিতে পারেন
    setfavmovies((prev) => {
      const isAlreadyFav = prev.find((m) => m.id === movie.id);
      return isAlreadyFav ? prev : [...prev, movie];
    });
  };
  const removeFromFavorites = (movieId: number) => {
    setfavmovies((prev) => prev.filter((movie) => movie.id !== movieId));
  };
  const isFav = (movieId: number) => {
    return favmovies.some((movie) => movie.id === movieId);
  };
  return (
    // ৪. value এখন MovieContextType এর সাথে মিলে যাবে
    <MovieContext.Provider
      value={{ favmovies, addFavorites, removeFromFavorites, isFav }}>
      {children}
    </MovieContext.Provider>
  );
};
