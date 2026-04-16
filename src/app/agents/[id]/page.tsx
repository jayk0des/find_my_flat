"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { BadgeCheck, Star } from "lucide-react";

import { useAppState } from "@/components/app-state-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { agents } from "@/lib/mock-data";

export default function AgentPage() {
  const params = useParams<{ id: string }>();
  const { listings, reviews } = useAppState();
  const agent = agents.find((item) => item.id === params.id);

  if (!agent) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <p>Agent not found.</p>
      </main>
    );
  }

  const activeListings = listings.filter((listing) => listing.agentId === agent.id && listing.status === "LIVE");
  const agentReviews = reviews.filter((review) => review.agentId === agent.id);
  const avgRating = agentReviews.length
    ? (agentReviews.reduce((sum, review) => sum + review.rating, 0) / agentReviews.length).toFixed(1)
    : agent.rating.toFixed(1);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 py-10">
      <Card>
        <CardContent className="flex flex-col gap-4 p-6 md:flex-row md:items-center">
          <Avatar className="h-24 w-24">
            <AvatarImage src={agent.avatar} alt={agent.name} />
            <AvatarFallback>{agent.name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">{agent.name}</h1>
            <div className="flex flex-wrap items-center gap-2">
              {agent.verified ? (
                <Badge className="inline-flex items-center gap-1">
                  <BadgeCheck className="h-3 w-3" /> Verified ID
                </Badge>
              ) : null}
              <Badge variant="secondary" className="inline-flex items-center gap-1">
                <Star className="h-3 w-3" />
                {avgRating} ({agentReviews.length || agent.totalReviews} reviews)
              </Badge>
            </div>
            <p className="text-muted-foreground">{agent.bio}</p>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Member Since</CardTitle>
          </CardHeader>
          <CardContent>{new Date(agent.memberSince).toLocaleDateString()}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Active Listings</CardTitle>
          </CardHeader>
          <CardContent>{activeListings.length}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Contact</CardTitle>
          </CardHeader>
          <CardContent>{agent.phone}</CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Live Listings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {activeListings.length === 0 ? <p className="text-sm text-muted-foreground">No live listings.</p> : null}
          {activeListings.map((listing) => (
            <Link key={listing.id} href={`/start?listing=${listing.id}`} className="block rounded-md border p-3 hover:bg-muted/50">
              <p className="font-medium">{listing.title}</p>
              <p className="text-sm text-muted-foreground">
                ₦{listing.pricePerYear.toLocaleString("en-NG")} • Expires {new Date(listing.expiresAt).toLocaleDateString()}
              </p>
            </Link>
          ))}
        </CardContent>
      </Card>
    </main>
  );
}
