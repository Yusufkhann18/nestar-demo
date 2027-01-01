import { gql, type TypedDocumentNode } from "@apollo/client";
import type { Home } from "@/libs/data";

export interface SearchInput {
  city?: string;
  type?: string;
  keyword?: string;
  min?: number;
  max?: number;
  beds?: number;
  rooms?: number;
  area?: number;
  maxArea?: number;
  year?: number;
  rent?: boolean;
  barter?: boolean;
  ids?: number[];
}
export interface Inquiry {
  page: number;
  limit: number;
  sort: "createdAt" | "propertyPrice" | "propertyViews" | "propertyLikes";
  direction: "ASC" | "DESC";
  search: SearchInput;
}
type Result = {
  getProperties: { list: Home[]; metaCounter: { total: number }[] };
};

// Aliases keep the card component independent of GraphQL field names.
export const GET_PROPERTIES: TypedDocumentNode<Result, { input: Inquiry }> =
  gql`
    query GetProperties($input: PropertiesInquiry!) {
      getProperties(input: $input) {
        list {
          id: _id
          name: propertyTitle
          city: propertyLocation
          district: propertyAddress
          type: propertyType
          price: propertyPrice
          beds: propertyBeds
          baths: propertyBaths
          size: propertySquare
          rooms: propertyRooms
          year: builtYear
          views: propertyViews
          likes: propertyLikes
          rent: propertyRent
          barter: propertyBarter
        }
        metaCounter {
          total
        }
      }
    }
  `;
