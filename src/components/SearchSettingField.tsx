import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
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
import { Textarea } from "@/components/ui/textarea";

export function FieldDemo() {
  return (
    <div className="w-full max-w-md">
      <form>
        <FieldGroup>
          <FieldSet>
            <FieldLegend>Advanced Search</FieldLegend>

            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="actorSearch">Search by Actor</FieldLabel>
                <Input id="actorSearch" placeholder="Actor" />
              </Field>
              <Field>
                <FieldLabel htmlFor="checkout-exp-month-ts6">
                  Search by Genre
                </FieldLabel>
                <Select defaultValue="">
                  <SelectTrigger id="checkout-exp-month-ts6">
                    <SelectValue placeholder="select..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="01">Action</SelectItem>
                      <SelectItem value="02">Whhatever</SelectItem>
                      <SelectItem value="03">SCifi</SelectItem>
                      <SelectItem value="04">04</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
              <div className="grid grid-cols-3 gap-4"></div>
            </FieldGroup>
          </FieldSet>
        </FieldGroup>
      </form>
    </div>
  );
}
