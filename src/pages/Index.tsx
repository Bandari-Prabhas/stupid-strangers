import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { HeroCarousel } from "@/components/HeroCarousel";
import { Statistics } from "@/components/Statistics";
import { Collections } from "@/components/Collections";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

const Index = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      <Navbar />
      <main>
        <Hero />
        <HeroCarousel />
        <Statistics />
        <Collections />
        
        {/* About Preview Section */}
        <section id="about" className="section-padding bg-cream">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
                  Our Story
                </p>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
                  Fashion That<br />
                  <span className="italic">Speaks</span>
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  At Stupid Strangers, we believe in quality over quantity. Our carefully
                  curated collection brings you the finest men's fashion from trusted
                  manufacturers, ensuring every piece meets our high standards.
                </p>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  With over a decade of experience, we've dressed thousands of
                  gentlemen who appreciate the art of dressing well. Visit our
                  showroom to experience the difference.
                </p>
                <a href="/about" className="btn-primary inline-block">
                  Learn More
                </a>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <img
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=800&fit=crop"
                  alt="Our showroom"
                  className="rounded-2xl shadow-large w-full"
                />
                <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-large">
                  <p className="font-display text-3xl mb-1">10+</p>
                  <p className="text-sm text-primary-foreground/70">Years of Excellence</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </motion.div>
  );
};

export default Index;
