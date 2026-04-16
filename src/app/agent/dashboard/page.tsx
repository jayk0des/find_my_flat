"use client";

import { useEffect, useMemo, useState } from "react";

import { useAppState } from "@/components/app-state-provider";
import { useAuthModal } from "@/components/auth-modal-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { apartmentTypes, states } from "@/lib/mock-data";

const steps = [
  "Property Type",
  "Photos",
  "Title & Price",
  "Amenities",
  "Location",
  "Contact Preference",
  "Review & Submit"
];

type FormState = {
  apartmentType: string;
  title: string;
  description: string;
  pricePerYear: string;
  paymentTerms: string;
  state: string;
  lga: string;
  area: string;
  street: string;
  contactPreference: "PHONE" | "WHATSAPP" | "IN_APP_CHAT";
  amenities: string[];
};

const initialForm: FormState = {
  apartmentType: "",
  title: "",
  description: "",
  pricePerYear: "",
  paymentTerms: "",
  state: "",
  lga: "",
  area: "",
  street: "",
  contactPreference: "PHONE",
  amenities: []
};

export default function AgentDashboardPage() {
  const { user, myListings, renewListing, verifyPhoneOtp, sendPhoneOtp } = useAppState();
  const { openSignIn } = useAuthModal();

  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [otp, setOtp] = useState("");
  const [otpPhone, setOtpPhone] = useState(user?.phone ?? "");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const listingHealthScore = useMemo(() => {
    let score = 0;
    if (selectedFiles.length >= 5) score += 35;
    if (form.description.trim().length >= 120) score += 35;
    if (myListings.length > 0) {
      const averageResponse = myListings.reduce((sum, listing) => sum + listing.responseRate, 0) / myListings.length;
      if (averageResponse >= 90) score += 30;
      else if (averageResponse >= 75) score += 20;
      else score += 10;
    } else {
      score += 15;
    }
    return Math.min(100, score);
  }, [form.description, myListings, selectedFiles.length]);

  useEffect(() => {
    const nextPreviews = selectedFiles.map((file) => URL.createObjectURL(file));
    setPreviews(nextPreviews);
    return () => {
      nextPreviews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [selectedFiles]);

  const update = (key: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const toggleAmenity = (amenity: string) => {
    const exists = form.amenities.includes(amenity);
    setForm((current) => ({
      ...current,
      amenities: exists ? current.amenities.filter((item) => item !== amenity) : [...current.amenities, amenity]
    }));
  };

  const validateSubmission = () => {
    if (!form.apartmentType) return "Select a property type.";
    if (selectedFiles.length < 5) return "Upload at least 5 photos before submission.";
    if (selectedFiles.some((file) => file.size < 80_000)) return "Low-quality photo detected. Replace tiny image files.";
    if (form.title.trim().length < 8) return "Title should be at least 8 characters.";
    if (form.description.trim().length < 80) return "Description is too short.";
    if (!form.pricePerYear || Number(form.pricePerYear) < 100000) return "Enter a valid annual rent.";
    if (!form.paymentTerms.trim()) return "Enter payment terms.";
    if (!form.state || !form.lga || !form.area) return "Complete state, LGA and area fields.";
    if (!form.contactPreference) return "Select a contact preference.";
    return null;
  };

  const submitListing = () => {
    const validationError = validateSubmission();
    if (validationError) {
      setError(validationError);
      setSuccess(null);
      return;
    }
    setError(null);
    setSuccess("Listing submitted for admin review.");
  };

  const canPost = !!user && user.role === "AGENT" && user.phoneVerified;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 py-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Agent/Landlord Dashboard</h1>
        <p className="text-muted-foreground">
          Create high-trust listings with guided steps, minimum 5 photos, and quality checks.
        </p>
      </header>

      {!user ? (
        <Card>
          <CardContent className="p-6 space-y-3">
            <p className="font-semibold">Please sign in as an agent or landlord to post listings.</p>
            <Button onClick={openSignIn}>Sign In</Button>
          </CardContent>
        </Card>
      ) : null}

      {user && user.role !== "AGENT" ? (
        <Card className="border-destructive/20">
          <CardHeader>
            <CardTitle>Account Type Restriction</CardTitle>
            <CardDescription>
              You are currently signed in as a Visitor/Hunter account. Posting is only enabled for Agent/Landlord accounts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={openSignIn}>Switch Account</Button>
          </CardContent>
        </Card>
      ) : null}

      {user && user.role === "AGENT" && !user.phoneVerified ? (
        <Card className="border-destructive/20">
          <CardHeader>
            <CardTitle>Phone OTP Verification Required</CardTitle>
            <CardDescription>Required before posting. In local mode, demo OTP is 123456.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex flex-col gap-2 md:flex-row">
              <Input value={otpPhone} onChange={(e) => setOtpPhone(e.target.value)} placeholder="Phone number (+234...)" />
              <Button
                variant="outline"
                onClick={async () => {
                  const result = await sendPhoneOtp(otpPhone);
                  setSuccess(result.ok ? (result.message ?? "OTP sent.") : null);
                  setError(result.ok ? null : result.message ?? "Failed to send OTP.");
                }}
              >
                Send OTP
              </Button>
            </div>
            <div className="flex flex-col gap-2 md:flex-row">
              <Input value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="Enter OTP" />
              <Button
                onClick={async () => {
                  const result = await verifyPhoneOtp(otp, otpPhone);
                  setSuccess(result.ok ? "Phone verified." : null);
                  setError(result.ok ? null : result.message ?? "Phone verification failed.");
                }}
              >
                Verify Phone
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Post a Listing (7 Steps)</CardTitle>
          <CardDescription>Current step: {step} / 7 — {steps[step - 1]}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2 md:grid-cols-7">
            {steps.map((item, index) => (
              <div
                key={item}
                className={`rounded-md border p-2 text-center text-xs ${
                  index + 1 === step ? "border-accent bg-accent/10" : "border-border"
                }`}
              >
                {index + 1}. {item}
              </div>
            ))}
          </div>

          {step === 1 ? (
            <div className="grid gap-3 md:grid-cols-2">
              <Select value={form.apartmentType} onValueChange={(value) => update("apartmentType", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Property type/category" />
                </SelectTrigger>
                <SelectContent>
                  {apartmentTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                  <SelectItem value="Office Space">Office Space</SelectItem>
                  <SelectItem value="Shortlet">Shortlet</SelectItem>
                </SelectContent>
              </Select>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-3">
              <Input
                type="file"
                accept="image/*"
                multiple
                onChange={(event) => setSelectedFiles(event.target.files ? Array.from(event.target.files) : [])}
              />
              <p className="text-sm text-muted-foreground">
                Minimum 5 photos required. Low-quality images are flagged.
              </p>
              <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
                {previews.map((preview, index) => (
                  <img key={preview} src={preview} alt={`Preview ${index + 1}`} className="h-24 w-full rounded-md object-cover" />
                ))}
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="grid gap-3 md:grid-cols-2">
              <Input placeholder="Listing title" value={form.title} onChange={(e) => update("title", e.target.value)} />
              <Input type="number" placeholder="Rent per year (₦)" value={form.pricePerYear} onChange={(e) => update("pricePerYear", e.target.value)} />
              <Input className="md:col-span-2" placeholder="Payment terms (e.g. per year, 2 years upfront)" value={form.paymentTerms} onChange={(e) => update("paymentTerms", e.target.value)} />
              <Textarea className="md:col-span-2" placeholder="Full property description" value={form.description} onChange={(e) => update("description", e.target.value)} />
            </div>
          ) : null}

          {step === 4 ? (
            <div className="flex flex-wrap gap-2">
              {["Water", "Light", "Security", "Parking", "Generator"].map((amenity) => (
                <button
                  key={amenity}
                  type="button"
                  onClick={() => toggleAmenity(amenity)}
                  className={`rounded-full border px-3 py-1 text-sm ${
                    form.amenities.includes(amenity) ? "bg-accent text-accent-foreground border-accent" : "border-border"
                  }`}
                >
                  {amenity}
                </button>
              ))}
            </div>
          ) : null}

          {step === 5 ? (
            <div className="grid gap-3 md:grid-cols-2">
              <Select value={form.state} onValueChange={(value) => update("state", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="State" />
                </SelectTrigger>
                <SelectContent>
                  {states.map((state) => (
                    <SelectItem key={state} value={state}>
                      {state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input placeholder="LGA" value={form.lga} onChange={(e) => update("lga", e.target.value)} />
              <Input placeholder="Area" value={form.area} onChange={(e) => update("area", e.target.value)} />
              <Input placeholder="Street (optional)" value={form.street} onChange={(e) => update("street", e.target.value)} />
            </div>
          ) : null}

          {step === 6 ? (
            <Select value={form.contactPreference} onValueChange={(value: FormState["contactPreference"]) => update("contactPreference", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Contact preference" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PHONE">Phone Call</SelectItem>
                <SelectItem value="WHATSAPP">WhatsApp</SelectItem>
                <SelectItem value="IN_APP_CHAT">In-app Chat</SelectItem>
              </SelectContent>
            </Select>
          ) : null}

          {step === 7 ? (
            <div className="space-y-2 rounded-md border p-4 text-sm">
              <p><strong>Type:</strong> {form.apartmentType}</p>
              <p><strong>Photos:</strong> {selectedFiles.length}</p>
              <p><strong>Title:</strong> {form.title || "-"}</p>
              <p><strong>Price:</strong> {form.pricePerYear ? `₦${Number(form.pricePerYear).toLocaleString("en-NG")}` : "-"}</p>
              <p><strong>Payment Terms:</strong> {form.paymentTerms || "-"}</p>
              <p><strong>Location:</strong> {form.area}, {form.lga}, {form.state}</p>
              <p><strong>Contact:</strong> {form.contactPreference}</p>
              <Button disabled={!canPost} onClick={submitListing}>
                Submit for Review
              </Button>
              {!canPost ? (
                <p className="text-xs text-destructive">
                  Submission disabled: sign in as Agent/Landlord and complete phone OTP verification.
                </p>
              ) : null}
            </div>
          ) : null}

          <div className="flex items-center justify-between">
            <Button variant="outline" disabled={step === 1} onClick={() => setStep((current) => Math.max(1, current - 1))}>
              Previous
            </Button>
            <Button disabled={step === 7} onClick={() => setStep((current) => Math.min(7, current + 1))}>
              Next
            </Button>
          </div>

          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          {success ? <p className="text-sm text-accent">{success}</p> : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Listing Health Score</CardTitle>
          <CardDescription>Based on photo count, description quality, and response rate.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold text-accent">{listingHealthScore}/100</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>My Listings (Active/Expired)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {myListings.map((listing) => (
            <div key={listing.id} className="rounded-md border p-3 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-medium">{listing.title}</p>
                <p className="text-sm text-muted-foreground">
                  Status: <strong>{listing.status}</strong> • Expires: {new Date(listing.expiresAt).toLocaleDateString()}
                </p>
              </div>
              <Button variant="outline" disabled={listing.status !== "EXPIRED"} onClick={() => renewListing(listing.id)}>
                Re-list / Renew
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </main>
  );
}
