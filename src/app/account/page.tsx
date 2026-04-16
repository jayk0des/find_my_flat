"use client";

import Link from "next/link";

import { useAppState } from "@/components/app-state-provider";
import { useAuthModal } from "@/components/auth-modal-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AccountPage() {
  const { user, myBookmarkedListings } = useAppState();
  const { openSignIn } = useAuthModal();

  if (!user) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Card>
          <CardContent className="p-6 space-y-3">
            <p className="font-semibold">Sign in to view your account dashboard.</p>
            <Button onClick={openSignIn}>Sign In</Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>My Account</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1 text-sm">
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Role:</strong> {user.role}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Saved / Bookmarked Listings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {myBookmarkedListings.length === 0 ? <p className="text-sm text-muted-foreground">No bookmarks yet.</p> : null}
          {myBookmarkedListings.map((listing) => (
            <Link key={listing.id} href={`/start?listing=${listing.id}`} className="block rounded-md border p-3 hover:bg-muted/50">
              <p className="font-medium">{listing.title}</p>
              <p className="text-sm text-muted-foreground">
                ₦{listing.pricePerYear.toLocaleString("en-NG")} • {listing.neighborhood}, {listing.state}
              </p>
            </Link>
          ))}
        </CardContent>
      </Card>
    </main>
  );
}
