import { auth } from "@/auth";
import { NextRequest, NextResponse } from "next/server";
import OpenAI, { ClientOptions } from "openai";

const clientOptions: ClientOptions = {
  apiKey: process.env.OPENAI_API_KEY,
};
const client = new OpenAI(clientOptions);

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    const body = await req.json();
    const { prompt, amount = "1", resolution = "512x512" } = body;

    if (!session?.user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (!clientOptions.apiKey) {
      return new NextResponse("OpenAI API key not configured", { status: 500 });
    }

    if (!prompt) {
      return new NextResponse("Prompt is required", { status: 400 });
    }

    const response = await client.images.generate({
      model: "dall-e-2",
      prompt,
      size: resolution,
      n: parseInt(amount, 10),
    });
    return NextResponse.json(response.data);
  } catch (error) {
    console.error("Error in POST /api/image:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
