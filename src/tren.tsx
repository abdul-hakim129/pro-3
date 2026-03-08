import { useMovie } from "./components/MovieContext";

export interface Movie {
  id: number;
  title: string;
  poster_path?: string;
  release_date?: string; // এপিআই-তে সাধারণত 'release_date' থাকে
  vote_average?: number; // 're' এর বদলে এটি থাকতে পারে
}

interface MovieProps {
  movies: Movie; // এখানে একটি সিঙ্গেল মুভি অবজেক্ট থাকবে
}
const Tren = ({ movies }: MovieProps) => {
  const { isFav, addFavorites, removeFromFavorites } = useMovie();

  const handleFavClick = () => {
    if (isFav(movies.id)) {
      removeFromFavorites(movies.id);
    } else {
      addFavorites(movies);
    }
  };

  return (
    <div className="max-w-xs bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-slate-800">
      <div className="relative group h-96 overflow-hidden">
        <img
          src={
            movies?.poster_path
              ? `https://image.tmdb.org{movies.poster_path}`
              : "placeholder-url"
          }
          alt={movies?.title || "Movie"}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-5">
        <h2 className="text-xl font-bold text-white mb-2">{movies.title}</h2>

        {movies.release_date && (
          <p className="text-slate-400 text-sm mb-4">
            Released: {movies.release_date}
          </p>
        )}

        {movies.poster_path && (
          <span className="bg-yellow-500 text-black px-2 py-1 rounded">
            ⭐ {movies.poster_path}
          </span>
        )}

        <button
          type="button"
          className="bg-transparent hover:bg-zinc-500 text-blue-700 font-semibold hover:text-black py-2 px-4 border border-blue-500 hover:border-transparent rounded m-3">
          Watch now
        </button>

        <button
          type="button"
          onClick={handleFavClick}
          className="bg-transparent hover:bg-zinc-500 text-blue-700 font-semibold hover:text-black py-2 px-4 border border-blue-500 hover:border-transparent rounded m-3">
          {isFav(movies.id) ? "Remove from Favorites" : "Watch Later"}
        </button>
      </div>
    </div>
  );
};

export default Tren;
