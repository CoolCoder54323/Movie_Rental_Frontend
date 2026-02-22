import ActorCarousel from "@/components/ActorCarousel";
import MovieCarousel from "@/components/MovieCarousel";
import ActorCard from "@/components/ActorCard";
import { useEffect, useState } from "react";

interface Actor {
  actor_id: number;
  first_name: string;
  last_name: string;
  total_movies: number;
}

function TypographyH1({ text }: { text: string }) {
  return (
    <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance mb-10">
      {text}
    </h1>
  );
}

export default function Home() {
  const [topActorsData, setTopActorsData] = useState<Actor[]>();

  useEffect(() => {
    async function fetchTopActors() {
      const response = await fetch("/api/actors/top");
      const { data }: { data: Actor[] } = await response.json();
      setTopActorsData(data);
    }
    fetchTopActors();
  }, []);

  return (
    <div className="flex flex-col flex-1 p-2">
      <div>
        <TypographyH1 text={"Top Rated Movies"} />
        <MovieCarousel />
      </div>
      <hr className="my-4" />
      <div>
        <TypographyH1 text={"Top Rated Actors"} />
        <ActorCarousel
          data={topActorsData}
          cardScale={100}
          cardsShowing={"basis-1/4"}
          CardComponent={ActorCard}
        />
      </div>
    </div>
  );
}
