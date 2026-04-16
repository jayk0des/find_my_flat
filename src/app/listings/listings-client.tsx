"use client";

import { useMemo, useState } from "react";

import { useAppState } from "@/components/app-state-provider";
import { ListingCard } from "@/components/listing-card";
import { ListingFilters, type ListingFiltersState } from "@/components/listing-filters";
import { agents } from "@/lib/mock-data";

const defaultFilters: ListingFiltersState = {
  search: "",
  state: "ALL",
  minPrice: "",
  maxPrice: "",
  bedrooms: "ALL",
  bathrooms: "ALL",
  apartmentType: "ALL",
  furnishing: "ALL",
  sortBy: "NEWEST",
  amenities: []
};

type ListingsClientProps = {
  initialFilters?: Partial<ListingFiltersState>;
};

export function ListingsClient({ initialFilters }: ListingsClientProps) {
  const { listings } = useAppState();
  const [isMapView, setIsMapView] = useState(false);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<ListingFiltersState>({
    ...defaultFilters,
    ...initialFilters
  });

  const filteredListings = useMemo(() => {
    const filtered = listings
      .filter((listing) => listing.status === "LIVE")
      .filter((listing) => {
        const search = filters.search.trim().toLowerCase();
        if (!search) return true;
        return (
          listing.title.toLowerCase().includes(search) ||
          listing.neighborhood.toLowerCase().includes(search) ||
          listing.lga.toLowerCase().includes(search)
        );
      })
      .filter((listing) => (filters.state === "ALL" ? true : listing.state === filters.state))
      .filter((listing) => (filters.bedrooms === "ALL" ? true : listing.bedrooms === Number(filters.bedrooms)))
      .filter((listing) => (filters.bathrooms === "ALL" ? true : listing.bathrooms === Number(filters.bathrooms)))
      .filter((listing) => (filters.apartmentType === "ALL" ? true : listing.apartmentType === filters.apartmentType))
      .filter((listing) => {
        if (filters.furnishing === "ALL") return true;
        return filters.furnishing === "FURNISHED" ? listing.furnished : !listing.furnished;
      })
      .filter((listing) => filters.amenities.every((amenity) => listing.amenities.includes(amenity)))
      .filter((listing) => (filters.minPrice ? listing.pricePerYear >= Number(filters.minPrice) : true))
      .filter((listing) => (filters.maxPrice ? listing.pricePerYear <= Number(filters.maxPrice) : true));

    if (filters.sortBy === "PRICE_LOW_HIGH") {
      return filtered.sort((a, b) => a.pricePerYear - b.pricePerYear);
    }
    if (filters.sortBy === "VERIFIED_FIRST") {
      return filtered.sort((a, b) => Number(b.verified) - Number(a.verified));
    }
    return filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [filters, listings]);

  const itemsPerPage = 6;
  const totalPages = Math.max(1, Math.ceil(filteredListings.length / itemsPerPage));
  const paginatedListings = filteredListings.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 py-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Search & Filter Results</h1>
        <p className="text-muted-foreground">
          Filter by price, bedrooms, bathrooms, furnishing, property type, amenities, and sort the results your way.
        </p>
      </header>

      <ListingFilters filters={filters} onChange={setFilters} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{filteredListings.length} listing(s) found</p>
        <button
          type="button"
          className="rounded-md border px-3 py-1 text-sm hover:bg-muted"
          onClick={() => setIsMapView((value) => !value)}
        >
          {isMapView ? "Hide Map View" : "Show Map View"}
        </button>
      </div>

      {isMapView ? (
        <div className="rounded-xl border bg-white p-4">
          <div className="h-72 rounded-lg bg-muted p-4">
            <p className="text-sm font-medium">Map View (MVP)</p>
            <p className="text-sm text-muted-foreground">
              Integrate Google Maps/Mapbox here for geo-pins. Current cards show area-based map points.
            </p>
            <div className="mt-4 grid gap-2 md:grid-cols-2">
              {paginatedListings.map((listing) => (
                <div key={listing.id} className="rounded-md border bg-background p-2 text-sm">
                  <p className="font-medium">{listing.title}</p>
                  <p className="text-muted-foreground">
                    {listing.neighborhood}, {listing.state}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {paginatedListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} agent={agents.find((agent) => agent.id === listing.agentId)} />
          ))}
        </div>
      )}

      <div className="flex items-center justify-center gap-2">
        <button
          type="button"
          className="rounded-md border px-3 py-1 text-sm disabled:opacity-50"
          onClick={() => setPage((value) => Math.max(1, value - 1))}
          disabled={page === 1}
        >
          Previous
        </button>
        <span className="text-sm text-muted-foreground">
          Page {page} of {totalPages}
        </span>
        <button
          type="button"
          className="rounded-md border px-3 py-1 text-sm disabled:opacity-50"
          onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>

      {filteredListings.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
          No listings match your current filters. Try expanding your budget or location range.
        </div>
      ) : null}
    </div>
  );
}
