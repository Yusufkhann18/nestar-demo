import Link from "next/link";
import { useRouter } from "next/router";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import Properties from "@/libs/components/Properties";
import Search from "@/libs/components/Search";
import { homes } from "@/libs/data";
import { useSaved } from "@/libs/saved";

function PropertyList() {
  const {
    query: { city, type, max, saved },
  } = useRouter();
  const { ids } = useSaved();
  const items = homes.filter(
    (h) =>
      (!city || h.city === city) &&
      (!type || h.type === type) &&
      (!max || h.price <= Number(max)) &&
      (!saved || ids.includes(h.id)),
  );
  return (
    <section className="list">
      {!saved && <Search />}
      <div className="heading">
        <h1>
          {saved ? "Saved properties" : "Properties"} ({items.length})
        </h1>
        <Link href="/property">Show all</Link>
      </div>
      {items.length ? (
        <Properties items={items} />
      ) : (
        <p>
          {saved
            ? "Tap the heart on a home to save it here."
            : "No matching homes. Try another city or price range."}
        </p>
      )}
    </section>
  );
}
export default withLayoutBasic(PropertyList);
