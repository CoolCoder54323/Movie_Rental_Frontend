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
      <Button className="h-10 w-10" onClick={() => {}}>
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
    <div className="p-6 grid grid-cols-2 grid-rows-2 gap-4 h-full">
      <div className="col-span-1 row-span-1">
        <h1 className="text-2xl font-bold mb-2">Movies</h1>
        <div>
          <InputInline />
          <p className="text-muted-foreground mt-2 pl-1">
            Browse all available movies.
          </p>
        </div>
      </div>
      <div className="col-start-2 row-span-2">
        <FullMovieCard number={1} />
      </div>
      <div className="col-span-1 row-span-1">Heyy</div>
    </div>
  );
}
