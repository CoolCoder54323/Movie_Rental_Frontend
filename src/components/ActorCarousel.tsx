import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface Actor {
  actor_id?: number;
  first_name: string;
  last_name: string;
  total_movies: number;
}

interface ActorCarouselProps {
  data?: Actor[];
  cardScale: number;
  cardsShowing: string;
  CardComponent: React.ComponentType<{
    index: number;
    title?: string;
    scale: number;
    id?: number;
  }>;
}

export default function ActorCarousel({
  data,
  cardScale,
  cardsShowing,
  CardComponent,
}: ActorCarouselProps) {
  return (
    <Carousel className="px-12">
      <CarouselContent>
        {!data &&
          Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index} className={cardsShowing}>
              <div className="p-3">
                <CardComponent index={index} scale={cardScale} />
              </div>
            </CarouselItem>
          ))}
        {data &&
          data.map((actor, idx) => (
            <CarouselItem key={idx} className={cardsShowing}>
              <div className="p-3">
                <CardComponent
                  scale={cardScale}
                  index={Number(actor.total_movies)}
                  title={actor.first_name + " " + actor.last_name}
                  id={actor.actor_id}
                />
              </div>
            </CarouselItem>
          ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
