"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { BedDouble, Bookmark, CalendarClock, Flag, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { useMemo, useState } from "react";

import { useAppState } from "@/components/app-state-provider";
import { useAuthModal } from "@/components/auth-modal-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { agents } from "@/lib/mock-data";

export default function ListingDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { openSignIn } = useAuthModal();
  const { listings, user, bookmarks, toggleBookmark, addReport, addReview, reviews } = useAppState();
  const [reviewRating, setReviewRating] = useState(5);
  const [accuracy, setAccuracy] = useState(5);
  const [responsiveness, setResponsiveness] = useState(5);
  const [professionalism, setProfessionalism] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reportReason, setReportReason] = useState("");
  const [reportDetails, setReportDetails] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const listing = listings.find((item) => item.id === params.id && item.status === "LIVE");

  const listingReviews = useMemo(
    () => reviews.filter((review) => review.listingId === params.id),
    [reviews, params.id]
  );

  if (!listing) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card>
          <CardContent className="p-6">
            <p className="font-semibold">Listing not found or expired.</p>
            <Button className="mt-3" variant="outline" onClick={() => router.push("/listings")}>
              Back to Listings
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  const agent = agents.find((item) => item.id === listing.agentId);
  const similarListings = listings
    .filter((item) => item.id !== listing.id && item.state === listing.state && item.status === "LIVE")
    .slice(0, 3);
  const gallery = [...listing.gallery];
  while (gallery.length < 8) gallery.push(listing.image);
  const fullGallery = gallery.slice(0, 8);
  const isBookmarked = bookmarks.includes(listing.id);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 py-10 lg:grid-cols-[2fr_1fr]">
      <section className="space-y-4">
        <img src={listing.image} alt={listing.title} className="h-[380px] w-full rounded-xl object-cover" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {fullGallery.map((photo) => (
            <img key={photo} src={photo} alt={listing.title} className="h-28 w-full rounded-lg object-cover" />
          ))}
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            {listing.featured ? <Badge>Featured</Badge> : null}
            <Badge variant="secondary">{listing.furnished ? "Furnished" : "Unfurnished"}</Badge>
            <Badge variant="outline">Expires {new Date(listing.expiresAt).toLocaleDateString()}</Badge>
          </div>
          <h1 className="text-3xl font-bold">{listing.title}</h1>
          <p className="text-2xl font-bold text-primary">₦{listing.pricePerYear.toLocaleString("en-NG")} / year</p>
          <p className="text-sm text-muted-foreground">Payment Terms: {listing.paymentTerms}</p>
          <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-4 w-4 text-accent" />
              {listing.neighborhood}, {listing.lga}, {listing.state}
            </span>
            <span className="inline-flex items-center gap-1">
              <BedDouble className="h-4 w-4 text-accent" />
              {listing.bedrooms} bed • {listing.bathrooms} bath
            </span>
            <span className="inline-flex items-center gap-1">
              <CalendarClock className="h-4 w-4 text-accent" />
              Available {new Date(listing.availableFrom).toLocaleDateString()}
            </span>
            <span className="inline-flex items-center gap-1 text-sm">Floor: {listing.floor}</span>
            <span className="inline-flex items-center gap-1 text-sm">Size: {listing.sizeSqm} sqm</span>
          </div>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Description</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="leading-7 text-muted-foreground">{listing.description}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Amenities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {listing.amenities.map((amenity) => (
                <Badge key={amenity} variant="secondary">
                  {amenity}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Location</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">
              {listing.neighborhood}, {listing.lga}, {listing.state}
            </p>
            <div className="rounded-md bg-muted p-4 text-sm text-muted-foreground">
              Map pin preview (MVP). Integrate live map coordinates here.
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ratings & Reviews</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {listingReviews.length === 0 ? <p className="text-sm text-muted-foreground">No reviews yet.</p> : null}
            {listingReviews.map((review) => (
              <div key={review.id} className="rounded-md border p-3">
                <p className="inline-flex items-center gap-1 text-sm font-medium">
                  <Star className="h-4 w-4 text-yellow-500" /> {review.rating}/5
                </p>
                <p className="text-xs text-muted-foreground">
                  Accuracy: {review.accuracy} • Responsiveness: {review.responsiveness} • Professionalism: {review.professionalism}
                </p>
                <p className="text-sm text-muted-foreground">{review.comment}</p>
              </div>
            ))}
            <div className="rounded-md border p-3 space-y-2">
              <p className="font-medium text-sm">Leave a review</p>
              <Input type="number" min={1} max={5} value={reviewRating} onChange={(e) => setReviewRating(Number(e.target.value))} />
              <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
                <Input type="number" min={1} max={5} value={accuracy} onChange={(e) => setAccuracy(Number(e.target.value))} placeholder="Accuracy" />
                <Input type="number" min={1} max={5} value={responsiveness} onChange={(e) => setResponsiveness(Number(e.target.value))} placeholder="Responsiveness" />
                <Input type="number" min={1} max={5} value={professionalism} onChange={(e) => setProfessionalism(Number(e.target.value))} placeholder="Professionalism" />
              </div>
              <Textarea value={reviewComment} onChange={(e) => setReviewComment(e.target.value)} placeholder="Share your experience with this agent/listing" />
              <Button
                onClick={() => {
                  const result = addReview({
                    listingId: listing.id,
                    rating: reviewRating,
                    accuracy,
                    responsiveness,
                    professionalism,
                    comment: reviewComment
                  });
                  setFeedback(result.ok ? "Review submitted." : result.message ?? "Review failed.");
                  if (result.ok) setReviewComment("");
                  if (!user) openSignIn();
                }}
              >
                Submit Review
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <aside className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Contact Agent</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">No consultation fees. Speak directly with the listing agent.</p>
            <Button asChild className="w-full">
              <a href={`tel:${listing.contactPhone.replaceAll(" ", "")}`} className="inline-flex items-center justify-center gap-2">
                <Phone className="h-4 w-4" />
                Call Agent
              </a>
            </Button>
            <Button asChild variant="secondary" className="w-full">
              <a href={`https://wa.me/${listing.contactWhatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2">
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link href={`/messages?listing=${listing.id}`}>Send Message</Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link href={`/messages?listing=${listing.id}&schedule=true`}>Schedule Viewing</Link>
            </Button>
            <Button
              variant="outline"
              className="w-full inline-flex items-center gap-2"
              onClick={() => {
                if (!user) {
                  openSignIn();
                  return;
                }
                toggleBookmark(listing.id);
              }}
            >
              <Bookmark className="h-4 w-4" />
              {isBookmarked ? "Remove Bookmark" : "Save Bookmark"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Report Listing</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Input value={reportReason} onChange={(e) => setReportReason(e.target.value)} placeholder="Reason (e.g. Scam/Fake photos)" />
            <Textarea value={reportDetails} onChange={(e) => setReportDetails(e.target.value)} placeholder="Describe the issue briefly" />
            <Button
              variant="destructive"
              className="w-full inline-flex items-center gap-2"
              onClick={() => {
                const result = addReport({ listingId: listing.id, reason: reportReason, details: reportDetails });
                setFeedback(result.ok ? "Listing reported. Our team will review it." : result.message ?? "Unable to submit report.");
                if (result.ok) {
                  setReportReason("");
                  setReportDetails("");
                }
              }}
            >
              <Flag className="h-4 w-4" />
              Report
            </Button>
          </CardContent>
        </Card>

        {agent ? (
          <Card>
            <CardHeader>
              <CardTitle>Agent Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="font-semibold">{agent.name}</p>
              <p className="text-sm text-muted-foreground">
                Rating: {agent.rating} ({agent.totalReviews} reviews)
              </p>
              <p className="text-sm text-muted-foreground">Listings: {agent.totalListings}</p>
              <p className="text-sm text-muted-foreground">Response rate: {listing.responseRate}%</p>
              <Button asChild variant="outline" className="w-full">
                <Link href={`/agents/${agent.id}`}>View Public Profile</Link>
              </Button>
            </CardContent>
          </Card>
        ) : null}

        {feedback ? <p className="text-sm text-accent">{feedback}</p> : null}
      </aside>

      <section className="lg:col-span-2 space-y-3">
        <h2 className="text-2xl font-semibold">Similar Listings</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {similarListings.map((item) => (
            <Link key={item.id} href={`/start?listing=${item.id}`} className="rounded-xl border p-3 hover:bg-muted/30">
              <img src={item.image} alt={item.title} className="h-28 w-full rounded-md object-cover" />
              <p className="mt-2 font-medium">{item.title}</p>
              <p className="text-sm text-muted-foreground">₦{item.pricePerYear.toLocaleString("en-NG")} / year</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
