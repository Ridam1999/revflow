import { NextResponse } from "next/server";

import { getOpenAIClient } from "@/services/openai/client";
import { buildReviewDraftPrompt } from "@/services/openai/prompts";

type RequestBody = {
  rating: number;
  tags?: string[];
  notes?: string;
  restaurantName?: string;
};

export async function POST(req: Request) {
  let body: RequestBody;
  try {
    body = (await req.json()) as RequestBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const rating = Number(body.rating);
  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    return NextResponse.json(
      { ok: false, error: "rating must be a number between 1 and 5." },
      { status: 400 }
    );
  }

  const tags = Array.isArray(body.tags) ? body.tags.filter((t) => typeof t === "string") : [];
  const notes = typeof body.notes === "string" ? body.notes : undefined;
  const restaurantName =
    typeof body.restaurantName === "string" ? body.restaurantName : undefined;

  try {
    const { system, user } = buildReviewDraftPrompt({ restaurantName, rating, tags, notes });
    const client = getOpenAIClient();

    const completion = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      temperature: 0.8,
    });

    const draft = completion.choices[0]?.message?.content?.trim();
    if (!draft) {
      return NextResponse.json(
        { ok: false, error: "No draft was generated." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, draft });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed to generate review.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

