import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export interface Movie {
  film_id: number;
  title: string;
  description?: string;
  genre?: string;
  rating?: string;
  length?: number;
  rental_rate?: number;
  times_rented?: number;
  actors?: string[];
}

export default function FullMovieCard({ movie }: { movie?: Movie }) {
  if (!movie) {
    return (
      <Card className="p-4 relative w-full max-w-sm overflow-hidden pt-0 opacity-50">
        <CardHeader className="mt-4">
          <CardTitle className="text-xl text-center text-muted-foreground">
            No movie selected
          </CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground text-sm text-center">
          Search or select a movie to see details.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="p-4 relative w-full max-w-sm overflow-hidden pt-0">
      <CardHeader className="mt-4">
        <CardTitle className="text-xl text-center">{movie.title}</CardTitle>
      </CardHeader>
      <CardContent className="text-sm">{movie.description}</CardContent>
      <CardDescription>
        <div className="flex justify-between px-4 pb-2">
          {movie.genre && <span>{movie.genre}</span>}
          {movie.genre && <span> | </span>}
          {movie.rating && <span>Rated {movie.rating}</span>}
          {movie.rating && <span> | </span>}
          {movie.length && <span>{movie.length} min</span>}
          {movie.length && <span> | </span>}
          {movie.rental_rate && <span>${movie.rental_rate}</span>}
        </div>
      </CardDescription>
    </Card>
  );
}
