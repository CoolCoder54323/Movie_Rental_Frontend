import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search02FreeIcons as searchIco } from "@hugeicons/core-free-icons";
import FullMovieCard, { type Movie } from "@/components/FullMovieCard";
import { FieldDemo } from "@/components/SearchSettingField";
import ActorCarousel from "@/components/ActorCarousel";
import { useEffect, useState } from "react";

interface Actor {
  first_name: string;
  last_name: string;
  total_movies: number;
}

export default function Movies() {
  const [topActorsData, setTopActorsData] = useState<Actor[]>();
  const [titleSearch, setTitleSearch] = useState("");
  const [actorSearch, setActorSearch] = useState("");
  const [genreSearch, setGenreSearch] = useState("");
  const [searchResults, setSearchResults] = useState<Movie[]>();
  const [selectedMovie, setSelectedMovie] = useState<Movie | undefined>();
  const [renting, setRenting] = useState(false);
  const [rentStatus, setRentStatus] = useState<
    "idle" | "success" | "error" | "unavailable"
  >("idle");

  useEffect(() => {
    async function fetchTopActors() {
      const response = await fetch("/api/actors/top");
      const { data }: { data: Actor[] } = await response.json();
      setTopActorsData(data);
    }
    fetchTopActors();
  }, []);

  async function search(searchBy: string, term: string) {
    if (!term.trim()) return;
    const response = await fetch(
      `/api/movies/search/${searchBy}/${encodeURIComponent(term)}`,
    );
    const { data }: { data: Movie[] } = await response.json();
    setSearchResults(data);
  }

  async function handleRent() {
    if (!selectedMovie) return;
    setRenting(true);
    setRentStatus("idle");
    try {
      const res = await fetch(`/api/movies/${selectedMovie.film_id}/rent`, {
        method: "POST",
      });
      if (res.ok) setRentStatus("success");
      else if (res.status === 409) setRentStatus("unavailable");
      else setRentStatus("error");
    } catch {
      setRentStatus("error");
    } finally {
      setRenting(false);
    }
  }

  return (
    <div className="m-2 p-6 sm:flex sm:flex-col md:grid md:grid-cols-2 md:grid-rows-2 gap-4">
      {/* Left panel - search controls + results */}
      <div className="md:col-span-1 md:row-span-2 bg-gray-100 p-4 rounded-lg flex flex-col gap-3">
        <h1 className="text-2xl font-bold">Movies</h1>

        <Field orientation="horizontal">
          <Input
            type="search"
            placeholder="Search by title..."
            className="h-10 max-w-150"
            value={titleSearch}
            onChange={(e) => setTitleSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && search("title", titleSearch)}
          />
          <Button
            className="h-10 w-10 shrink-0"
            onClick={() => search("title", titleSearch)}
          >
            <HugeiconsIcon
              icon={searchIco}
              strokeWidth={2}
              className="scale-120"
            />
          </Button>
        </Field>

        <hr />

        <FieldDemo
          actor={actorSearch}
          genre={genreSearch}
          onActorChange={setActorSearch}
          onGenreChange={setGenreSearch}
          onActorSearch={() => search("actor", actorSearch)}
          onGenreSearch={(val) => search("genre", val)}
        />

        {/* Results list */}
        {searchResults && (
          <div className="mt-2 flex flex-col gap-1 overflow-y-auto max-h-72">
            {searchResults.length === 0 && (
              <p className="text-sm text-muted-foreground pl-1">
                No results found.
              </p>
            )}
            {searchResults.map((movie) => (
              <button
                key={movie.film_id}
                onClick={() => {
                  setSelectedMovie(movie);
                  setRentStatus("idle");
                }}
                className={`text-left px-3 py-2 rounded-md text-sm transition-colors cursor-pointer
                  ${
                    selectedMovie?.film_id === movie.film_id
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-gray-200"
                  }`}
              >
                <span className="font-medium">{movie.title}</span>
                {movie.genre && (
                  <span className="ml-2 text-xs opacity-70">{movie.genre}</span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Top right - selected movie detail */}
      <div className="flex justify-center items-center flex-col gap-3">
        <FullMovieCard movie={selectedMovie} />

        {rentStatus === "success" && (
          <p className="text-sm text-green-600 font-medium">
            ✓ Rented successfully!
          </p>
        )}
        {rentStatus === "unavailable" && (
          <p className="text-sm text-yellow-600 font-medium">
            No copies currently available.
          </p>
        )}
        {rentStatus === "error" && (
          <p className="text-sm text-destructive font-medium">
            Something went wrong. Try again.
          </p>
        )}

        <Button
          className="min-w-20 min-h-9 cursor-pointer"
          disabled={!selectedMovie || renting || rentStatus === "success"}
          onClick={handleRent}
        >
          {renting
            ? "Renting..."
            : rentStatus === "success"
              ? "Rented!"
              : "Rent"}
        </Button>
      </div>

      {/* Bottom right - actor carousel */}
      <div className="col-span-1 row-span-1 border-1">
        <ActorCarousel
          data={topActorsData}
          cardScale={100}
          cardsShowing="basis"
        />
      </div>
    </div>
  );
}
