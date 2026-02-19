import ActorCarousel from "@/components/ActorCarousel";
import MovieCarousel from "@/components/MovieCarousel";

function TypographyH1({ text }) {
  return (
    <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
      {text}
    </h1>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col flex-1 p-2">
      <div>
        <TypographyH1 text={"Top Rated Movies"} />
        <MovieCarousel />
      </div>
      <hr className="my-4" />
      <div>
        <TypographyH1 text={"Top Rated Actors"} />
        <ActorCarousel />
      </div>
    </div>
  );
}
