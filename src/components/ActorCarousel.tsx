import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import ActorCard from "./ActorCard";

interface Actor {
  first_name: string;
  last_name: string;
  total_movies: number;
}

export default function ActorCarousel({
  data,
  cardScale,
  cardsShowing,
}: {
  data?: Actor[];
  cardScale: number;
  cardsShowing: string;
}) {
  return (
    <Carousel className="px-12 h-fit">
      <CarouselContent className="">
        {!data &&
          Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index} className={`${cardsShowing}`}>
              <div className="p-3 ">
                <ActorCard index={index} scale={cardScale} />
              </div>
            </CarouselItem>
          ))}
        {data &&
          data.map((actor, idx) => {
            return (
              <CarouselItem key={idx} className={`${cardsShowing}`}>
                <ActorCard
                  scale={cardScale}
                  index={Number(actor.total_movies)}
                  title={actor.first_name + " " + actor.last_name}
                />
              </CarouselItem>
            );
          })}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
