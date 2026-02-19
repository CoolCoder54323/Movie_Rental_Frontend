import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { HugeiconsIcon } from "@hugeicons/react";

import { Setting07FreeIcons } from "@hugeicons/core-free-icons";
import FullMovieCard from "@/components/FullMovieCard";

export function InputInline() {
  return (
    <Field orientation="horizontal">
      <Input type="search" placeholder="Search..." className="h-10 max-w-150" />
      <Button className="h-10 w-10">
        <HugeiconsIcon
          icon={Setting07FreeIcons}
          strokeWidth={2}
          className="scale-160"
        />
      </Button>
    </Field>
  );
}

export default function Movies() {
  return (
    <div className="p-6 grid-cols-2 grid-rows-2">
      <h1 className="text-2xl font-bold mb-2">Movies</h1>
      <div>
        <InputInline />
        <p className="text-muted-foreground mt-2 pl-1">
          Browse all available movies.
        </p>
      </div>
      <div>
        <FullMovieCard />
      </div>
    </div>
  );
}
