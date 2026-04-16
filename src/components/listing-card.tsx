import Link from "next/link";
import { BedDouble, MapPin } from "lucide-react";

import type { Agent, Listing } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type ListingCardProps = {
  listing: Listing;
  agent?: Agent;
};

export function ListingCard({ listing, agent }: ListingCardProps) {
  return (
    <Card className="overflow-hidden border-orange-100">
        <div className="relative">
        <img src={listing.image} alt={listing.title} className="h-52 w-full object-cover" />
        <div className="absolute left-3 top-3 flex gap-2">
          {listing.featured ? <Badge>Featured</Badge> : null}
          {listing.verified ? <Badge variant="secondary">Verified</Badge> : null}
          <Badge variant="secondary">{listing.furnished ? "Furnished" : "Unfurnished"}</Badge>
        </div>
      </div>
      <CardContent className="space-y-4 p-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            {listing.apartmentType}
          </p>
          <h3 className="text-lg font-semibold">{listing.title}</h3>
          <p className="text-xl font-bold text-primary">
            ₦{listing.pricePerYear.toLocaleString("en-NG")} <span className="text-sm font-medium text-muted-foreground">/year</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-4 w-4 text-accent" />
            {listing.neighborhood}, {listing.lga}
          </span>
          <span className="inline-flex items-center gap-1">
            <BedDouble className="h-4 w-4 text-accent" />
            {listing.bedrooms} bed
          </span>
        </div>
        {agent ? (
          <p className="text-sm text-muted-foreground">
            Agent:{" "}
            <Link href={`/agents/${agent.id}`} className="font-medium text-accent hover:underline">
              {agent.name}
            </Link>
          </p>
        ) : null}
        <div className="grid grid-cols-1 gap-2">
          <Button asChild>
            <Link href={`/start?listing=${listing.id}`}>Open Listing</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
