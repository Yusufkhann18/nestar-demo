import Link from "next/link";
import { useQuery } from "@apollo/client/react";
import { Skeleton, Button, Pagination } from "@mui/material";
import { GET_PROPERTY } from "@/apollo/user/query";
import { useSaved } from "@/libs/saved";
import { PropertyCard } from "./Properties";

function SavedItem({ id }: { id: string }) {
  const { toggle } = useSaved();
  const { data, error, loading, refetch } = useQuery(GET_PROPERTY, {
    variables: { id },
    ssr: false,
    fetchPolicy: "network-only",
  });
  if (loading) return <Skeleton height={240} />;
  if (error || !data)
    return (
      <div>
        <p>Listing unavailable</p>
        <Button onClick={() => void refetch().catch(() => {})}>Retry</Button>
        <Button onClick={() => toggle(id)}>Remove</Button>
      </div>
    );
  return <PropertyCard home={data.getProperty} />;
}

// The public catalog has no ID-list filter. Fetch only the visible bookmarks.
export default function SavedProperties({
  page,
  onPage,
}: {
  page: number;
  onPage: (n: number) => void;
}) {
  const { ids } = useSaved();
  const pages = Math.ceil(ids.length / 3);
  const current = Math.min(page, pages || 1);
  return (
    <section>
      <div className="heading">
        <h1>Saved properties ({ids.length})</h1>
        <Link href="/property">Show all</Link>
      </div>
      {!ids.length ? (
        <p>Tap the heart on a home to save it here.</p>
      ) : (
        <div className="grid">
          {ids.slice(3 * (current - 1), 3 * current).map((id) => (
            <SavedItem key={id} id={id} />
          ))}
        </div>
      )}
      {pages > 1 && (
        <Pagination
          page={current}
          count={pages}
          onChange={(_, n) => onPage(n)}
        />
      )}
    </section>
  );
}
