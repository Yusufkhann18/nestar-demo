export const cities = [
  "Seoul",
  "Busan",
  "Incheon",
  "Daegu",
  "Gyeongju",
  "Gwangju",
  "Chonju",
  "Daejon",
  "Jeonju",
  "Daejeon",
  "Jeju",
];
export const propertyTypes = ["Apartment", "Villa", "House"];
export const money = (price: number) => "$" + price.toLocaleString("en-US");
export const displayName = (name: string) =>
  name.slice(0, 1) + name.slice(1).toLowerCase();

export function imageUrl(path?: string) {
  if (!path) return undefined;
  if (/^https?:\/\//i.test(path)) return path;
  const relative = path.replaceAll("\\", "/").replace(/^\/+/, "");
  if (!relative.startsWith("uploads/") || relative.includes(".."))
    return undefined;
  return "/" + relative;
}

export interface Home {
  id: string;
  name: string;
  city: string;
  district: string;
  type: string;
  price: number;
  beds: number;
  rooms: number;
  size: number;
  views: number;
  likes: number;
  images: string[];
  description: string | null;
  constructedAt: string | null;
  rent: boolean;
  barter: boolean;
  owner: { memberNick: string } | null;
}
