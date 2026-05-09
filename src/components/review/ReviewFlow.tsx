"use client";

import * as React from "react";

import type { RestaurantConfig } from "@/services/restaurants/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const DEFAULT_TAGS = [
  "Great food",
  "Fast service",
  "Nice ambience",
  "Friendly staff",
  "Affordable",
  "Hygienic",
];

type GenerateResponse =
  | { ok: true; draft: string }
  | { ok: false; error: string };

export function ReviewFlow({ restaurant }: { restaurant: RestaurantConfig }) {
  const [rating, setRating] = React.useState<number | null>(null);
  const [tags, setTags] = React.useState<string[]>([]);
  const [notes, setNotes] = React.useState("");
  const [privateFeedback, setPrivateFeedback] = React.useState("");
  const [draft, setDraft] = React.useState("");
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const isLowRating = (rating ?? 0) > 0 && (rating ?? 0) <= 3;

  function toggleTag(tag: string) {
    setTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  }

  async function generateDraft() {
    if (!rating) {
      setError("Please select a rating first.");
      return;
    }
    setError(null);
    setIsGenerating(true);
    try {
      const res = await fetch("/api/generate-review", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          rating,
          tags,
          notes,
          restaurantName: restaurant.name,
        }),
      });

      const data = (await res.json()) as GenerateResponse;
      if (!res.ok || !data.ok) {
        setError(!data.ok ? data.error : "Failed to generate a draft.");
        return;
      }
      setDraft(data.draft);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setIsGenerating(false);
    }
  }

  async function copyDraft() {
    if (!draft) return;
    await navigator.clipboard.writeText(draft);
  }

  return (
    <Card className="w-full max-w-xl shadow-sm">
      <CardHeader>
        <CardTitle>Share your experience</CardTitle>
        <CardDescription>{restaurant.name}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <div className="text-sm font-medium">Rating</div>
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <Button
                key={n}
                type="button"
                variant={rating === n ? "default" : "outline"}
                onClick={() => setRating(n)}
                className="min-w-16"
              >
                {n}★
              </Button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="text-sm font-medium">Quick tags</div>
          <div className="flex flex-wrap gap-2">
            {DEFAULT_TAGS.map((tag) => {
              const selected = tags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className="cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
                  aria-pressed={selected}
                >
                  <Badge
                    variant={selected ? "default" : "outline"}
                    className="transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    {tag}
                  </Badge>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="text-sm font-medium">Anything specific?</div>
          <Input
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Optional details (e.g., dish, staff name, occasion)"
          />
        </div>

        {isLowRating ? (
          <div className="flex flex-col gap-2">
            <div className="text-sm font-medium">Private feedback (optional)</div>
            <Textarea
              value={privateFeedback}
              onChange={(e) => setPrivateFeedback(e.target.value)}
              placeholder="Tell us what went wrong so we can improve."
            />
          </div>
        ) : null}

        <div className="flex flex-col gap-2">
          <div className="text-sm font-medium">Draft review</div>
          <Textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Generate a natural review draft, then tweak if you want."
            className="min-h-28"
          />
          {error ? <div className="text-sm text-destructive">{error}</div> : null}
          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" onClick={generateDraft} disabled={isGenerating}>
              {isGenerating ? "Generating..." : "Generate draft"}
            </Button>
            <Button type="button" variant="outline" onClick={copyDraft} disabled={!draft}>
              Copy
            </Button>
            <Button asChild type="button" variant="secondary" disabled={!rating}>
              <a href={restaurant.googleReviewUrl} target="_blank" rel="noreferrer">
                Open Google
              </a>
            </Button>
          </div>
        </div>
      </CardContent>
      <CardFooter className="justify-between gap-3 text-xs text-muted-foreground">
        <div>We help you write—posting is always your choice.</div>
        <div>{rating ? `Rating: ${rating}/5` : "No rating yet"}</div>
      </CardFooter>
    </Card>
  );
}

