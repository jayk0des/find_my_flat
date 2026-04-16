"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import {
  agents,
  listings as seedListings,
  type Listing,
  type ListingStatus,
} from "@/lib/mock-data";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase-client";

type Role = "AGENT" | "HUNTER";
type Provider = "EMAIL" | "GOOGLE" | "FACEBOOK";
type Result = { ok: boolean; message?: string };

export type AppUser = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  phoneVerified: boolean;
  password?: string;
  role: Role;
  provider: Provider;
  createdAt: string;
};

export type AppReview = {
  id: string;
  listingId: string;
  agentId: string;
  hunterId: string;
  rating: number;
  accuracy: number;
  responsiveness: number;
  professionalism: number;
  comment: string;
  createdAt: string;
};

export type AppReport = {
  id: string;
  listingId: string;
  reason: string;
  details: string;
  createdAt: string;
  reporterId?: string;
};

type StoredListing = Listing & {
  expiresAt: string;
};

type AppStateContextValue = {
  user: AppUser | null;
  users: AppUser[];
  authMode: "supabase" | "local";
  listings: StoredListing[];
  reviews: AppReview[];
  reports: AppReport[];
  bookmarks: string[];
  signInEmail: (email: string, password: string) => Promise<Result>;
  registerEmail: (args: {
    name: string;
    email: string;
    phone: string;
    password: string;
    role: Role;
  }) => Promise<Result>;
  signInWithGoogle: (role: Role) => Promise<Result>;
  signInWithFacebook: (role: Role) => Promise<Result>;
  sendPhoneOtp: (phone: string) => Promise<Result>;
  verifyPhoneOtp: (otp: string, phone?: string) => Promise<Result>;
  signOut: () => Promise<void>;
  toggleBookmark: (listingId: string) => void;
  addReview: (args: {
    listingId: string;
    rating: number;
    accuracy: number;
    responsiveness: number;
    professionalism: number;
    comment: string;
  }) => Result;
  addReport: (args: {
    listingId: string;
    reason: string;
    details: string;
  }) => Result;
  renewListing: (listingId: string) => Result;
  myListings: StoredListing[];
  myBookmarkedListings: StoredListing[];
};

const STORAGE_KEY = "findmyflat-app-state-v2";
const EXPIRY_DAYS = 90;

const AppStateContext = createContext<AppStateContextValue | null>(null);

function addDays(dateString: string, days: number) {
  const date = new Date(dateString);
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function computeStatus(listing: StoredListing): ListingStatus {
  const today = new Date().toISOString().slice(0, 10);
  if (listing.status === "REJECTED" || listing.status === "UNDER_REVIEW")
    return listing.status;
  return listing.expiresAt < today ? "EXPIRED" : "LIVE";
}

function toStoredListing(listing: Listing): StoredListing {
  return { ...listing, expiresAt: addDays(listing.createdAt, EXPIRY_DAYS) };
}

function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [users, setUsers] = useState<AppUser[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [listings, setListings] = useState<StoredListing[]>([]);
  const [reviews, setReviews] = useState<AppReview[]>([]);
  const [reports, setReports] = useState<AppReport[]>([]);
  const [bookmarksByUser, setBookmarksByUser] = useState<
    Record<string, string[]>
  >({});

  const supabase = getSupabaseClient();
  const authMode: "supabase" | "local" = isSupabaseConfigured()
    ? "supabase"
    : "local";

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as {
        users: AppUser[];
        userId: string | null;
        listings: StoredListing[];
        reviews: AppReview[];
        reports: AppReport[];
        bookmarksByUser: Record<string, string[]>;
      };
      setUsers(parsed.users ?? []);
      setUserId(parsed.userId ?? null);
      setListings(
        (parsed.listings ?? []).map((listing) => ({
          ...listing,
          status: computeStatus(listing),
        })),
      );
      setReviews(parsed.reviews ?? []);
      setReports(parsed.reports ?? []);
      setBookmarksByUser(parsed.bookmarksByUser ?? {});
    } else {
      setListings(
        seedListings
          .map(toStoredListing)
          .map((listing) => ({ ...listing, status: computeStatus(listing) })),
      );
      setUsers([
        {
          id: "usr-agent-seed-1",
          name: agents[0].name,
          email: "chinaza@findmyflat.ng",
          phone: "08031112299",
          phoneVerified: true,
          password: "password123",
          role: "AGENT",
          provider: "EMAIL",
          createdAt: "2026-04-01",
        },
        {
          id: "usr-hunter-seed-1",
          name: "Ada Visitor",
          email: "ada@gmail.com",
          phone: "08091112233",
          phoneVerified: true,
          password: "password123",
          role: "HUNTER",
          provider: "EMAIL",
          createdAt: "2026-04-01",
        },
      ]);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        users,
        userId,
        listings,
        reviews,
        reports,
        bookmarksByUser,
      }),
    );
  }, [hydrated, users, userId, listings, reviews, reports, bookmarksByUser]);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return;
      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name, phone, role, phone_verified, created_at")
        .eq("id", data.user.id)
        .maybeSingle();
      const next: AppUser = {
        id: data.user.id,
        name:
          profile?.full_name ??
          (data.user.user_metadata?.full_name as string) ??
          data.user.email?.split("@")[0] ??
          "User",
        email: data.user.email ?? "",
        phone:
          profile?.phone ??
          (data.user.user_metadata?.phone as string | undefined),
        phoneVerified: Boolean(profile?.phone_verified),
        role:
          (profile?.role as Role) ??
          (data.user.user_metadata?.role as Role) ??
          "HUNTER",
        provider: "EMAIL",
        createdAt: profile?.created_at ?? data.user.created_at,
      };
      setUsers((current) => [
        next,
        ...current.filter((item) => item.id !== next.id),
      ]);
      setUserId(next.id);
    });

    const { data: sub } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        if (!session?.user) {
          setUserId(null);
          return;
        }
        const { data: profile } = await supabase
          .from("profiles")
          .select("full_name, phone, role, phone_verified, created_at")
          .eq("id", session.user.id)
          .maybeSingle();
        const next: AppUser = {
          id: session.user.id,
          name:
            profile?.full_name ??
            (session.user.user_metadata?.full_name as string) ??
            session.user.email?.split("@")[0] ??
            "User",
          email: session.user.email ?? "",
          phone:
            profile?.phone ??
            (session.user.user_metadata?.phone as string | undefined),
          phoneVerified: Boolean(profile?.phone_verified),
          role:
            (profile?.role as Role) ??
            (session.user.user_metadata?.role as Role) ??
            "HUNTER",
          provider: "EMAIL",
          createdAt: profile?.created_at ?? session.user.created_at,
        };
        setUsers((current) => [
          next,
          ...current.filter((item) => item.id !== next.id),
        ]);
        setUserId(next.id);
      },
    );

    return () => sub.subscription.unsubscribe();
  }, [supabase]);

  const user = useMemo(
    () => users.find((item) => item.id === userId) ?? null,
    [users, userId],
  );

  const signInEmail: AppStateContextValue["signInEmail"] = async (
    email,
    password,
  ) => {
    if (supabase) {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) return { ok: false, message: error.message };
      return { ok: true };
    }
    const existing = users.find(
      (item) => item.email.toLowerCase() === email.toLowerCase(),
    );
    if (!existing || existing.password !== password)
      return { ok: false, message: "Invalid email or password." };
    setUserId(existing.id);
    return { ok: true };
  };

  const registerEmail: AppStateContextValue["registerEmail"] = async ({
    name,
    email,
    phone,
    password,
    role,
  }) => {
    if (supabase) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: name, role, phone } },
      });
      if (error) return { ok: false, message: error.message };
      if (data.user) {
        await supabase.from("profiles").upsert({
          id: data.user.id,
          full_name: name,
          phone,
          role,
          phone_verified: role === "HUNTER",
        });
      }
      return {
        ok: true,
        message: "Registered. Check your email to confirm account if required.",
      };
    }
    const exists = users.some(
      (item) => item.email.toLowerCase() === email.toLowerCase(),
    );
    if (exists)
      return {
        ok: false,
        message: "Email already registered. Please sign in.",
      };
    const next: AppUser = {
      id: uid("usr"),
      name,
      email,
      phone,
      phoneVerified: role === "HUNTER",
      password,
      role,
      provider: "EMAIL",
      createdAt: new Date().toISOString(),
    };
    setUsers((current) => [next, ...current]);
    setUserId(next.id);
    return { ok: true };
  };

  const signInWithGoogle: AppStateContextValue["signInWithGoogle"] = async (
    role,
  ) => {
    if (supabase) {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: window.location.origin, queryParams: { role } },
      });
      if (error) return { ok: false, message: error.message };
      return { ok: true };
    }
    return { ok: false, message: "Google auth requires Supabase config." };
  };

  const signInWithFacebook: AppStateContextValue["signInWithFacebook"] = async (
    role,
  ) => {
    if (supabase) {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "facebook",
        options: { redirectTo: window.location.origin, queryParams: { role } },
      });
      if (error) return { ok: false, message: error.message };
      return { ok: true };
    }
    return { ok: false, message: "Facebook auth requires Supabase config." };
  };

  const sendPhoneOtp: AppStateContextValue["sendPhoneOtp"] = async (phone) => {
    if (supabase) {
      const { error } = await supabase.auth.signInWithOtp({ phone });
      if (error) return { ok: false, message: error.message };
      return { ok: true, message: "OTP sent." };
    }
    return { ok: true, message: "Demo mode: use OTP 123456." };
  };

  const verifyPhoneOtp: AppStateContextValue["verifyPhoneOtp"] = async (
    otp,
    phone,
  ) => {
    if (!user) return { ok: false, message: "Please sign in first." };
    if (supabase) {
      if (!phone)
        return {
          ok: false,
          message: "Phone is required for OTP verification.",
        };
      const { error } = await supabase.auth.verifyOtp({
        phone,
        token: otp,
        type: "sms",
      });
      if (error) return { ok: false, message: error.message };
      await supabase
        .from("profiles")
        .update({ phone_verified: true, phone })
        .eq("id", user.id);
      setUsers((current) =>
        current.map((item) =>
          item.id === user.id ? { ...item, phoneVerified: true, phone } : item,
        ),
      );
      return { ok: true };
    }
    if (otp !== "123456")
      return { ok: false, message: "Invalid OTP. Use demo OTP 123456." };
    setUsers((current) =>
      current.map((item) =>
        item.id === user.id ? { ...item, phoneVerified: true } : item,
      ),
    );
    return { ok: true };
  };

  const signOut: AppStateContextValue["signOut"] = async () => {
    if (supabase) await supabase.auth.signOut();
    setUserId(null);
  };

  const bookmarks = user ? (bookmarksByUser[user.id] ?? []) : [];

  const toggleBookmark = (listingId: string) => {
    if (!user) return;
    setBookmarksByUser((current) => {
      const currentUserBookmarks = current[user.id] ?? [];
      const exists = currentUserBookmarks.includes(listingId);
      return {
        ...current,
        [user.id]: exists
          ? currentUserBookmarks.filter((id) => id !== listingId)
          : [...currentUserBookmarks, listingId],
      };
    });
  };

  const addReview: AppStateContextValue["addReview"] = ({
    listingId,
    rating,
    accuracy,
    responsiveness,
    professionalism,
    comment,
  }) => {
    if (!user)
      return { ok: false, message: "Sign in as a hunter to leave a review." };
    if (user.role !== "HUNTER")
      return { ok: false, message: "Only hunter accounts can leave reviews." };
    const listing = listings.find((item) => item.id === listingId);
    if (!listing) return { ok: false, message: "Listing not found." };
    const next: AppReview = {
      id: uid("rvw"),
      listingId,
      agentId: listing.agentId,
      hunterId: user.id,
      rating,
      accuracy,
      responsiveness,
      professionalism,
      comment,
      createdAt: new Date().toISOString(),
    };
    setReviews((current) => [next, ...current]);
    return { ok: true };
  };

  const addReport: AppStateContextValue["addReport"] = ({
    listingId,
    reason,
    details,
  }) => {
    const next: AppReport = {
      id: uid("rpt"),
      listingId,
      reason,
      details,
      createdAt: new Date().toISOString(),
      reporterId: user?.id,
    };
    setReports((current) => [next, ...current]);
    return { ok: true };
  };

  const renewListing: AppStateContextValue["renewListing"] = (listingId) => {
    if (!user || user.role !== "AGENT")
      return { ok: false, message: "Only agents can renew listings." };
    let found = false;
    setListings((current) =>
      current.map((listing) => {
        if (listing.id !== listingId) return listing;
        found = true;
        const refreshed = new Date().toISOString().slice(0, 10);
        return {
          ...listing,
          createdAt: refreshed,
          expiresAt: addDays(refreshed, EXPIRY_DAYS),
          status: "LIVE",
        };
      }),
    );
    if (!found) return { ok: false, message: "Listing not found." };
    return { ok: true };
  };

  const myListings = useMemo(() => {
    if (!user || user.role !== "AGENT") return [];
    return listings.filter(
      (listing) =>
        listing.agentId === "agt-001" || listing.agentId === "agt-002",
    );
  }, [listings, user]);

  const myBookmarkedListings = useMemo(
    () => listings.filter((listing) => bookmarks.includes(listing.id)),
    [bookmarks, listings],
  );

  const value = useMemo<AppStateContextValue>(
    () => ({
      user,
      users,
      authMode,
      listings,
      reviews,
      reports,
      bookmarks,
      signInEmail,
      registerEmail,
      signInWithGoogle,
      signInWithFacebook,
      sendPhoneOtp,
      verifyPhoneOtp,
      signOut,
      toggleBookmark,
      addReview,
      addReport,
      renewListing,
      myListings,
      myBookmarkedListings,
    }),
    [
      user,
      users,
      authMode,
      listings,
      reviews,
      reports,
      bookmarks,
      myListings,
      myBookmarkedListings,
    ],
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context)
    throw new Error("useAppState must be used inside AppStateProvider");
  return context;
}
