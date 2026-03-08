import { useState, useEffect } from "react";
import Tren from "./tren";
import "./css/MovieCard.css";
import { trendings, SearchMovies } from "./components/api";

type Movies = {
  id: number;
  title: string;
  poster_path: string;
};

function Home() {
  const [movies, setMovies] = useState<Movies[]>([]);
  const [search, setSearch] = useState<string>("");
  const [loadMovies, setloadMovies] = useState(true);
  const [error, seterror] = useState("");

  useEffect(() => {
    const loadpMovies = async () => {
      try {
        const popularMovies = await trendings();
        setMovies(popularMovies);
      } catch (err) {
        console.log(err);
        seterror("unable to load...");
      } finally {
        setloadMovies(false);
      }
    };

    loadpMovies();
  }, []);

  const handler = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!search.trim()) return;
    if (loadMovies) return;
    setloadMovies(true);
    try {
      const makeit = await SearchMovies(search);
      setMovies(makeit);
      setSearch("");
    } catch {
      seterror("unable to load...");
    } finally {
      setloadMovies(false);
    }
  };

  return (
    <div className="grid gap-2 p-5 bg-blue-300 min-w-screen min-h-screen">
      <form onSubmit={handler}>
        <input
          type="text"
          placeholder="Search the movie"
          className="p-2 m-1 rounded-xl"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className="p-2 text-black bg-zinc-700 rounded-xl">
          Submit
        </button>
      </form>
      {error && <div className="error-message ">{error}</div>}
      {loadMovies ? (
        <div></div>
      ) : (
        <div className="flex gap-2 flex-wrap">
          {movies.map((movie) => (
            <Tren movies={movie} key={movie.id} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
