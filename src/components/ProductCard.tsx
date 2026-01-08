import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";
import { ContactModal } from "./ContactModal";

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  rating: number;
  tag?: string;
}

interface ProductCardProps {
  product: Product;
  index: number;
}

const availableSizes = ["S", "M", "L", "XL", "XXL", "XXXL", "XXXXL"];

export const ProductCard = ({ product, index }: ProductCardProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: index * 0.08 }}
        className="group"
      >
        <div
          onClick={() => setIsModalOpen(true)}
          className="card-premium overflow-hidden cursor-pointer"
        >
          {/* Image */}
          <div className="relative aspect-[3/4] overflow-hidden">
            <motion.img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300 flex items-center justify-center">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileHover={{ opacity: 1, y: 0 }}
                className="text-primary-foreground font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                Contact for Price
              </motion.span>
            </div>

            {/* Tag */}
            {product.tag && (
              <div className="absolute top-3 left-3 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-medium sticker-float">
                {product.tag}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-4">
            <h4 className="font-display text-lg mb-1 group-hover:text-accent transition-colors">
              {product.name}
            </h4>
            <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
              {product.description}
            </p>
            
            {/* Rating */}
            <div className="flex items-center gap-1 mb-3">
              <Star className="w-4 h-4 fill-highlight text-highlight" />
              <span className="text-sm font-medium">{product.rating}</span>
            </div>

            {/* Available Sizes */}
            <div className="border-t border-border pt-3">
              <p className="text-xs text-muted-foreground mb-2">Available Sizes:</p>
              <div className="flex flex-wrap gap-1">
                {availableSizes.map((size) => (
                  <span
                    key={size}
                    className="text-xs px-2 py-0.5 bg-muted rounded-md text-foreground/80"
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        productName={product.name}
      />
    </>
  );
};
