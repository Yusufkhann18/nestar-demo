import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import Link from "next/link";

export const getServerSideProps = (async ({ params }) => {
  const slug = params?.slug;
  return { props: { slug: Array.isArray(slug) ? slug : [] } };
}) satisfies GetServerSideProps<{ slug: string[] }>;

export default function DocsPage({
  slug,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <main className="wrap">
      <section>
        <h1>Docs</h1>
        <p>URL parts: {slug.join(" / ")}</p>
        <Link href="/">← Nestar</Link>
      </section>
    </main>
  );
}
