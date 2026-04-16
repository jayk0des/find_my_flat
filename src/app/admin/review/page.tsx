"use client";

import { useMemo, useState } from "react";

import { useAppState } from "@/components/app-state-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { ListingStatus } from "@/lib/mock-data";
import { listings } from "@/lib/mock-data";

type ReviewItem = (typeof listings)[number] & {
  rejectionReason?: string;
};

const benchmarkByType: Record<string, number> = {
  "Self Contain": 1200000,
  "1 Bedroom Flat": 1800000,
  "2 Bedroom Flat": 3200000,
  Duplex: 5000000
};

export default function AdminReviewPage() {
  const { reports } = useAppState();
  const [reviewListings, setReviewListings] = useState<ReviewItem[]>(listings);
  const [reasonById, setReasonById] = useState<Record<string, string>>({});
  const [followUpFlags, setFollowUpFlags] = useState<string[]>([]);

  const updateStatus = (id: string, status: ListingStatus, rejectionReason?: string) => {
    setReviewListings((current) => current.map((item) => (item.id === id ? { ...item, status, rejectionReason } : item)));
  };

  const underReview = useMemo(() => reviewListings.filter((listing) => listing.status === "UNDER_REVIEW"), [reviewListings]);

  const getModerationFlags = (listing: ReviewItem) => {
    const flags: string[] = [];
    const benchmark = benchmarkByType[listing.apartmentType] ?? 2500000;
    if (listing.pricePerYear < benchmark * 0.45) flags.push("Suspiciously below market rate");
    const duplicate = reviewListings.find(
      (item) =>
        item.id !== listing.id &&
        item.title.trim().toLowerCase() === listing.title.trim().toLowerCase() &&
        item.neighborhood.trim().toLowerCase() === listing.neighborhood.trim().toLowerCase()
    );
    if (duplicate) flags.push("Possible duplicate listing");
    if (["fake", "test", "unknown"].some((term) => listing.neighborhood.toLowerCase().includes(term))) {
      flags.push("Possible fake address");
    }
    return flags;
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 py-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Admin Moderation Dashboard</h1>
        <p className="text-muted-foreground">
          Review queue for new listings. Approve, reject with reason, or flag for follow-up.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Total Listings</CardTitle>
          </CardHeader>
          <CardContent>{reviewListings.length}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Under Review</CardTitle>
          </CardHeader>
          <CardContent>{underReview.length}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Live</CardTitle>
          </CardHeader>
          <CardContent>{reviewListings.filter((item) => item.status === "LIVE").length}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Reports</CardTitle>
          </CardHeader>
          <CardContent>{reports.length}</CardContent>
        </Card>
      </div>

      <section className="space-y-4">
        {underReview.map((listing) => (
          <Card key={listing.id}>
            <CardHeader>
              <CardTitle className="flex flex-wrap items-center gap-2">
                {listing.title}
                <Badge variant="secondary">Under Review</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                {listing.neighborhood}, {listing.lga}, {listing.state} • ₦{listing.pricePerYear.toLocaleString("en-NG")} / year
              </p>

              <div className="flex flex-wrap gap-2">
                {getModerationFlags(listing).map((flag) => (
                  <Badge key={flag} variant="destructive">
                    {flag}
                  </Badge>
                ))}
                {followUpFlags.includes(listing.id) ? <Badge variant="outline">Flagged for follow-up</Badge> : null}
              </div>

              <Input
                placeholder="Rejection reason (required for reject)"
                value={reasonById[listing.id] ?? ""}
                onChange={(event) => setReasonById((current) => ({ ...current, [listing.id]: event.target.value }))}
              />

              <div className="flex flex-wrap gap-2">
                <Button onClick={() => updateStatus(listing.id, "LIVE")}>Approve</Button>
                <Button
                  variant="outline"
                  onClick={() =>
                    setFollowUpFlags((current) =>
                      current.includes(listing.id) ? current.filter((id) => id !== listing.id) : [...current, listing.id]
                    )
                  }
                >
                  Flag for Follow-up
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => {
                    const reason = reasonById[listing.id]?.trim();
                    if (!reason) return;
                    updateStatus(listing.id, "REJECTED", reason);
                  }}
                >
                  Reject
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {underReview.length === 0 ? (
          <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
            No pending reviews at the moment.
          </div>
        ) : null}
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Reported Listings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {reports.length === 0 ? <p className="text-sm text-muted-foreground">No reports submitted yet.</p> : null}
          {reports.map((report) => (
            <div key={report.id} className="rounded-md border p-3 text-sm">
              <p className="font-semibold">Listing ID: {report.listingId}</p>
              <p className="text-muted-foreground">Reason: {report.reason || "No reason provided"}</p>
              <p className="text-muted-foreground">Details: {report.details || "No details provided"}</p>
              <p className="text-muted-foreground">Date: {new Date(report.createdAt).toLocaleString()}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </main>
  );
}
