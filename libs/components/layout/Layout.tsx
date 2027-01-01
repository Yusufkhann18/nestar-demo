import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { Button, IconButton, Stack, Container } from "@mui/material";
import { Heart, Menu, X } from "lucide-react";
import { useState, type ComponentType } from "react";
import { useSaved } from "@/libs/saved";
import Search from "../Search";

const links = [
  ["Home", "/"],
  ["Properties", "/property"],
  ["Agents", "/agent"],
  ["Community", "/community"],
  ["Cities", "/#cities"],
  ["Help", "/cs"],
];
function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, asPath } = useRouter();
  const { ids } = useSaved();
  return (
    <header>
      <Link className="brand" href="/">
        <img width="35" height="35" src="/img/logo/logoText.svg" alt="" />
        Nestar
      </Link>
      <nav className={open ? "open" : ""}>
        {links.map(([label, url]) => (
          <Link
            key={url}
            onClick={() => setOpen(false)}
            href={url}
            aria-current={
              (asPath.includes("#") ? asPath : pathname) === url
                ? "page"
                : undefined
            }
          >
            {label}
          </Link>
        ))}
      </nav>
      <Button
        component={Link}
        href="/property?saved=1"
        variant="outlined"
        startIcon={<Heart size={18} />}
      >
        Saved{ids.length ? " (" + ids.length + ")" : ""}
      </Button>
      <IconButton
        sx={{ display: { md: "none" } }}
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </IconButton>
    </header>
  );
}

export function withLayout(home: boolean) {
  return function wrap<P extends object>(Page: ComponentType<P>) {
    return function Layout(props: P) {
      return (
        <Stack id="pc-wrap" sx={{ minHeight: "100vh" }}>
          <Head>
            <title>Nestar | Homes in South Korea</title>
          </Head>
          <Container maxWidth={false} disableGutters className="wrap">
            <Header />
            {home && (
              <section className="hero">
                <h1>Find your home in Korea</h1>
                <p>Explore apartments, villas and lofts across South Korea.</p>
                <Search />
              </section>
            )}
            <main id="main">
              <Page {...props} />
            </main>
            <footer>
              <strong>© Nestar</strong>
              <Link href="/cs">Help center</Link>
              <Link href="/docs/nextjs/layout">Docs</Link>
              <Link href="/community">Community</Link>
            </footer>
          </Container>
        </Stack>
      );
    };
  };
}
