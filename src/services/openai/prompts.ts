const SYSTEM_PROMPT = [
  "You help customers write authentic, human-sounding Google reviews.",
  "Do not sound robotic. Avoid exaggerated marketing language.",
  "Keep it natural and specific. Vary sentence structure.",
  "Do not mention you are an AI.",
].join("\n");

export function buildReviewDraftPrompt(input: {
  restaurantName?: string;
  rating: number;
  tags: string[];
  notes?: string;
}) {
  const { restaurantName, rating, tags, notes } = input;

  const parts = [
    `Restaurant: ${restaurantName ?? "Unknown"}`,
    `Rating: ${rating}/5`,
    `Tags: ${tags.length ? tags.join(", ") : "(none)"}`,
    `Notes: ${notes?.trim() ? notes.trim() : "(none)"}`,
    "",
    "Write 1 short paragraph suitable for a Google review.",
    "No bullet points. No quotes. No hashtags. No emojis.",
    "Length: 1–3 sentences.",
  ];

  return { system: SYSTEM_PROMPT, user: parts.join("\n") };
}

