import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function FullMovieCard(props: { number: number }) {
  return (
    <Card className={`p-4 relative w-full max-w-sm overflow-hidden pt-0`}>
      <CardHeader className="mt-4">
        <CardTitle className="text-xl text-center">Small Title Movie</CardTitle>
      </CardHeader>
      <CardContent>
        Movie description place holder text meant not to be about anything in
        specific but mostly a sub in for the movie description hopefully this
        sizes well and yk, well see ig.
      </CardContent>

      <CardDescription>
        <div className="flex justify-between">
          <span>Rank #8</span>
          <span> | </span>
          <span>Rated G</span>
          <span> | </span>
          <span>Length: 50 min</span>
          <span> | </span>
          <span>Price: $50</span>
        </div>
      </CardDescription>
    </Card>
  );
}
