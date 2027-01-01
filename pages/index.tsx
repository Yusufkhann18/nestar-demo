import Link from "next/link";
import { ArrowRight } from "lucide-react";
import withLayoutMain from "@/libs/components/layout/LayoutHome";
import PropertySlider from "@/libs/components/PropertySlider";
import Agents from "@/libs/components/Agents";
import Tour from "@/libs/components/Tour";
import { homes } from "@/libs/data";

function Home() {
  return (
    <>
      <PropertySlider title="Trending properties" sort="createdAt" />
      <PropertySlider title="Popular properties" sort="propertyViews" />
      <Tour />
      <PropertySlider title="Top properties" sort="propertyLikes" />
      <section id="agents">
        <div className="heading">
          <h2>Top agents</h2>
          <Link href="/agent">
            All agents <ArrowRight size={18} />
          </Link>
        </div>
        <Agents />
      </section>
      <section id="events">
        <h2>Events</h2>
        <div className="grid">
          {homes.slice(0, 3).map((h) => (
            <Link
              className="panel"
              key={h.id}
              href={"/property/detail?id=" + h.id}
            >
              <img
                src={"/img/banner/cities/" + h.city.toUpperCase() + ".webp"}
                alt=""
              />
              <div>
                <h3>{h.city} open house</h3>Saturday · {10 + 2 * h.id}:00 KST
              </div>
              <ArrowRight />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
export default withLayoutMain(Home);
