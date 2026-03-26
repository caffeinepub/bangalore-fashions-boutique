import { Link } from "@tanstack/react-router";
import {
  ChevronRight,
  RefreshCw,
  Scissors,
  Sparkles,
  Star,
} from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    id: "custom-stitching",
    icon: <Scissors size={28} />,
    title: "Custom Stitching",
    desc: "Tailored outfits crafted from your own fabric with precision and care.",
  },
  {
    id: "bridal-party-wear",
    icon: <Star size={28} />,
    title: "Bridal & Party Wear",
    desc: "Exquisite lehengas, saree blouses, anarkalis and festive ensembles.",
  },
  {
    id: "blouse-design",
    icon: <Sparkles size={28} />,
    title: "Blouse Design & Stitching",
    desc: "Intricate patterns, various necklines and back designs for every occasion.",
  },
  {
    id: "alterations",
    icon: <RefreshCw size={28} />,
    title: "Alterations & Repairs",
    desc: "Expert adjustments to ensure your cherished outfits fit perfectly.",
  },
];

const testimonials = [
  {
    id: "priya",
    name: "Priya Krishnamurthy",
    text: "Meena ji transformed my dream bridal look into reality! The stitching quality is unmatched and the attention to detail is truly exceptional.",
    rating: 5,
  },
  {
    id: "ananya",
    name: "Ananya Reddy",
    text: "I've been coming here for all my blouse stitching for the past 3 years. Every single time, the work is flawless and delivered on time.",
    rating: 5,
  },
  {
    id: "sunita",
    name: "Sunita Sharma",
    text: "Best boutique in Adugodi! The designer lehenga they stitched for my daughter's wedding was absolutely stunning. Highly recommended!",
    rating: 5,
  },
  {
    id: "deepa",
    name: "Deepa Nair",
    text: "Affordable pricing without compromising on quality. The alterations were done so neatly you can't tell the garment was ever changed.",
    rating: 5,
  },
];

const galleryImages = [
  {
    src: "/assets/generated/gallery-bridal-1.dim_600x800.jpg",
    label: "Bridal Wear",
  },
  {
    src: "/assets/generated/gallery-party-1.dim_600x800.jpg",
    label: "Party Wear",
  },
  {
    src: "/assets/generated/gallery-casual-1.dim_600x800.jpg",
    label: "Casual Wear",
  },
];

export default function Home() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Hero */}
      <section
        className="relative min-h-[92vh] flex items-center overflow-hidden"
        style={{ backgroundColor: "#2A1A14" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-model.dim_1200x800.jpg')",
            backgroundPosition: "center right",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(42,26,20,0.92) 0%, rgba(42,26,20,0.75) 50%, rgba(42,26,20,0.1) 100%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-body text-xs uppercase tracking-[0.3em] mb-4"
              style={{ color: "#C7A24A" }}
            >
              Boutique in Adugodi, Bangalore
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl md:text-7xl leading-tight font-medium mb-6"
              style={{ color: "#F3E8D6" }}
            >
              Elegant Designs.
              <br />
              <em style={{ color: "#C7A24A" }}>Perfect Fit.</em>
              <br />
              Just for You.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="font-body text-sm md:text-base leading-relaxed mb-8"
              style={{ color: "rgba(243,232,214,0.8)" }}
            >
              Custom stitching, bridal &amp; party wear, and designer outfits
              crafted with love in the heart of Bengaluru.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/contact"
                data-ocid="hero.primary_button"
                className="font-body text-sm uppercase tracking-widest px-8 py-3 rounded font-semibold shadow-gold transition-all hover:opacity-90"
                style={{ backgroundColor: "#C7A24A", color: "#2A1A14" }}
              >
                Visit Store
              </Link>
              <a
                href="tel:+917204282106"
                data-ocid="hero.secondary_button"
                className="font-body text-sm uppercase tracking-widest px-8 py-3 rounded font-semibold border-2 transition-all hover:bg-white/10"
                style={{ borderColor: "#F3E8D6", color: "#F3E8D6" }}
              >
                Call Now
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20" style={{ backgroundColor: "#FAF3E6" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p
              className="font-body text-xs uppercase tracking-[0.3em] mb-2"
              style={{ color: "#C7A24A" }}
            >
              What We Offer
            </p>
            <h2
              className="font-display text-4xl md:text-5xl"
              style={{ color: "#5A0F1B" }}
            >
              Our Services
            </h2>
            <div
              className="w-16 h-0.5 mx-auto mt-4"
              style={{ backgroundColor: "#C7A24A" }}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-lg p-8 text-center shadow-card hover:shadow-lg transition-shadow"
                style={{ backgroundColor: "#fff", border: "1px solid #E2D3BF" }}
              >
                <div
                  className="flex items-center justify-center w-14 h-14 rounded-full mx-auto mb-5"
                  style={{
                    backgroundColor: "rgba(90,15,27,0.08)",
                    color: "#5A0F1B",
                  }}
                >
                  {s.icon}
                </div>
                <h3
                  className="font-display text-xl font-semibold mb-3"
                  style={{ color: "#5A0F1B" }}
                >
                  {s.title}
                </h3>
                <p
                  className="font-body text-sm leading-relaxed"
                  style={{ color: "#6C5A4F" }}
                >
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/services"
              data-ocid="services.link"
              className="inline-flex items-center gap-2 font-body text-sm uppercase tracking-widest font-semibold hover:gap-3 transition-all"
              style={{ color: "#5A0F1B" }}
            >
              View All Services <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Strip */}
      <section className="py-20" style={{ backgroundColor: "#F3E8D6" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p
              className="font-body text-xs uppercase tracking-[0.3em] mb-2"
              style={{ color: "#C7A24A" }}
            >
              Our Work
            </p>
            <h2
              className="font-display text-4xl md:text-5xl"
              style={{ color: "#5A0F1B" }}
            >
              Featured Gallery
            </h2>
            <div
              className="w-16 h-0.5 mx-auto mt-4"
              style={{ backgroundColor: "#C7A24A" }}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {galleryImages.map((img, i) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative overflow-hidden rounded-xl group cursor-pointer"
                style={{ aspectRatio: "3/4" }}
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 flex items-end p-5 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(90,15,27,0.75) 0%, transparent 60%)",
                  }}
                >
                  <span
                    className="font-body text-sm uppercase tracking-widest font-semibold"
                    style={{ color: "#F3E8D6" }}
                  >
                    {img.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/gallery"
              data-ocid="gallery.link"
              className="inline-flex items-center gap-2 font-body text-sm uppercase tracking-widest font-semibold hover:gap-3 transition-all"
              style={{ color: "#5A0F1B" }}
            >
              View Full Gallery <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20" style={{ backgroundColor: "#5A0F1B" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p
              className="font-body text-xs uppercase tracking-[0.3em] mb-2"
              style={{ color: "#C7A24A" }}
            >
              Happy Clients
            </p>
            <h2
              className="font-display text-4xl md:text-5xl"
              style={{ color: "#F3E8D6" }}
            >
              Client Testimonials
            </h2>
            <div
              className="w-16 h-0.5 mx-auto mt-4"
              style={{ backgroundColor: "#C7A24A" }}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                data-ocid={`testimonials.item.${i + 1}`}
                className="rounded-lg p-6"
                style={{
                  backgroundColor: "rgba(243,232,214,0.08)",
                  border: "1px solid rgba(243,232,214,0.15)",
                }}
              >
                <p
                  className="font-display text-4xl font-bold mb-3 leading-none"
                  style={{ color: "#C7A24A" }}
                >
                  &ldquo;
                </p>
                <p
                  className="font-body text-sm leading-relaxed mb-5"
                  style={{ color: "rgba(243,232,214,0.85)" }}
                >
                  {t.text}
                </p>
                <div className="flex gap-1 mb-2">
                  {Array.from({ length: t.rating }, (_, starIdx) => (
                    <Star
                      key={`${t.id}-star-${starIdx}`}
                      size={12}
                      fill="#C7A24A"
                      stroke="none"
                    />
                  ))}
                </div>
                <p
                  className="font-body text-xs uppercase tracking-widest font-semibold"
                  style={{ color: "#C7A24A" }}
                >
                  {t.name}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="py-16 text-center"
        style={{ backgroundColor: "#F3E8D6", borderTop: "1px solid #E2D3BF" }}
      >
        <div className="max-w-2xl mx-auto px-4">
          <h2
            className="font-display text-3xl md:text-4xl mb-4"
            style={{ color: "#5A0F1B" }}
          >
            Book Your Appointment Today
          </h2>
          <p className="font-body text-sm mb-8" style={{ color: "#6C5A4F" }}>
            Visit us at Adugodi, Bengaluru or call to discuss your dream outfit.
          </p>
          <a
            href="tel:+917204282106"
            data-ocid="cta.primary_button"
            className="inline-block font-body text-sm uppercase tracking-widest px-10 py-4 rounded font-semibold shadow-gold transition-all hover:opacity-90"
            style={{ backgroundColor: "#C7A24A", color: "#2A1A14" }}
          >
            +91 72042 82106
          </a>
        </div>
      </section>
    </div>
  );
}
