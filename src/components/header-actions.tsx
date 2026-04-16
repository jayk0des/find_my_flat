"use client";

import Link from "next/link";

import { useAppState } from "@/components/app-state-provider";
import { useAuthModal } from "@/components/auth-modal-provider";
import { Button } from "@/components/ui/button";

export function HeaderActions() {
  const { openRegister, openSignIn } = useAuthModal();
  const { user, signOut } = useAppState();

  return (
    <nav className="flex items-center gap-2">
      <Button asChild variant="ghost" size="sm">
        <Link href="/listings">Search</Link>
      </Button>
      <Button asChild variant="ghost" size="sm">
        <Link href="/account">Saved Apartments</Link>
      </Button>
      <Button asChild variant="ghost" size="sm">
        <Link href="/pricing">Pricing</Link>
      </Button>
      <Button asChild variant="ghost" size="sm">
        <Link href="/admin/review">Admin</Link>
      </Button>
      {user ? (
        <>
          <Button variant="ghost" size="sm" onClick={async () => signOut()}>
            Sign Out
          </Button>
        </>
      ) : (
        <>
          <Button variant="ghost" size="sm" onClick={openSignIn}>
            Login
          </Button>
          <Button size="sm" onClick={openRegister}>
            Registration
          </Button>
        </>
      )}
      <Button asChild size="sm">
        <Link href="/agent/dashboard">Post a Listing</Link>
      </Button>
    </nav>
  );
}
