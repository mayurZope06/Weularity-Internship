import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();
    console.log("Received email:", email);

    const apiKey = process.env.ABSTRACT_EMAIL_API_KEY;
    console.log("API Key loaded:", Boolean(apiKey));

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }
    if (!apiKey) {
      return NextResponse.json(
        { error: "Email API key is not configured" },
        { status: 500 }
      );
    }

    const url = new URL("https://emailvalidation.abstractapi.com/v1/");
    url.searchParams.append("api_key", apiKey);
    url.searchParams.append("email", email);

    console.log("Calling Abstract API:", url.toString());

    const response = await fetch(url.toString());
    const data = await response.json();

    console.log("External API response status:", response.status);
    console.log("External API response data:", data);

    if (!response.ok) {
      return NextResponse.json({ error: data }, { status: response.status });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Error in API route:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
