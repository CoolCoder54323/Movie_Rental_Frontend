import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface TopFilm {
  film_id: number;
  title: string;
  rating: string;
  genre: string;
  times_rented: number;
}

interface ActorDialogProps {
  actorId: number;
  name: string;
  totalMovies: number;
  children: React.ReactNode;
}

export default function ActorDialog({ actorId, name, totalMovies, children }: ActorDialogProps) {
  const [films, setFilms] = useState<TopFilm[]>();
  const [loading, setLoading] = useState(false);

  async function fetchTopFilms() {
    setLoading(true);
    try {
      const res = await fetch(`/api/actors/${actorId}/top-films`);
      const { data }: { data: TopFilm[] } = await res.json();
      setFilms(data);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog onOpenChange={(open) => { if (open) fetchTopFilms(); }}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{name}</DialogTitle>
          <p className="text-sm text-muted-foreground">{totalMovies} film appearances</p>
        </DialogHeader>

        <div className="mt-2">
          <p className="text-sm font-semibold mb-3">Top 5 Rented Films</p>
          <div className="flex flex-col gap-2">
            {loading &&
              Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex justify-between items-center p-2 rounded-md bg-muted">
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-12" />
                </div>
              ))}
            {!loading && films?.map((film, idx) => (
              <div key={film.film_id} className="flex items-center justify-between p-2 rounded-md bg-muted">
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground text-xs w-4">#{idx + 1}</span>
                  <span className="text-sm font-medium">{film.title}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{film.genre}</Badge>
                  <span className="text-xs text-muted-foreground">{film.times_rented} rentals</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
