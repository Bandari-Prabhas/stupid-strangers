import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const collections = [
  { id: "shirts", name: "Shirts", count: "12 Styles", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=400&fit=crop" },
  { id: "pants", name: "Pants", count: "6 Styles", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=400&fit=crop" },
  { id: "trousers", name: "Trousers", count: "4 Styles", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=400&fit=crop" },
  { id: "tshirts", name: "T-Shirts", count: "5 Styles", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=400&fit=crop" },
  { id: "innerwear", name: "Inner Wear", count: "3 Styles", image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=600&h=400&fit=crop" },
  { id: "tracks", name: "Tracks", count: "3 Styles", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=400&fit=crop" },
  { id: "cargos", name: "Cargos", count: "3 Styles", image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=600&h=400&fit=crop" },
  { id: "accessories", name: "Accessories", count: "4 Styles", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=400&fit=crop" },
];

const CollectionsPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      <Navbar />
      <main className="pt-24 pb-20">
        <div className="container-custom">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
              Browse Our
            </p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-4">
              Collections
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Explore our complete range of premium men's fashion, curated for
              style and comfort.
            </p>
          </motion.div>

          {/* Collections Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {collections.map((collection, index) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link
                  to={`/collection/${collection.id}`}
                  className="group block card-premium overflow-hidden"
                >
                  <div className="relative aspect-[3/2] overflow-hidden">
                    <motion.img
                      src={collection.image}
                      alt={collection.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
                    <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                      <p className="text-primary-foreground/70 text-sm mb-2">
                        {collection.count}
                      </p>
                      <div className="flex items-center justify-between">
                        <h2 className="font-display text-2xl md:text-3xl text-primary-foreground">
                          {collection.name}
                        </h2>
                        <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center group-hover:bg-accent transition-colors">
                          <ArrowRight className="w-5 h-5 text-primary-foreground" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </motion.div>
  );
};

export default CollectionsPage;
