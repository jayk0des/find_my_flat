"use client";

import { apartmentTypes, states } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export type ListingFiltersState = {
  search: string;
  state: string;
  minPrice: string;
  maxPrice: string;
  bedrooms: string;
  bathrooms: string;
  apartmentType: string;
  furnishing: string;
  sortBy: "NEWEST" | "PRICE_LOW_HIGH" | "VERIFIED_FIRST";
  amenities: string[];
};

type ListingFiltersProps = {
  filters: ListingFiltersState;
  onChange: (next: ListingFiltersState) => void;
};

export function ListingFilters({ filters, onChange }: ListingFiltersProps) {
  const update = (key: keyof ListingFiltersState, value: string) => {
    onChange({ ...filters, [key]: value });
  };

  const toggleAmenity = (amenity: string) => {
    const exists = filters.amenities.includes(amenity);
    onChange({
      ...filters,
      amenities: exists ? filters.amenities.filter((item) => item !== amenity) : [...filters.amenities, amenity]
    });
  };

  return (
    <section className="rounded-xl border border-orange-100 bg-white p-4 shadow-sm">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Find your next home</h2>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        <Input placeholder="Search title or neighborhood" value={filters.search} onChange={(e) => update("search", e.target.value)} />

        <Select value={filters.state} onValueChange={(value) => update("state", value)}>
          <SelectTrigger>
            <SelectValue placeholder="State" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All States</SelectItem>
            {states.map((state) => (
              <SelectItem key={state} value={state}>
                {state}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Input placeholder="Min Price (₦)" type="number" value={filters.minPrice} onChange={(e) => update("minPrice", e.target.value)} />
        <Input placeholder="Max Price (₦)" type="number" value={filters.maxPrice} onChange={(e) => update("maxPrice", e.target.value)} />

        <Select value={filters.bedrooms} onValueChange={(value) => update("bedrooms", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Bedrooms" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Any Bedrooms</SelectItem>
            {[1, 2, 3, 4, 5].map((count) => (
              <SelectItem key={count} value={String(count)}>
                {count} Bedroom{count > 1 ? "s" : ""}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.bathrooms} onValueChange={(value) => update("bathrooms", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Bathrooms" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Any Bathrooms</SelectItem>
            {[1, 2, 3, 4].map((count) => (
              <SelectItem key={count} value={String(count)}>
                {count} Bathroom{count > 1 ? "s" : ""}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.apartmentType} onValueChange={(value) => update("apartmentType", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Property Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All Types</SelectItem>
            {apartmentTypes.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
            <SelectItem value="Office Space">Office Space</SelectItem>
            <SelectItem value="Shortlet">Shortlet</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filters.furnishing} onValueChange={(value) => update("furnishing", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Furnishing" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Any</SelectItem>
            <SelectItem value="FURNISHED">Furnished</SelectItem>
            <SelectItem value="UNFURNISHED">Unfurnished</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filters.sortBy} onValueChange={(value: ListingFiltersState["sortBy"]) => update("sortBy", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Sort By" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="NEWEST">Newest</SelectItem>
            <SelectItem value="PRICE_LOW_HIGH">Price Low-High</SelectItem>
            <SelectItem value="VERIFIED_FIRST">Verified First</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="mt-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Amenities</p>
        <div className="flex flex-wrap gap-2">
          {["Water", "Light", "Security", "Parking"].map((amenity) => (
            <button
              key={amenity}
              type="button"
              onClick={() => toggleAmenity(amenity)}
              className={`rounded-full border px-3 py-1 text-sm transition ${
                filters.amenities.includes(amenity)
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border bg-background text-foreground"
              }`}
            >
              {amenity}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
