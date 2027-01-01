import Link from "next/link";
import { useRouter } from "next/router";
import { Pagination } from "@mui/material";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import Properties from "@/libs/components/Properties";
import Search from "@/libs/components/Search";
import Catalog from "@/libs/components/Catalog";
import { readSearch } from "@/libs/components/AdvancedFilters";
import SavedProperties from "@/libs/components/SavedProperties";

const sorts = [
  ["createdAt", "Newest"],
  ["propertyViews", "Most viewed"],
  ["propertyLikes", "Most liked"],
  ["low", "Price ↑"],
  ["high", "Price ↓"],
] as const;

function PropertyList() {
  const router = useRouter();
  const { query } = router;

  const saved = query.saved === "1";
  const order =
    sorts.find(([value]) => query.sort === value)?.[0] ?? "createdAt";
  const page = Number(query.page);
  const limit = 3;
  const current =
    Number.isInteger(page) && page > 0 && page <= 10000 ? page : 1;
  function navigate(page: number, sort: string) {
    router.push({ pathname: "/property", query: { ...query, page, sort } });
  }
  if (saved)
    return (
      <SavedProperties
        page={current}
        onPage={(page) => navigate(page, order)}
      />
    );
  const search = readSearch(query);
  const invalid = [search.pricesRange, search.squaresRange].some(
    (range) => range && range.start > range.end,
  );
  return (
    <section className="list">
      <Search />
      {invalid && <p role="alert">Minimum must not exceed maximum.</p>}
      {router.isReady && !invalid && (
        <Catalog
          input={{
            page: current,
            limit,
            sort: order === "low" || order === "high" ? "propertyPrice" : order,
            direction: order === "low" ? "ASC" : "DESC",
            search,
          }}
        >
          {(items, total) => (
            <>
              <div className="heading results">
                <h1>Properties ({total})</h1>
                <select
                  aria-label="Sort by"
                  value={order}
                  onChange={(e) => navigate(1, e.target.value)}
                >
                  {sorts.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
                <Link href="/property">Show all</Link>
              </div>
              {items.length ? (
                <Properties items={items} />
              ) : total ? (
                <button onClick={() => navigate(1, order)}>
                  Back to first page
                </button>
              ) : (
                <p>No matching homes. Try another city or price range.</p>
              )}
              {total > limit && (
                <Pagination
                  sx={{ mt: 5, display: "flex", justifyContent: "center" }}
                  color="primary"
                  page={current}
                  count={Math.ceil(total / limit)}
                  onChange={(_, page) => navigate(page, order)}
                />
              )}
            </>
          )}
        </Catalog>
      )}
    </section>
  );
}
export default withLayoutBasic(PropertyList);
