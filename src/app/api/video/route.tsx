import { auth } from "@/auth";
import { checkApiLimit, increaseApiLimit } from "@/lib/api-limit";
import { checkSubscription } from "@/lib/subscription/subscription";
import { prisma } from "@/prisma";
import { NextRequest, NextResponse } from "next/server";
import Replicate from "replicate";

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    const body = await req.json();
    const { prompt } = body;

    if (!session?.user || !session.user.email) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (!prompt) {
      return new NextResponse("Prompt is required", { status: 400 });
    }

    const input = {
      prompt,
      prompt_optimizer: true,
    };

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
    const output = await replicate.run("minimax/video-01", { input });
    if (!isPro) {
      await increaseApiLimit(user.id);
    }
    return NextResponse.json(
      "url" in output && typeof output.url === "function" ? output.url() : null
    );
  } catch (error) {
    console.error("Error in POST /api/video:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
