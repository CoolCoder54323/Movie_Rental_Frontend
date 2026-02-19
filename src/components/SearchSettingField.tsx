import { Button } from "@/components/ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search02FreeIcons as searchIco } from "@hugeicons/core-free-icons";

const SAKILA_GENRES = [
  "Action",
  "Animation",
  "Children",
  "Classics",
  "Comedy",
  "Documentary",
  "Drama",
  "Family",
  "Foreign",
  "Games",
  "Horror",
  "Music",
  "New",
  "Sci-Fi",
  "Sports",
  "Travel",
];

interface FieldDemoProps {
  actor: string;
  genre: string;
  onActorChange: (value: string) => void;
  onGenreChange: (value: string) => void;
  onActorSearch: () => void;
  onGenreSearch: (value: string) => void;
}

export function FieldDemo({
  actor,
  genre,
  onActorChange,
  onGenreChange,
  onActorSearch,
  onGenreSearch,
}: FieldDemoProps) {
  return (
    <div className="w-full max-w-md">
      <form onSubmit={(e) => e.preventDefault()}>
        <FieldGroup>
          <FieldSet>
            <FieldLegend>Advanced Search</FieldLegend>

            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="actorSearch">Search by Actor</FieldLabel>
                <div className="flex gap-2">
                  <Input
                    id="actorSearch"
                    placeholder="Actor name..."
                    value={actor}
                    onChange={(e) => onActorChange(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && onActorSearch()}
                  />
                  <Button
                    type="button"
                    className="h-10 w-10 shrink-0"
                    onClick={onActorSearch}
                  >
                    <HugeiconsIcon icon={searchIco} strokeWidth={2} />
                  </Button>
                </div>
              </Field>

              <Field>
                <FieldLabel>Search by Genre</FieldLabel>
                <Select
                  value={genre}
                  onValueChange={(val) => {
                    onGenreChange(val);
                    onGenreSearch(val);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select genre..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {SAKILA_GENRES.map((g) => (
                        <SelectItem key={g} value={g}>
                          {g}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>
          </FieldSet>
        </FieldGroup>
      </form>
    </div>
  );
}
