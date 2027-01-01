import Link from "next/link";
import { useRouter } from "next/router";
import { SlidersHorizontal } from "lucide-react";
import type { SearchInput } from "@/apollo/user/query";
import type { ParsedUrlQuery } from "querystring";

const ranges = [
  ["min", "Minimum price ($)"],
  ["beds", "Bedrooms from"],
  ["rooms", "Rooms from"],
  ["area", "Min area (m²)"],
  ["maxArea", "Max area (m²)"],
  ["year", "Built since"],
] as const;

export function readSearch(query: ParsedUrlQuery) {
  const search: SearchInput = {};
  for (const key of ["city", "type", "keyword"] as const) {
    const value = query[key];
    if (typeof value === "string" && value) search[key] = value;
  }
  for (const key of ["max" as const, ...ranges.map(([name]) => name)]) {
    const value = Number(query[key]);
    if (Number.isInteger(value) && value >= 0 && value <= 2147483647)
      search[key] = value;
  }
  if (query.rent === "1") search.rent = true;
  if (query.barter === "1") search.barter = true;
  return search;
}

export default function AdvancedFilters() {
  const { query, pathname } = useRouter();
  const active = Object.keys(readSearch(query)).filter(
    (k) => !["city", "type", "max"].includes(k),
  ).length;
  return (
    <details className="advanced" open={active > 0}>
      <summary>
        <SlidersHorizontal size={16} />
        Advanced filters {active > 0 && "(" + active + ")"}
      </summary>
      <div className="criteria">
        <label className="wide">
          Keyword
          <input
            form="property-search"
            type="search"
            name="keyword"
            placeholder="Name, district or city"
            defaultValue={query.keyword}
          />
        </label>
        {ranges.map(([name, label]) => (
          <label key={name}>
            {label}
            <input
              form="property-search"
              name={name}
              type="number"
              min={0}
              max={name === "year" ? new Date().getFullYear() : 2147483647}
              defaultValue={query[name]}
            />
          </label>
        ))}
        <div className="options">
          {["Rent", "Barter"].map((label) => (
            <label key={label}>
              <input
                form="property-search"
                type="checkbox"
                name={label.toLowerCase()}
                value="1"
                defaultChecked={query[label.toLowerCase()] === "1"}
              />
              {label}
            </label>
          ))}
        </div>
        <Link
          href={pathname}
          onClick={(e) => {
            if (!Object.keys(query).length) {
              e.preventDefault();
              e.currentTarget
                .closest(".finder")
                ?.querySelector("form")
                ?.reset();
            }
          }}
        >
          Reset all filters
        </Link>
        <button form="property-search" type="submit">
          Apply filters
        </button>
      </div>
    </details>
  );
}
