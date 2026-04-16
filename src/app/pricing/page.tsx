import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const plans = [
  {
    name: "Basic",
    price: "Free",
    details: "Up to 3 listings for individuals"
  },
  {
    name: "Pro",
    price: "₦5,000 / month",
    details: "Unlimited listings for active agents"
  },
  {
    name: "Premium",
    price: "₦15,000 / month",
    details: "Unlimited + verified badge + advanced analytics"
  }
];

export default function PricingPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Monetisation & Plans</h1>
        <p className="text-muted-foreground">
          Start free to build supply, then upgrade for visibility, trust, and analytics.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name}>
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-2xl font-semibold">{plan.price}</p>
              <p className="text-sm text-muted-foreground">{plan.details}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Boost Options</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p><Badge>Featured Listing</Badge> Pin listing near top of results</p>
          <p><Badge>Top of Search</Badge> Priority placement in key areas</p>
          <p><Badge>Urgent Badge</Badge> Additional click-through visibility</p>
          <p>Payments: Paystack or Flutterwave integration.</p>
          <Button className="mt-2">Upgrade Plan</Button>
        </CardContent>
      </Card>
    </main>
  );
}
