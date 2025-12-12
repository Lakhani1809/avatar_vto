import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { runAvatarGeneration } from "@/avatar-engine/services/geminiClient";
import { saveAvatar } from "@/avatar-engine/services/fileStorage";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("image");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { success: false, message: "Image file is required" },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const inputBuffer = Buffer.from(arrayBuffer);

    const generatedBuffer = await runAvatarGeneration(inputBuffer);
    const userId = crypto.randomUUID();
    const avatarUrl = await saveAvatar(userId, generatedBuffer);

    return NextResponse.json({ success: true, avatarUrl });
  } catch (error) {
    console.error("Avatar generation failed", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}

