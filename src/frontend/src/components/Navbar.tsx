import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "/" as const },
  { label: "About", href: "/about" as const },
  { label: "Services", href: "/services" as const },
  { label: "Gallery", href: "/gallery" as const },
  { label: "Contact", href: "/contact" as const },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-md" : ""
      }`}
      style={{
        backgroundColor: "#FAF3E6",
        borderBottom: scrolled ? "1px solid #E2D3BF" : "1px solid transparent",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link
            to="/"
            data-ocid="nav.link"
            className="flex flex-col leading-tight"
            onClick={() => setOpen(false)}
          >
            <span
              className="font-display font-semibold text-xl md:text-2xl tracking-wide"
              style={{ color: "#5A0F1B" }}
            >
              Bangalore Fashions
            </span>
            <span
              className="font-body text-xs uppercase tracking-widest"
              style={{ color: "#C7A24A" }}
            >
              Boutique
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                data-ocid="nav.link"
                className={`font-body text-xs uppercase tracking-widest transition-colors duration-200 hover:text-boutique-gold ${
                  pathname === link.href
                    ? "text-boutique-gold font-semibold"
                    : "text-boutique-muted-brown"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+917204282106"
              data-ocid="nav.primary_button"
              className="font-body text-xs uppercase tracking-widest px-5 py-2 rounded font-semibold transition-all duration-200 hover:opacity-90"
              style={{ backgroundColor: "#C7A24A", color: "#2A1A14" }}
            >
              Call Now
            </a>
          </nav>

          <button
            type="button"
            className="md:hidden p-2 rounded"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            data-ocid="nav.toggle"
            style={{ color: "#5A0F1B" }}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          className="md:hidden border-t"
          style={{ backgroundColor: "#FAF3E6", borderColor: "#E2D3BF" }}
        >
          <nav className="flex flex-col px-4 py-4 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                data-ocid="nav.link"
                onClick={() => setOpen(false)}
                className={`font-body text-sm uppercase tracking-widest py-2 transition-colors hover:text-boutique-gold ${
                  pathname === link.href
                    ? "text-boutique-gold font-semibold"
                    : "text-boutique-muted-brown"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+917204282106"
              data-ocid="nav.primary_button"
              className="font-body text-sm uppercase tracking-widest px-5 py-3 rounded font-semibold text-center"
              style={{ backgroundColor: "#C7A24A", color: "#2A1A14" }}
            >
              Call Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
