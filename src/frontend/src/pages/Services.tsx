import { RefreshCw, Scissors, ShoppingBag, Sparkles, Star } from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    id: "custom-stitching",
    icon: <Scissors size={36} />,
    title: "Custom Stitching",
    subtitle: "Tailored to Perfection",
    desc: "Bring your own fabric and let us craft an outfit that fits you like a dream. From casual kurtis to formal salwar suits, we handle every style with meticulous precision. Each garment is measured multiple times and fitted to your exact body shape.",
    highlights: [
      "All fabric types accepted",
      "Multiple fittings included",
      "7–10 day turnaround",
    ],
  },
  {
    id: "bridal-party-wear",
    icon: <Star size={36} />,
    title: "Bridal & Party Wear",
    subtitle: "Your Special Moments Deserve the Best",
    desc: "Look breathtaking on your most important days. We specialize in designer lehengas, heavily embroidered saree blouses, silk anarkalis, and reception gowns. Our bridal work has adorned hundreds of brides across Bengaluru.",
    highlights: [
      "Designer lehengas & anarkalis",
      "Bridal blouse embroidery",
      "Rush orders available",
    ],
  },
  {
    id: "blouse-design",
    icon: <Sparkles size={36} />,
    title: "Blouse Design & Stitching",
    subtitle: "The Perfect Blouse for Every Saree",
    desc: "A well-stitched blouse can transform any saree. We offer a wide range of neckline options — boat neck, keyhole, sweetheart, halter, and more — along with intricate back designs, mirror work, and embellishments.",
    highlights: [
      "15+ neckline styles",
      "Mirror & zari work",
      "Express stitching available",
    ],
  },
  {
    id: "alterations",
    icon: <RefreshCw size={36} />,
    title: "Alterations & Repairs",
    subtitle: "New Life for Your Favourite Outfits",
    desc: "Whether it's resizing a garment after weight change or repairing a torn seam, we handle all types of alterations with the same care as a new creation. No alteration is too small or too complex for us.",
    highlights: [
      "Resizing & reshaping",
      "Zip & hook replacements",
      "Invisible repairs",
    ],
  },
  {
    id: "daily-wear",
    icon: <ShoppingBag size={36} />,
    title: "Daily Wear Collections",
    subtitle: "Comfortable & Stylish Every Day",
    desc: "Explore our curated range of ready-to-wear and made-to-order casual collections. From comfortable cotton kurti sets to elegant palazzo combos, we have something for every woman's daily wardrobe.",
    highlights: [
      "Cotton & linen options",
      "Kurti & palazzo sets",
      "Custom prints on request",
    ],
  },
];

export default function Services() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Hero */}
      <section
        className="py-20 text-center"
        style={{ backgroundColor: "#5A0F1B" }}
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-body text-xs uppercase tracking-[0.3em] mb-3"
          style={{ color: "#C7A24A" }}
        >
          What We Do
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl md:text-6xl font-medium"
          style={{ color: "#F3E8D6" }}
        >
          Our Services
        </motion.h1>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-16 h-0.5 mx-auto mt-5"
          style={{ backgroundColor: "#C7A24A" }}
        />
      </section>

      {/* Services list */}
      <section className="py-20" style={{ backgroundColor: "#FAF3E6" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {services.map((s) => (
            <motion.article
              key={s.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-xl p-8 md:p-10 shadow-card"
              style={{ backgroundColor: "#fff", border: "1px solid #E2D3BF" }}
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div
                  className="flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-full"
                  style={{
                    backgroundColor: "rgba(90,15,27,0.08)",
                    color: "#5A0F1B",
                  }}
                >
                  {s.icon}
                </div>
                <div className="flex-1">
                  <p
                    className="font-body text-xs uppercase tracking-widest mb-1"
                    style={{ color: "#C7A24A" }}
                  >
                    {s.subtitle}
                  </p>
                  <h2
                    className="font-display text-2xl md:text-3xl font-semibold mb-3"
                    style={{ color: "#5A0F1B" }}
                  >
                    {s.title}
                  </h2>
                  <p
                    className="font-body text-sm leading-relaxed mb-5"
                    style={{ color: "#6C5A4F" }}
                  >
                    {s.desc}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {s.highlights.map((h) => (
                      <li
                        key={h}
                        className="font-body text-xs px-3 py-1 rounded-full"
                        style={{
                          backgroundColor: "rgba(90,15,27,0.08)",
                          color: "#5A0F1B",
                        }}
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 text-center"
        style={{ backgroundColor: "#F3E8D6" }}
      >
        <h2
          className="font-display text-3xl md:text-4xl mb-4"
          style={{ color: "#5A0F1B" }}
        >
          Ready to Create Your Dream Outfit?
        </h2>
        <p className="font-body text-sm mb-8" style={{ color: "#6C5A4F" }}>
          Call us or walk in — we'd love to discuss your ideas.
        </p>
        <a
          href="tel:+917204282106"
          data-ocid="services.primary_button"
          className="inline-block font-body text-sm uppercase tracking-widest px-10 py-4 rounded font-semibold shadow-gold hover:opacity-90 transition-opacity"
          style={{ backgroundColor: "#C7A24A", color: "#2A1A14" }}
        >
          Call +91 72042 82106
        </a>
      </section>
    </div>
  );
}
