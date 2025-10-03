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
    const { messages } = body;

    if (!session?.user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (!clientOptions.apiKey) {
      return new NextResponse("OpenAI API key not configured", { status: 500 });
    }

    if (!messages) {
      return new NextResponse("Messages are required", { status: 400 });
    }

    const response = await client.responses.create({
      model: "gpt-3.5-turbo",
      instructions:
        "You are a code generator. You must answer only in markdown code snippets. Use code comments for explanations.",
      input: messages,
    });

    return NextResponse.json(response.output_text);
  } catch (error) {
    console.error("Error in POST /api/code:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
