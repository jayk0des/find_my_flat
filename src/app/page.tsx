import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

import { ListingCard } from "@/components/listing-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apartmentTypes, agents, listings, states } from "@/lib/mock-data";

const categoryLinks = [
  "Self Contain",
  "1 Bedroom Flat",
  "2 Bedroom Flat",
  "Duplex",
  "Office Space",
  "Shortlet"
];

const popularCities = ["Lagos", "Abuja", "Port Harcourt", "Ibadan"];

export default function HomePage() {
  const featured = listings.filter((listing) => listing.status === "LIVE" && listing.featured).slice(0, 4);

  return (
    <main>
      <section className="hero-glow border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 py-16 md:grid-cols-2 md:items-center md:py-20">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              Find verified apartments in Nigeria without stress
            </h1>
            <p className="text-lg text-muted-foreground">
              Search by location, property type, and budget. Save favorites and connect directly with agents or landlords.
            </p>

            <form action="/listings" className="grid gap-3 rounded-xl border bg-white p-4 shadow-sm md:grid-cols-2">
              <select
                name="state"
                defaultValue="ALL"
                className="flex h-9 w-full items-center rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="ALL">Location (All States)</option>
                {states.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
              <select
                name="propertyType"
                defaultValue="ALL"
                className="flex h-9 w-full items-center rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="ALL">Property Type</option>
                {apartmentTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
                <option value="Office Space">Office Space</option>
                <option value="Shortlet">Shortlet</option>
              </select>
              <Input name="minPrice" type="number" placeholder="Budget min (₦)" />
              <Input name="maxPrice" type="number" placeholder="Budget max (₦)" />
              <Input name="area" placeholder="Area (e.g., Lekki Phase 1)" className="md:col-span-2" />
              <Button type="submit" size="lg" className="inline-flex items-center gap-2 md:col-span-2">
                <Search className="h-4 w-4" />
                Search
              </Button>
            </form>

            <div className="flex flex-wrap gap-2">
              {categoryLinks.map((category) => (
                <Button key={category} asChild variant="outline" size="sm">
                  <Link href={`/listings?propertyType=${encodeURIComponent(category)}`}>{category}</Link>
                </Button>
              ))}
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1600&q=80"
              alt="House exterior"
              className="h-[380px] w-full rounded-2xl object-cover shadow-lg"
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 py-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Featured & Verified Listings</h2>
          <Button asChild variant="ghost">
            <Link href="/listings" className="inline-flex items-center gap-2">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {featured.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              agent={agents.find((agent) => agent.id === listing.agentId)}
            />
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 pb-10">
        <h2 className="text-2xl font-semibold">Popular Cities/Areas</h2>
        <div className="flex flex-wrap gap-2">
          {popularCities.map((city) => (
            <Badge key={city} variant="secondary" className="px-3 py-1 text-sm">
              {city}
            </Badge>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="rounded-2xl bg-accent p-6 text-accent-foreground md:flex md:items-center md:justify-between">
          <div className="space-y-2">
            <h3 className="text-2xl font-semibold">Are you a landlord or agent? Post for free</h3>
            <p className="text-sm text-accent-foreground/90">
              List your property, get verified leads, and manage inquiries from one dashboard.
            </p>
          </div>
          <Button asChild variant="secondary" className="mt-4 md:mt-0">
            <Link href="/agent/dashboard">Post a Listing</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
