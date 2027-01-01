import Link from "next/link";
import { ArrowRight } from "lucide-react";
import withLayoutMain from "@/libs/components/layout/LayoutHome";
import PropertySlider from "@/libs/components/PropertySlider";
import Agents from "@/libs/components/Agents";
import Tour from "@/libs/components/Tour";
import { cities } from "@/libs/data";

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
        <Agents preview />
      </section>
      <section id="cities">
        <h2>Explore cities</h2>
        <div className="grid">
          {cities.slice(0, 3).map((city) => (
            <Link className="panel" key={city} href={"/property?city=" + city}>
              <img
                src={"/img/banner/cities/" + city.toUpperCase() + ".webp"}
                alt=""
              />
              <div>
                <h3>{city}</h3>View listings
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
