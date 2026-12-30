import Link from "next/link";
import { ArrowRight } from "lucide-react";
import withLayoutMain from "@/libs/components/layout/LayoutHome";
import Properties from "@/libs/components/Properties";
import { homes, agents, cities } from "@/libs/data";

function Home() {
  return (
    <>
      <section>
        <div className="heading">
          <h2>Popular properties</h2>
          <Link href="/property">
            View all <ArrowRight size={19} />
          </Link>
        </div>
        <Properties items={homes.slice(0, 3)} />
      </section>
      <section id="agents">
        <h2>Top agents</h2>
        <div className="grid">
          {agents.map((name, i) => (
            <Link
              className="panel"
              key={name}
              href={"/property?city=" + cities[i]}
            >
              <img src={"/" + (7 + i) + ".jpg"} alt="" />
              <div>
                <h3>{name}</h3>
                {cities[i]}
              </div>
              <ArrowRight />
            </Link>
          ))}
        </div>
      </section>
      <section>
        <h2>Top properties</h2>
        <Properties items={homes.slice(3)} />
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
