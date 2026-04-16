"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { useAppState } from "@/components/app-state-provider";
import { useAuthModal } from "@/components/auth-modal-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function MessagesPage() {
  const searchParams = useSearchParams();
  const listingId = searchParams.get("listing");
  const scheduleMode = searchParams.get("schedule") === "true";
  const { user, listings } = useAppState();
  const { openSignIn } = useAuthModal();
  const [messages, setMessages] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [unread, setUnread] = useState(1);

  const listing = listings.find((item) => item.id === listingId);
  const openingMessage = listing
    ? `Hi, I'm interested in your apartment on ${listing.neighborhood}, ${listing.lga}. Is it still available?`
    : "Hi, I'm interested in your listing. Is it still available?";

  if (!user) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Card>
          <CardContent className="p-6 space-y-3">
            <p className="font-semibold">Please sign in to access in-app chat.</p>
            <Button onClick={openSignIn}>Sign In</Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            In-App Chat
            {unread > 0 ? <span className="rounded-full bg-destructive px-2 py-0.5 text-xs text-white">{unread}</span> : null}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Conversation tied to listing: {listing?.title ?? "General inquiry"}.
          </p>
          {scheduleMode ? (
            <p className="rounded-md bg-accent/10 p-2 text-sm text-accent">
              Schedule a viewing: propose your preferred date/time and the agent can confirm.
            </p>
          ) : null}
          <div className="rounded-md border p-3 text-sm text-muted-foreground">{openingMessage}</div>
          {messages.map((message, index) => (
            <div key={`${message}-${index}`} className="rounded-md border p-3 text-sm">
              {message}
            </div>
          ))}
          <div className="flex flex-col gap-2 md:flex-row">
            <Input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type your message..." />
            <Button
              onClick={() => {
                if (!draft.trim()) return;
                setMessages((current) => [...current, draft]);
                setDraft("");
                setUnread(0);
              }}
            >
              Send
            </Button>
            <Button asChild variant="outline">
              <a href={listing ? `https://wa.me/${listing.contactWhatsapp}` : "https://wa.me"} target="_blank" rel="noreferrer">
                WhatsApp Fallback
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
