import { cities, propertyTypes } from "@/libs/data";
import Link from "next/link";
import { useRouter } from "next/router";
import { SlidersHorizontal } from "lucide-react";
import type { SearchInput } from "@/apollo/user/query";
import type { ParsedUrlQuery } from "querystring";

const ranges = [
  ["min", "Minimum price ($)"],
  ["beds", "Bedrooms (exact)"],
  ["rooms", "Rooms (exact)"],
  ["area", "Min area (m²)"],
  ["maxArea", "Max area (m²)"],
  ["year", "Listed since (year)"],
] as const;

export function readSearch(query: ParsedUrlQuery): SearchInput {
  const search: SearchInput = {};
  const number = (key: string) => {
    const raw = query[key];
    if (typeof raw !== "string" || !raw) return undefined;
    const n = Number(raw);
    return Number.isInteger(n) && n >= 0 && n <= 2147483647 ? n : undefined;
  };
  const { city, type, keyword, memberId } = query;
  if (typeof memberId === "string" && /^[a-f\d]{24}$/i.test(memberId))
    search.memberId = memberId;
  if (typeof city === "string" && cities.includes(city))
    search.locationList = [city.toUpperCase()];
  if (typeof type === "string" && propertyTypes.includes(type))
    search.typeList = [type.toUpperCase()];
  if (typeof keyword === "string" && keyword.trim())
    search.text = keyword.trim().slice(0, 100);
  const min = number("min"),
    max = number("max"),
    area = number("area"),
    maxArea = number("maxArea");
  if (min !== undefined || max !== undefined)
    search.pricesRange = { start: min ?? 0, end: max ?? 2147483647 };
  if (area !== undefined || maxArea !== undefined)
    search.squaresRange = { start: area ?? 0, end: maxArea ?? 2147483647 };
  const beds = number("beds"),
    rooms = number("rooms"),
    year = number("year");
  if (beds) search.bedsList = [beds];
  if (rooms) search.roomsList = [rooms];
  if (year && year >= 1000 && year <= new Date().getFullYear())
    search.periodsRange = {
      start: year + "-01-01T00:00:00.000Z",
      end: "9999-12-31T23:59:59.999Z",
    };
  const options = [];
  if (query.rent === "1") options.push("propertyRent");
  if (query.barter === "1") options.push("propertyBarter");
  if (options.length) search.options = options;
  return search;
}
export default function AdvancedFilters() {
  const { query, pathname } = useRouter();
  const active = [
    ...ranges.map(([key]) => key),
    "keyword",
    "rent",
    "barter",
  ].filter((key) => query[key]).length;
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
            maxLength={100}
            name="keyword"
            placeholder="Property title"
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
              min={
                name === "year"
                  ? 1000
                  : name === "beds" || name === "rooms"
                    ? 1
                    : 0
              }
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
