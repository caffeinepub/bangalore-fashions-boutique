import { CheckCircle, Clock, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useActor } from "../hooks/useActor";

export default function Contact() {
  const { actor } = useActor();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) {
      setError("Please fill in all fields.");
      return;
    }
    if (!actor) {
      setError("Not connected. Please try again.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await actor.submitContact(form.name, form.phone, form.message);
      setSuccess(true);
      setForm({ name: "", phone: "", message: "" });
    } catch {
      setError("Something went wrong. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-16 md:pt-20">
      <section
        className="py-20 text-center"
        style={{ backgroundColor: "#5A0F1B" }}
      >
        <p
          className="font-body text-xs uppercase tracking-[0.3em] mb-3"
          style={{ color: "#C7A24A" }}
        >
          Reach Us
        </p>
        <h1
          className="font-display text-5xl md:text-6xl font-medium"
          style={{ color: "#F3E8D6" }}
        >
          Contact Us
        </h1>
        <div
          className="w-16 h-0.5 mx-auto mt-5"
          style={{ backgroundColor: "#C7A24A" }}
        />
      </section>

      <section className="py-20" style={{ backgroundColor: "#FAF3E6" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2
                className="font-display text-3xl md:text-4xl font-medium mb-8"
                style={{ color: "#5A0F1B" }}
              >
                Visit Our Boutique
              </h2>
              <div className="space-y-6 mb-10">
                <div className="flex gap-4 items-start">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: "rgba(90,15,27,0.1)",
                      color: "#5A0F1B",
                    }}
                  >
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p
                      className="font-body text-xs uppercase tracking-widest font-semibold mb-1"
                      style={{ color: "#C7A24A" }}
                    >
                      Address
                    </p>
                    <p
                      className="font-body text-sm leading-relaxed"
                      style={{ color: "#6C5A4F" }}
                    >
                      3/7, 1st Cross Rd, near Ganesh Temple,
                      <br />
                      Nanjappa Layout, Adugodi,
                      <br />
                      Bengaluru, Karnataka — 560030
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: "rgba(90,15,27,0.1)",
                      color: "#5A0F1B",
                    }}
                  >
                    <Phone size={18} />
                  </div>
                  <div>
                    <p
                      className="font-body text-xs uppercase tracking-widest font-semibold mb-1"
                      style={{ color: "#C7A24A" }}
                    >
                      Phone
                    </p>
                    <a
                      href="tel:+917204282106"
                      data-ocid="contact.primary_button"
                      className="font-body text-sm font-semibold hover:underline"
                      style={{ color: "#5A0F1B" }}
                    >
                      +91 72042 82106
                    </a>
                    <p
                      className="font-body text-xs mt-0.5"
                      style={{ color: "#6C5A4F" }}
                    >
                      Tap to call
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: "rgba(90,15,27,0.1)",
                      color: "#5A0F1B",
                    }}
                  >
                    <Clock size={18} />
                  </div>
                  <div>
                    <p
                      className="font-body text-xs uppercase tracking-widest font-semibold mb-1"
                      style={{ color: "#C7A24A" }}
                    >
                      Business Hours
                    </p>
                    <p
                      className="font-body text-sm"
                      style={{ color: "#6C5A4F" }}
                    >
                      Monday – Sunday
                    </p>
                    <p
                      className="font-body text-sm font-semibold"
                      style={{ color: "#5A0F1B" }}
                    >
                      10:30 AM – 8:30 PM
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="rounded-xl overflow-hidden"
                style={{ border: "1px solid #E2D3BF" }}
              >
                <iframe
                  title="Bangalore Fashions Boutique Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.599810559064!2d77.60285731482126!3d12.934521290880754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15c6c4cfb1d9%3A0xb3c7ade4e0d10c3!2sAdugodi%2C+Bengaluru%2C+Karnataka!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div
                className="rounded-xl p-8 md:p-10"
                style={{ backgroundColor: "#5A0F1B" }}
                data-ocid="contact.modal"
              >
                <h2
                  className="font-display text-3xl font-medium mb-2"
                  style={{ color: "#F3E8D6" }}
                >
                  Send an Enquiry
                </h2>
                <p
                  className="font-body text-sm mb-8"
                  style={{ color: "rgba(243,232,214,0.7)" }}
                >
                  We'll get back to you as soon as possible.
                </p>

                {success ? (
                  <div
                    className="flex flex-col items-center text-center py-10 gap-4"
                    data-ocid="contact.success_state"
                  >
                    <CheckCircle size={48} style={{ color: "#C7A24A" }} />
                    <h3
                      className="font-display text-2xl"
                      style={{ color: "#F3E8D6" }}
                    >
                      Message Sent!
                    </h3>
                    <p
                      className="font-body text-sm"
                      style={{ color: "rgba(243,232,214,0.75)" }}
                    >
                      Thank you for reaching out. We'll be in touch shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSuccess(false)}
                      className="font-body text-sm uppercase tracking-widest px-6 py-2 rounded font-semibold mt-2"
                      style={{ backgroundColor: "#C7A24A", color: "#2A1A14" }}
                    >
                      Send Another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block font-body text-xs uppercase tracking-widest mb-2"
                        style={{ color: "#C7A24A" }}
                      >
                        Your Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={form.name}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, name: e.target.value }))
                        }
                        placeholder="Priya Sharma"
                        data-ocid="contact.input"
                        className="w-full rounded px-4 py-3 font-body text-sm outline-none focus:ring-2"
                        style={{
                          backgroundColor: "rgba(243,232,214,0.12)",
                          border: "1px solid rgba(243,232,214,0.25)",
                          color: "#F3E8D6",
                        }}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block font-body text-xs uppercase tracking-widest mb-2"
                        style={{ color: "#C7A24A" }}
                      >
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, phone: e.target.value }))
                        }
                        placeholder="+91 XXXXX XXXXX"
                        data-ocid="contact.input"
                        className="w-full rounded px-4 py-3 font-body text-sm outline-none focus:ring-2"
                        style={{
                          backgroundColor: "rgba(243,232,214,0.12)",
                          border: "1px solid rgba(243,232,214,0.25)",
                          color: "#F3E8D6",
                        }}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="message"
                        className="block font-body text-xs uppercase tracking-widest mb-2"
                        style={{ color: "#C7A24A" }}
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        value={form.message}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, message: e.target.value }))
                        }
                        placeholder="Tell us about the outfit you have in mind..."
                        rows={4}
                        data-ocid="contact.textarea"
                        className="w-full rounded px-4 py-3 font-body text-sm outline-none focus:ring-2 resize-none"
                        style={{
                          backgroundColor: "rgba(243,232,214,0.12)",
                          border: "1px solid rgba(243,232,214,0.25)",
                          color: "#F3E8D6",
                        }}
                      />
                    </div>
                    {error && (
                      <p
                        className="font-body text-xs"
                        style={{ color: "#fca5a5" }}
                        data-ocid="contact.error_state"
                      >
                        {error}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={submitting}
                      data-ocid="contact.submit_button"
                      className="w-full font-body text-sm uppercase tracking-widest py-4 rounded font-semibold transition-opacity hover:opacity-90 disabled:opacity-60"
                      style={{ backgroundColor: "#C7A24A", color: "#2A1A14" }}
                    >
                      {submitting ? "Sending..." : "Send Enquiry"}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
