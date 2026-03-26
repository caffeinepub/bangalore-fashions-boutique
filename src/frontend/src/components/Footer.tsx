import { Link } from "@tanstack/react-router";
import { Clock, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer style={{ backgroundColor: "#5A0F1B" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3
              className="font-display text-2xl font-semibold mb-3"
              style={{ color: "#F3E8D6" }}
            >
              Bangalore Fashions Boutique
            </h3>
            <p
              className="font-body text-sm leading-relaxed"
              style={{ color: "rgba(243,232,214,0.75)" }}
            >
              Elegant custom stitching and designer wear tailored just for you.
              Serving Adugodi, Bangalore with passion and craft since 2016.
            </p>
          </div>

          <div>
            <h4
              className="font-body text-xs uppercase tracking-widest font-semibold mb-4"
              style={{ color: "#C7A24A" }}
            >
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2">
              {[
                { label: "Home", href: "/" as const },
                { label: "About Us", href: "/about" as const },
                { label: "Services", href: "/services" as const },
                { label: "Gallery", href: "/gallery" as const },
                { label: "Contact", href: "/contact" as const },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="font-body text-sm transition-colors hover:text-boutique-gold"
                    style={{ color: "rgba(243,232,214,0.75)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="font-body text-xs uppercase tracking-widest font-semibold mb-4"
              style={{ color: "#C7A24A" }}
            >
              Contact
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="flex gap-2 items-start">
                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0"
                  style={{ color: "#C7A24A" }}
                />
                <span
                  className="font-body text-sm"
                  style={{ color: "rgba(243,232,214,0.75)" }}
                >
                  3/7, 1st Cross Rd, near Ganesh Temple,
                  <br />
                  Nanjappa Layout, Adugodi,
                  <br />
                  Bengaluru, Karnataka
                </span>
              </li>
              <li className="flex gap-2 items-center">
                <Phone
                  size={16}
                  className="shrink-0"
                  style={{ color: "#C7A24A" }}
                />
                <a
                  href="tel:+917204282106"
                  className="font-body text-sm hover:text-boutique-gold transition-colors"
                  style={{ color: "rgba(243,232,214,0.75)" }}
                >
                  +91 72042 82106
                </a>
              </li>
              <li className="flex gap-2 items-center">
                <Clock
                  size={16}
                  className="shrink-0"
                  style={{ color: "#C7A24A" }}
                />
                <span
                  className="font-body text-sm"
                  style={{ color: "rgba(243,232,214,0.75)" }}
                >
                  10:30 AM – 8:30 PM, Mon–Sun
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-2"
          style={{ borderTop: "1px solid rgba(243,232,214,0.2)" }}
        >
          <p
            className="font-body text-xs"
            style={{ color: "rgba(243,232,214,0.5)" }}
          >
            © {year} Bangalore Fashions Boutique. All rights reserved.
          </p>
          <p
            className="font-body text-xs"
            style={{ color: "rgba(243,232,214,0.5)" }}
          >
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:opacity-80"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
