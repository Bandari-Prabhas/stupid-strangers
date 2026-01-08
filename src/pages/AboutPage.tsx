import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Award, Users, Heart, Sparkles } from "lucide-react";

const values = [
  {
    icon: Award,
    title: "Quality First",
    description: "Every piece is carefully selected to meet our high standards of craftsmanship and durability.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description: "Your satisfaction is our priority. We're here to help you look and feel your best.",
  },
  {
    icon: Heart,
    title: "Passion for Fashion",
    description: "We live and breathe men's fashion, staying ahead of trends while honoring timeless style.",
  },
  {
    icon: Sparkles,
    title: "Unique Selection",
    description: "Curated collections you won't find elsewhere, handpicked from the finest manufacturers.",
  },
];

const AboutPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 bg-gradient-hero">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
                About Us
              </p>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
                Where Style Meets
                <br />
                <span className="italic">Substance</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Stupid Strangers was born from a simple belief: every man deserves
                access to quality fashion without compromise. What started as a
                passion project has grown into a trusted destination for discerning
                gentlemen.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=800&fit=crop"
                  alt="Our showroom"
                  className="rounded-2xl shadow-large w-full"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h2 className="font-display text-3xl md:text-4xl mb-6">Our Story</h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  For over a decade, Stupid Strangers has been more than just a
                  showroom – it's been a destination for men who appreciate the
                  finer things in fashion. Our journey began with a simple idea:
                  create a space where quality, style, and personal service come
                  together.
                </p>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  We've personally curated every item in our collection, working
                  directly with trusted manufacturers to bring you pieces that
                  combine timeless elegance with contemporary trends.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, we're proud to have dressed thousands of satisfied
                  customers, from first job interviews to wedding days, and
                  everything in between.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-cream">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-3xl md:text-4xl mb-4">
                What We Stand For
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Our values guide everything we do, from selecting products to
                serving our customers.
              </p>
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
                    <value.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="font-display text-xl mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-primary text-primary-foreground text-center">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display text-3xl md:text-4xl mb-4">
                Visit Our Showroom
              </h2>
              <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
                Experience the difference in person. Our team is ready to help you
                find the perfect pieces for your wardrobe.
              </p>
              <a
                href="/contact"
                className="inline-block px-8 py-4 bg-accent text-accent-foreground rounded-full font-medium hover:shadow-glow transition-all duration-300"
              >
                Get in Touch
              </a>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </motion.div>
  );
};

export default AboutPage;
