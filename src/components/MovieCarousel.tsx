import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import MovieCard from "./MovieCard";
import { useEffect, useState } from "react";

export default function MovieCarousel() {
  [topMoviesData, setTopMoviesData] = useState();
  useEffect(() => {
    async function fetchTopMovies() {
      const response = await fetch("/api/movies/top");
      const data = await response.json();
      console.log(data);
    }
    fetchTopMovies();
  }, []);
  return (
    <Carousel className="m-12 h-fit">
      <CarouselContent>
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="basis-1/3">
            <div className="p-3 ">
              <MovieCard number={index} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
