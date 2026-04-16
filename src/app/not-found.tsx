import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <h1 className="text-4xl font-bold">Listing not found</h1>
      <p className="mt-2 text-muted-foreground">The page you requested does not exist or is no longer live.</p>
      <Button asChild className="mt-6">
        <Link href="/listings">Back to Listings</Link>
      </Button>
    </main>
  );
}
