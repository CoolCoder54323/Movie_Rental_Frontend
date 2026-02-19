import { cn } from "@/lib/utils";

function Skeleton({ className, number, ...props }) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "flex bg-muted rounded-md justify-center items-center text-accent text-6xl",
        className,
      )}
      {...props}
    >
      {number}
    </div>
  );
}

export { Skeleton };
