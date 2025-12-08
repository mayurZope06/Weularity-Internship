import { NextResponse } from "next/server";

export async function GET() {
  const baseUrl = "https://weularity.com";

  // Example blog data – replace with your dynamic blogs
  const blogPosts = [
    {
      title: "How to Grow Your Business with Digital Marketing",
      slug: "grow-your-business-with-digital-marketing",
      description: "Learn the latest digital marketing strategies...",
      date: "2025-01-10",
    },
    {
      title: "Why Every Startup Needs a Website",
      slug: "startup-needs-website",
      description: "Startups must build trust online. Here's why...",
      date: "2025-02-01",
    },
  ];

  const rssItems = blogPosts
    .map((post) => {
      return `
        <item>
          <title>${post.title}</title>
          <link>${baseUrl}/blogs/${post.slug}</link>
          <guid>${baseUrl}/blogs/${post.slug}</guid>
          <description><![CDATA[${post.description}]]></description>
          <pubDate>${new Date(post.date).toUTCString()}</pubDate>
        </item>
      `;
    })
    .join("");

  const rssFeed = `
    <rss version="2.0">
      <channel>
        <title>Weularity Blog</title>
        <link>${baseUrl}</link>
        <description>Latest updates and insights from Weularity</description>
        <language>en-us</language>
        <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
        ${rssItems}
      </channel>
    </rss>
  `;

  return new NextResponse(rssFeed, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
