import Link from "next/link";
import { Home } from "lucide-react";

import { HeaderActions } from "@/components/header-actions";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold tracking-tight text-foreground"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Home className="h-4 w-4" />
          </span>
          FindMyFlat
        </Link>
        <HeaderActions />
      </div>
    </header>
  );
}
