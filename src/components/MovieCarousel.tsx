import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import MovieCard from "./MovieCard";
import { type Movie } from "./FullMovieCard";
import { useEffect, useState } from "react";

export default function MovieCarousel() {
  const [topMoviesData, setTopMoviesData] = useState<Movie[]>();
  useEffect(() => {
    async function fetchTopMovies() {
      const response = await fetch("/api/movies/top");
      const { data }: { data: Movie[] } = await response.json();
      setTopMoviesData(data);
    }
    fetchTopMovies();
  }, []);
  return (
    <Carousel className="px-12 h-fit">
      <CarouselContent>
        {!topMoviesData &&
          Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index} className="basis-1/3">
              <div className="p-3 ">
                <MovieCard index={index} />
              </div>
            </CarouselItem>
          ))}
        {topMoviesData &&
          topMoviesData.map((movie, idx) => {
            return (
              <CarouselItem key={idx} className="basis-1/3">
                <MovieCard index={idx} movie={movie} />
              </CarouselItem>
            );
          })}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
