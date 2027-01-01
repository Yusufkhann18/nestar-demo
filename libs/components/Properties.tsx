import Link from "next/link";
import { IconButton } from "@mui/material";
import { BedDouble, Bath, Maximize, MapPin, Heart } from "lucide-react";
import { type Home, money } from "@/libs/data";
import { useSaved } from "@/libs/saved";

export function Save({ home }: { home: Home }) {
  const { ids, toggle } = useSaved();
  const saved = ids.includes(home.id);
  return (
    <IconButton
      aria-label={"Save " + home.name}
      aria-pressed={saved}
      onClick={() => toggle(home.id)}
      sx={{
        background: "white",
        color: saved ? "#d23c54" : "#172721",
        "&:hover": { background: "#eff6f3" },
      }}
    >
      <Heart size={19} fill={saved ? "currentColor" : "none"} />
    </IconButton>
  );
}
export function Info({ home: h }: { home: Home }) {
  return (
    <>
      <strong className="price">{money(h.price)}</strong>
      <h3>{h.name}</h3>
      <div className="location">
        <MapPin size={16} />
        {h.district}, {h.city}
      </div>
      <div className="facts">
        <BedDouble />
        {h.beds} beds <Bath />
        {h.baths} baths <Maximize />
        {h.size} m²
      </div>
    </>
  );
}
export function PropertyCard({ home: h }: { home: Home }) {
  return (
    <article>
      <Link href={"/property/detail?id=" + h.id}>
        <div className="photo">
          <img src={"/" + h.id + ".jpg"} alt={h.name} />
          <span>{h.type}</span>
        </div>
        <Info home={h} />
        <div className="stats">
          {h.views} views · {h.likes} likes{h.rent ? " · Rent available" : ""}
          {h.barter ? " · Barter" : ""}
        </div>
      </Link>
      <Save home={h} />
    </article>
  );
}
export default function Properties({ items }: { items: Home[] }) {
  return (
    <div className="grid">
      {items.map((h) => (
        <PropertyCard key={h.id} home={h} />
      ))}
    </div>
  );
}
