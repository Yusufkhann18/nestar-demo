import { gql, type TypedDocumentNode } from "@apollo/client";
import type { Home } from "@/libs/data";

type Range = { start: number; end: number };
export interface SearchInput {
  memberId?: string;
  locationList?: string[];
  typeList?: string[];
  text?: string;
  bedsList?: number[];
  roomsList?: number[];
  options?: string[];
  pricesRange?: Range;
  squaresRange?: Range;
  periodsRange?: { start: string; end: string };
}
export interface Inquiry {
  page: number;
  limit: number;
  sort: "createdAt" | "propertyPrice" | "propertyViews" | "propertyLikes";
  direction: "ASC" | "DESC";
  search: SearchInput;
}
type Result = {
  getProperties: {
    list: Home[];
    metaCounter: { total: number | null }[] | null;
  };
};

const fields = gql`
  fragment Listing on Property {
    id: _id
    name: propertyTitle
    city: propertyLocation
    district: propertyAddress
    type: propertyType
    price: propertyPrice
    beds: propertyBeds
    size: propertySquare
    rooms: propertyRooms
    views: propertyViews
    likes: propertyLikes
    rent: propertyRent
    barter: propertyBarter
    images: propertyImages
    description: propertyDesc
    constructedAt
    owner: memberData {
      memberNick
    }
  }
`;
export const GET_PROPERTIES: TypedDocumentNode<Result, { input: Inquiry }> =
  gql`
    query GetProperties($input: PropertiesInquiry!) {
      getProperties(input: $input) {
        list {
          ...Listing
        }
        metaCounter {
          total
        }
      }
    }
    ${fields}
  `;
export const GET_PROPERTY: TypedDocumentNode<
  { getProperty: Home },
  { id: string }
> = gql`
  query GetProperty($id: String!) {
    getProperty(propertyId: $id) {
      ...Listing
    }
  }
  ${fields}
`;

type Agent = {
  id: string;
  memberNick: string;
  memberFullName: string | null;
  memberImage: string;
};
export const GET_AGENTS: TypedDocumentNode<
  {
    getAgents: {
      list: Agent[];
      metaCounter: { total: number | null }[] | null;
    };
  },
  { page: number; limit: number }
> = gql`
  query GetAgents($page: Int!, $limit: Int!) {
    getAgents(
      input: {
        page: $page
        limit: $limit
        sort: "memberRank"
        direction: DESC
        search: {}
      }
    ) {
      list {
        id: _id
        memberNick
        memberFullName
        memberImage
      }
      metaCounter {
        total
      }
    }
  }
`;
