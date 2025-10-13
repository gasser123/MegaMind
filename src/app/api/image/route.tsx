import { auth } from "@/auth";
import { checkApiLimit, increaseApiLimit } from "@/lib/api-limit";
import { checkSubscription } from "@/lib/subscription/subscription";
import { prisma } from "@/prisma";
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

    if (!session?.user || !session.user.email) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (!clientOptions.apiKey) {
      return new NextResponse("OpenAI API key not configured", { status: 500 });
    }

    if (!prompt) {
      return new NextResponse("Prompt is required", { status: 400 });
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
    const response = await client.images.generate({
      model: "dall-e-2",
      prompt,
      size: resolution,
      n: parseInt(amount, 10),
    });

    if (!isPro) {
      await increaseApiLimit(user.id);
    }
    return NextResponse.json(response.data);
  } catch (error) {
    console.error("Error in POST /api/image:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
