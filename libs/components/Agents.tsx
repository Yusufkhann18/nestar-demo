import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { agents, cities } from "@/libs/data";
export default function Agents() {
  return (
    <div className="grid">
      {agents.map((agent, i) => (
        <Link
          key={agent}
          className="panel"
          href={"/property?city=" + cities[i]}
        >
          <img src={"/" + (i + 7) + ".jpg"} alt="" />
          <div>
            <h3>{agent}</h3>
            {cities[i]} · View listings
          </div>
          <ArrowRight />
        </Link>
      ))}
    </div>
  );
}
