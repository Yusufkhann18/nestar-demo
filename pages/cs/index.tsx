import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import Link from "next/link";
function Help() {
  return (
    <section className="help">
      <h1>Help center</h1>
      <details open>
        <summary>How do I narrow my search?</summary>
        <p>
          Choose a city, property type and price on the{" "}
          <Link href="/property">properties page</Link>. Open Advanced filters
          to set the size, building year or number of bedrooms.
        </p>
      </details>
      <details>
        <summary>Where are my saved homes?</summary>
        <p>
          Tap a heart to add or remove a listing. Your{" "}
          <Link href="/property?saved=1">saved homes</Link> stay in this
          browser.
        </p>
      </details>
      <details>
        <summary>When can I visit a property?</summary>
        <p>
          See the <Link href="/#events">open house schedule</Link> for Saturday
          visits. All times are in Korea Standard Time.
        </p>
      </details>
    </section>
  );
}
export default withLayoutBasic(Help);
