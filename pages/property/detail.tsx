import Link from "next/link";
import Head from "next/head";
import { useRouter } from "next/router";
import { homes, agents, cities } from "@/libs/data";
import { Info, Save } from "@/libs/components/Properties";

import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
function PropertyDetail() {
  const { query } = useRouter();
  const home = homes.find((h) => h.id === Number(query.id ?? 1));
  return (
    <>
      <section className="detail">
        <Head>
          <title>{home?.name ?? "Property detail"} | Nestar</title>
        </Head>
        <Link href="/property">← All properties</Link>
        {home ? (
          <>
            <img src={"/" + home.id + ".jpg"} alt={home.name} />
            <Save home={home} />
            <Info home={home} />
            <p>
              Built in {home.year} · {home.rooms} rooms · {home.views} views ·{" "}
              {home.likes} likes
            </p>
            <p>
              {home.type} · Listed by {agents[cities.indexOf(home.city)]}
            </p>
            <p>
              Open house every Saturday at {10 + 2 * (((home.id - 1) % 3) + 1)}
              :00 KST
            </p>
          </>
        ) : (
          <h1>Property not found</h1>
        )}
      </section>
    </>
  );
}
export default withLayoutBasic(PropertyDetail);
