import { useQuery } from "@apollo/client/react";
import { Alert, Button, Skeleton } from "@mui/material";
import { GET_PROPERTIES, type Inquiry } from "@/apollo/user/query";
import type { Home } from "@/libs/data";
import type { ReactNode } from "react";

export default function Catalog({
  input,
  children,
}: {
  input: Inquiry;
  children: (items: Home[], total: number) => ReactNode;
}) {
  const { data, loading, error, refetch } = useQuery(GET_PROPERTIES, {
    variables: { input },
    ssr: false,
    fetchPolicy: "network-only",
    nextFetchPolicy: "cache-first",
  });
  if (loading || (!data && !error))
    return (
      <div
        className="grid loading"
        role="status"
        aria-label="Loading properties"
      >
        {[1, 2, 3].map((id) => (
          <Skeleton key={id} variant="rounded" height={260} />
        ))}
      </div>
    );
  if (error || !data)
    return (
      <Alert
        severity="error"
        action={
          <Button onClick={() => void refetch().catch(() => {})}>Retry</Button>
        }
      >
        Couldn’t load properties.
      </Alert>
    );
  return children(
    data.getProperties.list,
    data.getProperties.metaCounter?.[0]?.total ?? 0,
  );
}
