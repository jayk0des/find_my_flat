import Link from "next/link";

import { StartAuthOptions } from "@/components/start-auth-options";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type StartPageProps = {
  searchParams: Promise<{
    listing?: string;
  }>;
};

export default async function StartPage({ searchParams }: StartPageProps) {
  const params = await searchParams;
  const listingPath = params.listing ? `/listings/${params.listing}` : "/listings";

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex min-h-[70vh] items-center justify-center py-10">
      <Card className="w-full max-w-xl">
        <CardHeader>
          <CardTitle>How would you like to continue?</CardTitle>
          <CardDescription>
            Create an agent account to post rentals, or continue as a visitor to view apartment details and agent contacts.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <StartAuthOptions listingPath={listingPath} />
          <Button asChild variant="ghost">
            <Link href="/">Back Home</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
