import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const collections = [
  {
    id: "shirts",
    name: "Shirts",
    description: "Premium cotton & linen collection",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop",
  },
  {
    id: "pants",
    name: "Pants",
    description: "Denim, cargo & formal styles",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop",
  },
  {
    id: "trousers",
    name: "Trousers",
    description: "Cotton & lycra comfort",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=800&fit=crop",
  },
  {
    id: "tshirts",
    name: "T-Shirts",
    description: "Hoodies, sweatshirts & more",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop",
  },
  {
    id: "innerwear",
    name: "Inner Wear",
    description: "Premium comfort essentials",
    image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=600&h=800&fit=crop",
  },
  {
    id: "tracks",
    name: "Tracks",
    description: "Sportswear & athleisure",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop",
  },
  {
    id: "cargos",
    name: "Cargos",
    description: "Utility meets style",
    image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=600&h=800&fit=crop",
  },
  {
    id: "accessories",
    name: "Accessories",
    description: "Belts, perfumes & wallets",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=800&fit=crop",
  },
];

const CollectionCard = ({
  collection,
  index,
}: {
  collection: (typeof collections)[0];
  index: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link
        to={`/collection/${collection.id}`}
        className="group block card-premium overflow-hidden"
      >
        <div className="relative aspect-[3/4] overflow-hidden">
          <motion.img
            src={collection.image}
            alt={collection.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-end p-6">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
            >
              <h3 className="font-display text-2xl md:text-3xl text-primary-foreground mb-2">
                {collection.name}
              </h3>
              <p className="text-primary-foreground/80 text-sm mb-4">
                {collection.description}
              </p>
              <div className="flex items-center gap-2 text-primary-foreground text-sm font-medium group-hover:gap-3 transition-all duration-300">
                <span>Explore</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export const Collections = () => {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section id="collections" className="section-padding bg-background">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Our Collections
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-4">
            Curated for You
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Discover our carefully selected range of premium men's fashion,
            crafted for the modern gentleman.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {collections.map((collection, index) => (
            <CollectionCard
              key={collection.id}
              collection={collection}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
