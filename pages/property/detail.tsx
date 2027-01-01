import Link from "next/link";
import Head from "next/head";
import { useRouter } from "next/router";
import { useQuery } from "@apollo/client/react";
import { Alert, Button, Skeleton } from "@mui/material";
import { GET_PROPERTY } from "@/apollo/user/query";
import { Info, Save, PropertyImage } from "@/libs/components/Properties";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";

function PropertyDetail() {
  const { query, isReady } = useRouter();
  const id = typeof query.id === "string" ? query.id : "";
  const valid = /^[a-f\d]{24}$/i.test(id);
  const { data, loading, error, refetch } = useQuery(GET_PROPERTY, {
    variables: { id },
    skip: !valid,
    ssr: false,
    fetchPolicy: "network-only",
  });
  const home = data?.getProperty;
  return (
    <section className="detail">
      <Head>
        <title>{home?.name ?? "Property detail"} | Nestar</title>
      </Head>
      <Link href="/property">← All properties</Link>
      {!isReady || loading ? (
        <Skeleton height={360} />
      ) : !valid ? (
        <h1>Property not found</h1>
      ) : error || !home ? (
        <Alert
          severity="warning"
          action={
            <Button onClick={() => void refetch().catch(() => {})}>
              Retry
            </Button>
          }
        >
          This listing could not be loaded.
        </Alert>
      ) : (
        <>
          <PropertyImage home={home} />
          <Save home={home} />
          <Info home={home} />
          <p>
            {home.constructedAt &&
              "Built in " + home.constructedAt.slice(0, 4) + " · "}
            {home.views} views · {home.likes} likes
          </p>
          {home.owner && <p>Listed by {home.owner.memberNick}</p>}
          {home.description && <p>{home.description}</p>}
        </>
      )}
    </section>
  );
}
export default withLayoutBasic(PropertyDetail);
