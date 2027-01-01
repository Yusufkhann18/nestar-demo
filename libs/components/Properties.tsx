import Link from "next/link";
import { IconButton } from "@mui/material";
import { BedDouble, DoorOpen, Maximize, MapPin, Heart } from "lucide-react";
import { type Home, money, imageUrl, displayName } from "@/libs/data";
import { useSaved } from "@/libs/saved";

import { useState } from "react";
export function PropertyImage({ home }: { home: Home }) {
  const src = imageUrl(home.images[0]);
  const [failed, setFailed] = useState<string>();
  return src && failed !== src ? (
    <img src={src} alt={home.name} onError={() => setFailed(src)} />
  ) : (
    <div className="missing-photo">No photo available</div>
  );
}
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
        {h.district}, {displayName(h.city)}
      </div>
      <div className="facts">
        <BedDouble />
        {h.beds} beds <DoorOpen />
        {h.rooms} rooms <Maximize />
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
          <PropertyImage home={h} />
          <span>{displayName(h.type)}</span>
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
