import gallery1 from "@/assets/gallery-1.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import { Sparkles, Heart, Gem } from "lucide-react";
import { motion } from "framer-motion";

const values = [
  { icon: Sparkles, title: "Trendy Designs", desc: "Curated Korean-style accessories that keep you ahead of every trend." },
  { icon: Heart, title: "Affordable Luxury", desc: "Premium quality at prices that make you smile. Beauty shouldn't break the bank." },
  { icon: Gem, title: "Top Quality", desc: "Each piece is carefully selected for durability, comfort, and style." },
];

// 🔥 animation reusable
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 }
  }
};

const About = () => (
  <div>

    {/* HERO */}
    <section className="gradient-hero py-20">
      <motion.div
        className="container mx-auto px-4 text-center"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Story ✨</h1>
        <h1 className="text-muted-foreground text-lg max-w-2xl mx-auto">
          She Shine was born from a love for beautiful, trendy Korean-style accessories.
        </h1>
      </motion.div>
    </section>

    {/* SECTION 1 */}
    <section className="container mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* IMAGE */}
        <motion.div
          className="rounded-2xl overflow-hidden shadow-soft"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <img src={gallery1} className="w-full object-cover" />
        </motion.div>

        {/* TEXT */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4">Why She Shine?</h2>
          <h1 className="text-muted-foreground mb-4">
            We started She Shine with a simple belief: every girl deserves accessories that make her feel special.
          </h1>
          <h1 className="text-muted-foreground">
            Every piece is handpicked to bring you the latest trends.
          </h1>
        </motion.div>

      </div>
    </section>

    {/* CARDS */}
    <section className="bg-card py-16">
      <div className="container mx-auto px-4">
        
        <motion.h2
          className="text-3xl text-center mb-10"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          What We Stand For
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <motion.div
              key={i}
              className="p-6 text-center rounded-2xl bg-background shadow-soft"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <v.icon size={24} />
              </div>
              <h3 className="font-semibold">{v.title}</h3>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* LAST SECTION */}
    <section className="container mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* IMAGE */}
        <motion.div
          className="rounded-2xl overflow-hidden shadow-soft"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <img src={gallery3} className="w-full object-cover" />
        </motion.div>

        {/* TEXT */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4">
            Korean Aesthetic, Indian Hearts
          </h2>
          <h1 className="text-muted-foreground">
            We bring the charm of Korean fashion accessories to your doorstep.
          </h1>
        </motion.div>

      </div>
    </section>

  </div>
);

export default About;