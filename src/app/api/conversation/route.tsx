import { auth } from "@/auth";
import { NextRequest, NextResponse } from "next/server";
import OpenAI, { ClientOptions } from "openai";
import { increaseApiLimit, checkApiLimit } from "@/lib/api-limit";
import { prisma } from "@/prisma";
import { checkSubscription } from "@/lib/subscription/subscription";
const clientOptions: ClientOptions = {
  apiKey: process.env.OPENAI_API_KEY,
};
const client = new OpenAI(clientOptions);

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    const body = await req.json();
    const { messages } = body;

    if (!session?.user || !session.user.email) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (!clientOptions.apiKey) {
      return new NextResponse("OpenAI API key not configured", { status: 500 });
    }

    if (!messages) {
      return new NextResponse("Messages are required", { status: 400 });
    }
    const user = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
    });

    if (!user) {
      return new NextResponse("User not found", { status: 401 });
    }
    const freeTrial = await checkApiLimit(user.id);
    const isPro = await checkSubscription(user.id);
    if (!freeTrial && !isPro) {
      return new NextResponse("Free trial has expired", { status: 403 });
    }
    const response = await client.responses.create({
      model: "gpt-3.5-turbo",
      input: messages,
    });

    if (!isPro) {
      await increaseApiLimit(user.id);
    }

    return NextResponse.json(response.output_text);
  } catch (error) {
    console.error("Error in POST /api/conversation:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
