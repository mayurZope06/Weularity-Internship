import { notFound } from "next/navigation";
import { getSeoPage } from "../lib/getSeoPage";
import { generateSchema } from "../lib/generateSchema";
import { extractHeadings } from "../lib/extractHeadings";
import { addHeadingIds } from "../lib/addHeadingIds";
import TableOfContents from "../components/TableOfContents";
import Link from "next/link";

export async function generateMetadata({ params }) {
  // Wait for params first
  const { slug } = await params; // ✅ Fixed here too

  // Then fetch your SEO page
  const page = getSeoPage(slug); // or await if getSeoPage is async

  if (!page) return {};

  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: {
      canonical: `https://weularity.com/seo/${page.slug}`,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: `https://weularity.com/seo/${page.slug}`,
      siteName: "Weularity",
      type: "website",
    },
  };
}

export default async function SEOPage({ params }) {
  const { slug } = await params; // ✅ Fixed: Added await
  const page = getSeoPage(slug); // synchronous local lookup

  if (!page) return notFound();

  const schema = generateSchema({
    title: page.title,
    description: page.description,
    url: `https://weularity.com/seo/${page.slug}`,
  });

  const headings = extractHeadings(page.content);
  const htmlWithIds = addHeadingIds(page.content, headings);

  return (
    <main className="max-w-5xl mx-auto px-6 py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <nav className="text-sm text-gray-600 mb-4">
        <Link href="/" className="hover:underline">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/seo" className="hover:underline">
          SEO Pages
        </Link>{" "}
        / <span className="text-black">{page.heading}</span>
      </nav>

      <header className="mb-8">
        <h1 className="text-4xl font-bold">{page.heading}</h1>
        <p className="text-lg text-gray-700 mt-2 max-w-3xl">
          {page.description}
        </p>
      </header>

      <TableOfContents headings={headings} />

      <article
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: htmlWithIds }}
      />

      <div className="mt-16 p-8 bg-white rounded-2xl border border-[#A5A5A5] text-center">
        <h2 className="text-2xl text-black font-semibold mb-3">
          Want a High-Quality Website for Your Business?
        </h2>
        <p className="text-gray-700 mb-6">
          Get a modern, fast and SEO-optimized website built by Weularity.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-black text-white px-6 py-3 rounded-xl hover:bg-white hover:border border border-black hover:text-black transition"
        >
          Contact Us Now
        </Link>
      </div>
    </main>
  );
}
