import type { NextApiRequest, NextApiResponse } from "next";
import { buildSchema, graphql } from "graphql";
import { homes } from "@/libs/data";
import type { Inquiry } from "@/apollo/user/query";

export const config = { api: { bodyParser: { sizeLimit: "16kb" } } };
const schema = buildSchema(`
 enum SortField {createdAt propertyPrice propertyViews propertyLikes}
 enum Direction {ASC DESC}
 input PropertySearch {
  city:String type:String keyword:String min:Int max:Int beds:Int rooms:Int
  area:Int maxArea:Int year:Int rent:Boolean barter:Boolean ids:[Int!]
 }
 input PropertiesInquiry {
  page:Int! limit:Int! sort:SortField! direction:Direction! search:PropertySearch!
 }
 type Property {
  _id:Int! propertyTitle:String! propertyLocation:String! propertyAddress:String!
  propertyType:String! propertyPrice:Int! propertyBeds:Int! propertyBaths:Int!
  propertySquare:Int! propertyRooms:Int! builtYear:Int! propertyViews:Int!
  propertyLikes:Int! propertyRent:Boolean! propertyBarter:Boolean!
 }
 type Counter {total:Int!}
 type Properties { list:[Property!]! metaCounter:[Counter!]! }
 type Query {getProperties(input:PropertiesInquiry!):Properties!}
`);

function getProperties({ input }: { input: Inquiry }) {
  const { page, limit, search: s, sort, direction } = input;
  if (page < 1 || limit < 1 || limit > 50)
    throw new Error("Invalid page or limit");
  const matches = homes.filter(
    (h) =>
      (!s.ids || s.ids.includes(h.id)) &&
      (!s.city || s.city === h.city) &&
      (!s.type || s.type === h.type) &&
      (!s.keyword ||
        [h.name, h.city, h.district]
          .join(" ")
          .toLowerCase()
          .includes(s.keyword.trim().toLowerCase())) &&
      h.price >= (s.min ?? 0) &&
      h.price <= (s.max ?? Infinity) &&
      h.size >= (s.area ?? 0) &&
      h.size <= (s.maxArea ?? Infinity) &&
      h.rooms >= (s.rooms ?? 0) &&
      h.beds >= (s.beds ?? 0) &&
      h.year >= (s.year ?? 0) &&
      (!s.rent || h.rent) &&
      (!s.barter || h.barter),
  );
  // Demo records are numbered in insertion order.
  const key = (
    {
      createdAt: "id",
      propertyPrice: "price",
      propertyViews: "views",
      propertyLikes: "likes",
    } as const
  )[sort];
  matches.sort((a, b) => (a[key] - b[key]) * (direction === "ASC" ? 1 : -1));
  const list = matches.slice((page - 1) * limit, page * limit).map((h) => ({
    _id: h.id,
    propertyTitle: h.name,
    propertyLocation: h.city,
    propertyAddress: h.district,
    propertyType: h.type,
    propertyPrice: h.price,
    propertyBeds: h.beds,
    propertyBaths: h.baths,
    propertySquare: h.size,
    propertyRooms: h.rooms,
    builtYear: h.year,
    propertyViews: h.views,
    propertyLikes: h.likes,
    propertyRent: h.rent,
    propertyBarter: h.barter,
  }));
  return { list, metaCounter: [{ total: matches.length }] };
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ errors: [{ message: "Use POST" }] });
  }
  const { query, variables, operationName } = req.body ?? {};
  if (
    typeof query !== "string" ||
    (variables != null &&
      (typeof variables !== "object" || Array.isArray(variables)))
  ) {
    return res
      .status(400)
      .json({ errors: [{ message: "Invalid GraphQL request" }] });
  }
  const result = await graphql({
    schema,
    source: query,
    rootValue: { getProperties },
    variableValues: variables,
    operationName,
  });
  res.status(result.errors && !result.data ? 400 : 200).json(result);
}
