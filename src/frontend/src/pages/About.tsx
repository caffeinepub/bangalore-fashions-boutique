import { Award, Gem, Heart, Users } from "lucide-react";
import { motion } from "motion/react";

const values = [
  {
    id: "craftsmanship",
    icon: <Award size={24} />,
    title: "Craftsmanship",
    desc: "Every stitch is placed with intention. We believe clothing is an art form.",
  },
  {
    id: "personalization",
    icon: <Heart size={24} />,
    title: "Personalization",
    desc: "Your style, your vision — we bring it to life exactly as you imagine it.",
  },
  {
    id: "quality",
    icon: <Gem size={24} />,
    title: "Quality",
    desc: "Only the finest threads and techniques grace each garment we create.",
  },
  {
    id: "satisfaction",
    icon: <Users size={24} />,
    title: "Customer Satisfaction",
    desc: "We aren't happy until you are. Your smile is our greatest reward.",
  },
];

export default function About() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Hero */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ backgroundColor: "#2A1A14" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('/assets/generated/about-boutique-new.dim_800x600.jpg')",
          }}
        />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-body text-xs uppercase tracking-[0.3em] mb-3"
            style={{ color: "#C7A24A" }}
          >
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl md:text-6xl font-medium"
            style={{ color: "#F3E8D6" }}
          >
            About Us
          </motion.h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-20" style={{ backgroundColor: "#FAF3E6" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="/assets/generated/about-boutique-new.dim_800x600.jpg"
                alt="Bangalore Fashions Boutique interior"
                className="rounded-xl w-full object-cover shadow-card"
                style={{ aspectRatio: "4/3" }}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p
                className="font-body text-xs uppercase tracking-[0.3em] mb-3"
                style={{ color: "#C7A24A" }}
              >
                Founded with Passion
              </p>
              <h2
                className="font-display text-4xl md:text-5xl font-medium mb-6"
                style={{ color: "#5A0F1B" }}
              >
                Meet Meena Devi
              </h2>
              <div
                className="space-y-4 font-body text-sm leading-relaxed"
                style={{ color: "#6C5A4F" }}
              >
                <p>
                  Bangalore Fashions Boutique was born from a lifelong love
                  affair with Indian textiles and the art of tailoring. Founded
                  by <strong style={{ color: "#5A0F1B" }}>Meena Devi</strong>, a
                  passionate designer with over{" "}
                  <strong style={{ color: "#5A0F1B" }}>
                    8 years of experience
                  </strong>
                  , the boutique started as a dream to give every woman in
                  Bengaluru access to beautifully crafted, perfectly fitted
                  clothing.
                </p>
                <p>
                  Growing up watching her grandmother weave magic with a needle
                  and thread, Meena always knew fashion was her calling. After
                  completing her diploma in Fashion Design and apprenticing with
                  renowned tailors in the city, she opened her own boutique in
                  the vibrant neighborhood of Adugodi in 2016.
                </p>
                <p>
                  Today, Bangalore Fashions Boutique is a trusted name for
                  brides, working women, and fashion-forward individuals across
                  Bengaluru. Every outfit that leaves this boutique carries
                  Meena's signature — a blend of traditional craftsmanship and
                  contemporary sensibility.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20" style={{ backgroundColor: "#F3E8D6" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p
              className="font-body text-xs uppercase tracking-[0.3em] mb-2"
              style={{ color: "#C7A24A" }}
            >
              What We Stand For
            </p>
            <h2
              className="font-display text-4xl md:text-5xl"
              style={{ color: "#5A0F1B" }}
            >
              Our Values
            </h2>
            <div
              className="w-16 h-0.5 mx-auto mt-4"
              style={{ backgroundColor: "#C7A24A" }}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center p-8 rounded-xl shadow-card"
                style={{ backgroundColor: "#fff", border: "1px solid #E2D3BF" }}
              >
                <div
                  className="inline-flex items-center justify-center w-12 h-12 rounded-full mb-4"
                  style={{
                    backgroundColor: "rgba(90,15,27,0.08)",
                    color: "#5A0F1B",
                  }}
                >
                  {v.icon}
                </div>
                <h3
                  className="font-display text-xl mb-2"
                  style={{ color: "#5A0F1B" }}
                >
                  {v.title}
                </h3>
                <p
                  className="font-body text-sm leading-relaxed"
                  style={{ color: "#6C5A4F" }}
                >
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
