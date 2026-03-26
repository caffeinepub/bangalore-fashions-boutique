import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Category = "All" | "Bridal" | "Party Wear" | "Casual Wear";

const images = [
  {
    src: "/assets/generated/gallery-customer-3.dim_600x800.jpg",
    alt: "Bridal Lehenga Customer",
    category: "Bridal",
  },
  {
    src: "/assets/generated/gallery-bridal-1.dim_600x800.jpg",
    alt: "Bridal Lehenga",
    category: "Bridal",
  },
  {
    src: "/assets/generated/gallery-bridal-2.dim_600x800.jpg",
    alt: "Bridal Anarkali",
    category: "Bridal",
  },
  {
    src: "/assets/generated/gallery-customer-1.dim_600x800.jpg",
    alt: "Party Wear Customer",
    category: "Party Wear",
  },
  {
    src: "/assets/generated/gallery-party-1.dim_600x800.jpg",
    alt: "Party Wear Gown",
    category: "Party Wear",
  },
  {
    src: "/assets/generated/gallery-customer-2.dim_600x800.jpg",
    alt: "Silk Saree Customer",
    category: "Party Wear",
  },
  {
    src: "/assets/generated/gallery-party-2.dim_600x800.jpg",
    alt: "Party Wear Saree",
    category: "Party Wear",
  },
  {
    src: "/assets/generated/gallery-customer-4.dim_600x800.jpg",
    alt: "Anarkali Suit Customer",
    category: "Casual Wear",
  },
  {
    src: "/assets/generated/gallery-casual-1.dim_600x800.jpg",
    alt: "Casual Kurti",
    category: "Casual Wear",
  },
  {
    src: "/assets/generated/gallery-customer-5.dim_600x800.jpg",
    alt: "Kurti Palazzo Customer",
    category: "Casual Wear",
  },
  {
    src: "/assets/generated/gallery-casual-2.dim_600x800.jpg",
    alt: "Casual Palazzo Set",
    category: "Casual Wear",
  },
  {
    src: "/assets/generated/gallery-customer-6.dim_600x800.jpg",
    alt: "Designer Blouse Customer",
    category: "Bridal",
  },
  {
    src: "/assets/generated/gallery-blouse-1.dim_600x600.jpg",
    alt: "Designer Blouse",
    category: "Bridal",
  },
];

const categories: Category[] = ["All", "Bridal", "Party Wear", "Casual Wear"];

export default function Gallery() {
  const [active, setActive] = useState<Category>("All");

  const filtered =
    active === "All" ? images : images.filter((img) => img.category === active);

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero */}
      <section
        className="py-20 text-center"
        style={{ backgroundColor: "#5A0F1B" }}
      >
        <p
          className="font-body text-xs uppercase tracking-[0.3em] mb-3"
          style={{ color: "#C7A24A" }}
        >
          Our Creations
        </p>
        <h1
          className="font-display text-5xl md:text-6xl font-medium"
          style={{ color: "#F3E8D6" }}
        >
          Gallery
        </h1>
        <div
          className="w-16 h-0.5 mx-auto mt-5"
          style={{ backgroundColor: "#C7A24A" }}
        />
      </section>

      <section className="py-16" style={{ backgroundColor: "#FAF3E6" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                data-ocid="gallery.tab"
                className={`font-body text-xs uppercase tracking-widest px-5 py-2 rounded-full border transition-all ${
                  active === cat ? "shadow-sm" : "hover:opacity-80"
                }`}
                style={
                  active === cat
                    ? {
                        backgroundColor: "#5A0F1B",
                        borderColor: "#5A0F1B",
                        color: "#F3E8D6",
                      }
                    : {
                        backgroundColor: "transparent",
                        borderColor: "#E2D3BF",
                        color: "#6C5A4F",
                      }
                }
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((img) => (
                <motion.div
                  key={img.src}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  className="relative overflow-hidden rounded-xl group"
                  style={{ border: "1px solid #E2D3BF" }}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{
                      aspectRatio: img.src.includes("600x600") ? "1/1" : "3/4",
                    }}
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(90,15,27,0.8) 0%, transparent 60%)",
                    }}
                  >
                    <span
                      className="font-body text-xs uppercase tracking-widest font-semibold"
                      style={{ color: "#C7A24A" }}
                    >
                      {img.category}
                    </span>
                    <span
                      className="font-body text-sm font-medium"
                      style={{ color: "#F3E8D6" }}
                    >
                      {img.alt}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20" data-ocid="gallery.empty_state">
              <p className="font-body text-sm" style={{ color: "#6C5A4F" }}>
                No images in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
