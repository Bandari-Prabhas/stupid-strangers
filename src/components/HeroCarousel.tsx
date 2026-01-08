import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Shirt, Star, Glasses, Award } from "lucide-react";

const carouselImages = [
  {
    url: "https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=1200&h=800&fit=crop",
    sticker: "New Arrival",
    stickerColor: "bg-accent",
  },
  {
    url: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1200&h=800&fit=crop",
    sticker: "Trending",
    stickerColor: "bg-highlight",
  },
  {
    url: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=1200&h=800&fit=crop",
    sticker: "Best Seller",
    stickerColor: "bg-primary",
  },
  {
    url: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1200&h=800&fit=crop",
    sticker: "Premium",
    stickerColor: "bg-olive",
  },
];

// Floating icons configuration
const floatingIcons = [
  { Icon: Shirt, label: "Premium Fabric", position: "top-8 left-8 md:top-12 md:left-12" },
  { Icon: Star, label: "Best Fit", position: "top-8 right-24 md:top-12 md:right-32" },
  { Icon: Glasses, label: "Trending Style", position: "bottom-20 left-8 md:bottom-24 md:left-12" },
  { Icon: Award, label: "New Arrival", position: "bottom-20 right-8 md:bottom-24 md:right-12" },
];

export const HeroCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 4000, stopOnInteraction: false }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    
    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="relative w-full overflow-hidden">
      <div className="embla" ref={emblaRef}>
        <div className="flex">
          {carouselImages.map((image, index) => (
            <div
              key={index}
              className="flex-[0_0_100%] min-w-0 relative aspect-[16/9] md:aspect-[21/9]"
            >
              <motion.div
                initial={{ scale: 1.1 }}
                animate={{ scale: selectedIndex === index ? 1 : 1.1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <img
                  src={image.url}
                  alt={`Fashion collection ${index + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </motion.div>

              {/* Floating Sticker */}
              <AnimatePresence>
                {selectedIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                    animate={{ opacity: 1, scale: 1, rotate: -6 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className={`absolute top-8 right-8 md:top-12 md:right-12 ${image.stickerColor} text-primary-foreground px-4 py-2 rounded-full font-medium text-sm md:text-base shadow-large sticker-float`}
                  >
                    {image.sticker}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Animated Floating Icons */}
              <AnimatePresence>
                {selectedIndex === index && floatingIcons.map((item, iconIndex) => (
                  <motion.div
                    key={iconIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ 
                      opacity: 0.85, 
                      y: [0, -8, 0],
                    }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ 
                      opacity: { duration: 0.5, delay: 0.4 + iconIndex * 0.1 },
                      y: { duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: iconIndex * 0.3 }
                    }}
                    className={`absolute ${item.position} flex flex-col items-center gap-1`}
                  >
                    <div className="bg-background/80 backdrop-blur-sm p-2 md:p-3 rounded-full shadow-lg">
                      <item.Icon className="w-4 h-4 md:w-5 md:h-5 text-accent" />
                    </div>
                    <span className="text-[10px] md:text-xs font-medium text-primary-foreground bg-foreground/60 backdrop-blur-sm px-2 py-0.5 rounded-full">
                      {item.label}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      {/* Dots indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            onClick={() => emblaApi?.scrollTo(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              selectedIndex === index
                ? "w-8 bg-foreground"
                : "bg-foreground/30 hover:bg-foreground/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};
