import { auth } from "@/auth";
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

    if (!session?.user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (!prompt) {
      return new NextResponse("Prompt is required", { status: 400 });
    }

    const input = {
      prompt,
      prompt_optimizer: true,
    };

    const output = await replicate.run("minimax/video-01", { input });

    return NextResponse.json(
      "url" in output && typeof output.url === "function" ? output.url() : null
    );
  } catch (error) {
    console.error("Error in POST /api/video:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
