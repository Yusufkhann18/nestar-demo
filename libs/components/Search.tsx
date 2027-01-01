import AdvancedFilters from "./AdvancedFilters";
import { Button } from "@mui/material";
import {
  MapPin,
  House,
  Wallet,
  ChevronDown,
  Search as Lens,
} from "lucide-react";
import { useRouter } from "next/router";
import { cities, propertyTypes, money } from "@/libs/data";

const filters = [
  {
    name: "city",
    label: "Location",
    hint: "All cities",
    Icon: MapPin,
    options: cities,
  },
  {
    name: "type",
    label: "Property type",
    hint: "All types",
    Icon: House,
    options: propertyTypes,
  },
  {
    name: "max",
    label: "Price range",
    hint: "Any price",
    Icon: Wallet,
    options: ["500000", "1000000", "1500000"],
  },
];
export default function Search() {
  const router = useRouter();
  return (
    <div className="finder" key={router.asPath}>
      <form
        id="property-search"
        className="search"
        key={router.asPath}
        onSubmit={(event) => {
          event.preventDefault();
          const query = new URLSearchParams();
          if (typeof router.query.memberId === "string")
            query.set("memberId", router.query.memberId);
          new FormData(event.currentTarget).forEach((value, key) => {
            if (value) query.set(key, String(value));
          });
          router.push("/property" + (query.size ? "?" + query : ""));
        }}
      >
        {filters.map(({ name, label, hint, Icon, options }) => (
          <label key={name}>
            <Icon size={21} />
            <span>
              {label}
              <select name={name} defaultValue={router.query[name] ?? ""}>
                <option value="">{hint}</option>
                {options.map((v) => (
                  <option key={v} value={v}>
                    {name === "max" ? "Up to " + money(Number(v)) : v}
                  </option>
                ))}
              </select>
            </span>
            <ChevronDown size={16} />
          </label>
        ))}
        <Button
          type="submit"
          variant="contained"
          startIcon={<Lens size={20} />}
        >
          Search
        </Button>
      </form>
      <AdvancedFilters />
    </div>
  );
}
