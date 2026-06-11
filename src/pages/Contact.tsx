import { useState } from "react";
import { Send, MessageCircle, Mail, MapPin } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { motion } from "framer-motion";
import axios from "axios";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email"),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

// ✅ SLOW FADE + BLINK ANIMATION
const fadeBlink = {
  hidden: { opacity: 0, y: 80 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.6, // ⬅️ slow smooth animation
      ease: "easeOut"
    }
  }
};

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    try {
  await axios.post("http://localhost:5000/contact", {
    name: form.name,
    email: form.email,
    message: form.message,
  });

  alert("Message Sent Successfully");

  setForm({
    name: "",
    email: "",
    message: "",
  });

} catch (error) {
  console.error(error);
  alert("Failed to send message");
}

    setErrors({});
    toast.success("Message sent! We'll get back to you soon 💖");
    setForm({ name: "", email: "", message: "" });
  };

  const whatsappUrl = `https://wa.me/919999999999?text=${encodeURIComponent(
    "Hi She Shine! I have a query."
  )}`;

  return (
    <div>
      
      {/* HERO */}
      <section className="gradient-hero py-20">
        <motion.div
          className="container mx-auto px-4 text-center"
          variants={fadeBlink}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Get in Touch ✨
          </h1>
          <p className="text-muted-foreground text-lg">
            We'd love to hear from you!
          </p>
        </motion.div>
      </section>

      {/* MAIN SECTION */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">

          {/* LEFT FORM */}
          <motion.div
            variants={fadeBlink}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false }}
          >
            <h2 className="text-2xl font-bold mb-6">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full bg-card border rounded-xl px-4 py-3"
                />
                {errors.name && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="w-full bg-card border rounded-xl px-4 py-3"
                />
                {errors.email && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <textarea
                  placeholder="Your Message"
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full bg-card border rounded-xl px-4 py-3"
                />
                {errors.message && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.message}
                  </p>
                )}
              </div>

              <button className="bg-primary text-white px-6 py-3 rounded-full flex items-center gap-2">
                <Send size={16} /> Send Message
              </button>
            </form>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            className="space-y-6"
            variants={fadeBlink}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-2xl font-bold mb-6">
              Other Ways to Reach Us
            </h2>

            {/* WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-card rounded-2xl shadow-soft"
            >
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                <MessageCircle size={22} />
              </div>
              <div>
                <h3 className="font-semibold">WhatsApp</h3>
                <p className="text-sm text-muted-foreground">
                  Chat with us directly
                </p>
              </div>
            </a>

            {/* Email */}
            <div className="flex items-center gap-4 p-4 bg-card rounded-2xl shadow-soft">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Mail size={22} />
              </div>
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-sm text-muted-foreground">
                  hello@sheshine.com
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4 p-4 bg-card rounded-2xl shadow-soft">
              <div className="w-12 h-12 rounded-full bg-lavender flex items-center justify-center">
                <MapPin size={22} />
              </div>
              <div>
                <h3 className="font-semibold">Location</h3>
                <p className="text-sm text-muted-foreground">
                  Tenali, India
                </p>
              </div>
            </div>

          </motion.div>

        </div>

        {/* MAP (UNCHANGED — ONLY ANIMATION WRAP) */}
        <motion.div
          className="container mx-auto px-4 mt-10"
          variants={fadeBlink}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false }}
          transition={{ delay: 0.4 }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3829.8322843375136!2d80.45363817490882!3d16.280364084430193!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4a0b007d02d9f5%3A0x57e319f3edbe430a!2sSheshine%20accessories!5e0!3m2!1sen!2sin!4v1775570027251!5m2!1sen!2sin"
            width="100%"
            height="500"
            className="rounded-xl"
          ></iframe>
        </motion.div>

      </section>
    </div>
  );
};

export default Contact;