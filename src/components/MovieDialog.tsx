import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { DialogTrigger } from "@/components/ui/dialog";
import { InformationCircleFreeIcons as infocon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import FullMovieCard, { type Movie } from "./FullMovieCard";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

export default function MovieDialog({ movie }: { movie?: Movie }) {
  const [renting, setRenting] = useState(false);
  const [rentStatus, setRentStatus] = useState<
    "idle" | "success" | "error" | "unavailable"
  >("idle");

  async function handleRent() {
    if (!movie) return;
    setRenting(true);
    setRentStatus("idle");
    try {
      const res = await fetch(`/api/movies/${movie.film_id}/rent`, {
        method: "POST",
      });
      if (res.ok) {
        setRentStatus("success");
      } else if (res.status === 409) {
        setRentStatus("unavailable");
      } else {
        setRentStatus("error");
      }
    } catch {
      setRentStatus("error");
    } finally {
      setRenting(false);
    }
  }

  function onOpenChange(open: boolean) {
    if (!open) setRentStatus("idle");
  }

  return (
    <Dialog onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <HugeiconsIcon icon={infocon} />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm m-4">
        <VisuallyHidden>
          <DialogTitle>Full movie view</DialogTitle>
        </VisuallyHidden>

        <FullMovieCard movie={movie} />

        {rentStatus === "success" && (
          <p className="text-center text-sm text-green-600 font-medium">
            ✓ Rented successfully!
          </p>
        )}
        {rentStatus === "unavailable" && (
          <p className="text-center text-sm text-yellow-600 font-medium">
            No copies currently available.
          </p>
        )}
        {rentStatus === "error" && (
          <p className="text-center text-sm text-destructive font-medium">
            Something went wrong. Try again.
          </p>
        )}

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
          <Button
            onClick={handleRent}
            disabled={renting || !movie || rentStatus === "success"}
          >
            {renting
              ? "Renting..."
              : rentStatus === "success"
                ? "Rented!"
                : "Rent"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
