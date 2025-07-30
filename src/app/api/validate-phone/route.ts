import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { phone, country } = await request.json();

    if (!phone) {
      return NextResponse.json(
        { error: "Phone number is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.ABSTRACT_PHONE_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Phone API key is not configured" },
        { status: 500 }
      );
    }

    // Compose the Abstract API phone validation URL
    const url = new URL("https://phonevalidation.abstractapi.com/v1/");
    url.searchParams.append("api_key", apiKey);
    url.searchParams.append("phone", phone);

    // Optionally pass country param if provided
    if (country) {
      url.searchParams.append("country", country);
    }

    const response = await fetch(url.toString());
    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json({ error: data }, { status: response.status });
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
