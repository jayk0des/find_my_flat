import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid gap-8 text-sm text-muted-foreground md:grid-cols-4">
          <div className="space-y-2">
            <h3 className="font-semibold text-foreground">About us</h3>
            <p>About findmyflat</p>
            <p>We are hiring!</p>
            <p>Terms &amp; Conditions</p>
            <p>Privacy Policy</p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-foreground">Support</h3>
            <p>support@findmyflat.ng</p>
            <p>Safety tips</p>
            <p>Contact Us</p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-foreground">Our resources</h3>
            <p>findmyflat on FB</p>
            <p>Our Instagram</p>
            <p>Our Youtube</p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-foreground">Hot Links</h3>
            <Link href="/listings" className="block hover:text-foreground">
              Browse Apartments
            </Link>
            <Link
              href="/agent/dashboard"
              className="block hover:text-foreground"
            >
              List Your Property
            </Link>
            <Link href="/pricing" className="block hover:text-foreground">
              Pricing Plans
            </Link>
            <Link href="/" className="block hover:text-foreground">
              Home
            </Link>
          </div>
        </div>

        <p className="mt-8 border-t pt-4 text-sm text-muted-foreground font-semibold md:text-center">
          Copyright &copy; findmyflat 2026 <br /> Built with ❤️ by jaykodes
        </p>
      </div>
    </footer>
  );
}
