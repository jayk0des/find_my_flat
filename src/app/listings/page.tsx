import { ListingsClient } from "@/app/listings/listings-client";

type ListingsPageProps = {
  searchParams: Promise<{
    state?: string;
    area?: string;
    propertyType?: string;
    minPrice?: string;
    maxPrice?: string;
  }>;
};

export default async function ListingsPage({ searchParams }: ListingsPageProps) {
  const params = await searchParams;
  return (
    <ListingsClient
      initialFilters={{
        state: params.state && params.state !== "ALL" ? params.state : "ALL",
        search: params.area ?? "",
        apartmentType: params.propertyType && params.propertyType !== "ALL" ? params.propertyType : "ALL",
        minPrice: params.minPrice ?? "",
        maxPrice: params.maxPrice ?? ""
      }}
    />
  );
}
