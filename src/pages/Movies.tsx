import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { HugeiconsIcon } from "@hugeicons/react";

import { Search02FreeIcons as searchIco } from "@hugeicons/core-free-icons";
import FullMovieCard from "@/components/FullMovieCard";
import { FieldDemo } from "@/components/SearchSettingField";
import ActorCarousel from "@/components/ActorCarousel";
import { useEffect, useState } from "react";
interface Actor {
  first_name: string;
  last_name: string;
  total_movies: number;
}

export function InputInline() {
  return (
    <Field orientation="horizontal">
      <Input type="search" placeholder="Search..." className="h-10 max-w-150" />
      <Button className="h-10 w-10" onClick={() => {}}>
        <HugeiconsIcon
          icon={searchIco}
          strokeWidth={2}
          className="scale-120 "
        />
      </Button>
    </Field>
  );
}

export default function Movies() {
  const [topActorsData, setTopActorsData] = useState<Actor[]>();

  useEffect(() => {
    async function fetchTopActors() {
      const response = await fetch("/api/actors/top");
      const { data }: { data: Actor[] } = await response.json();
      setTopActorsData(data);
    }
    fetchTopActors();
  }, []);

  return (
    <div className="m-2 p-6 sm:flex sm:flex-col md:grid md:grid-cols-2 md:grid-rows-2 gap-4 md:h-full ">
      <div className=" md:col-span-1 md:row-span-2 bg-gray-100 p-4 rounded-lg">
        <h1 className="text-2xl font-bold mb-2">Movies</h1>
        <div>
          <InputInline />
          <p className="text-muted-foreground mt-2 pl-1">
            Browse all available movies.
          </p>
        </div>
        <hr className="my-3" />
        <FieldDemo />
      </div>
      <div className="flex justify-center items-center flex-col">
        <FullMovieCard number={1} />
        <Button className="inline-max mt-4 cursor-pointer min-w-20 min-h-9">
          Rent
        </Button>
      </div>
      <div className="col-span-1 row-span-1 border-1">
        <ActorCarousel
          data={topActorsData}
          cardScale={100}
          cardsShowing="basis"
        />
      </div>
    </div>
  );
}
