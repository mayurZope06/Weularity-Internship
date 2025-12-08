import { NextResponse } from "next/server";

export async function GET() {
  const sitemapUrl = "https://weularity.com/sitemap.xml";

  const googlePing = `https://www.google.com/ping?sitemap=${sitemapUrl}`;
  const bingPing = `https://www.bing.com/ping?sitemap=${sitemapUrl}`;

  try {
    const [googleRes, bingRes] = await Promise.all([
      fetch(googlePing),
      fetch(bingPing),
    ]);

    return NextResponse.json({
      status: "ok",
      message: "Sitemap ping sent to Google & Bing.",
      google: googleRes.status,
      bing: bingRes.status,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to ping search engines", details: error.message },
      { status: 500 }
    );
  }
}
