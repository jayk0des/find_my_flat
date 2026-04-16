"use client";

import Link from "next/link";

import { useAuthModal } from "@/components/auth-modal-provider";
import { Button } from "@/components/ui/button";

type StartAuthOptionsProps = {
  listingPath: string;
};

export function StartAuthOptions({ listingPath }: StartAuthOptionsProps) {
  const { openRegister, openSignIn } = useAuthModal();

  return (
    <div className="grid gap-3">
      <Button size="lg" onClick={openRegister}>
        Create Agent Account
      </Button>
      <Button size="lg" variant="secondary" onClick={openSignIn}>
        Sign In
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link href={listingPath}>Continue as Visitor</Link>
      </Button>
      <p className="text-sm text-muted-foreground">
        Visitors can browse available apartments and contact agents for interested listings.
      </p>
    </div>
  );
}
