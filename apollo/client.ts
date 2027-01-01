import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

export function createClient() {
  return new ApolloClient({
    ssrMode: typeof window === "undefined",
    link: new HttpLink({ uri: "/api/graphql" }),
    cache: new InMemoryCache(),
  });
}
