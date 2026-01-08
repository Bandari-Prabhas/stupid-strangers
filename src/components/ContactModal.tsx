import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
}

const contactInfo = {
  phone: "8374020647",
  whatsapp: "918374020647",
  email: "arjillianand@gmail.com",
  address: "STUPID STRANGERS, Main Road, Buttaipeta, Machilipatnam, Andhra Pradesh – 521001",
};

export const ContactModal = ({
  isOpen,
  onClose,
  productName,
}: ContactModalProps) => {
  const handleWhatsApp = () => {
    const message = productName
      ? `Hi! I'm interested in ${productName} from Stupid Strangers.`
      : "Hi! I'm interested in your products.";
    window.open(
      `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md p-6"
          >
            <div className="bg-background rounded-2xl shadow-large overflow-hidden">
              {/* Header */}
              <div className="relative bg-primary text-primary-foreground p-6 text-center">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 hover:bg-primary-foreground/10 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <h3 className="font-display text-2xl mb-2">Get in Touch</h3>
                {productName && (
                  <p className="text-primary-foreground/80 text-sm">
                    Interested in: {productName}
                  </p>
                )}
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                {/* Phone */}
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Call Us</p>
                    <p className="font-medium">{contactInfo.phone}</p>
                  </div>
                </a>

                {/* WhatsApp */}
                <button
                  onClick={handleWhatsApp}
                  className="w-full flex items-center gap-4 p-4 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-[#25D366]/20 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm text-muted-foreground">WhatsApp</p>
                    <p className="font-medium">{contactInfo.phone}</p>
                  </div>
                </button>

                {/* Email */}
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-highlight/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-highlight" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{contactInfo.email}</p>
                  </div>
                </a>

                {/* Address */}
                <div className="flex items-start gap-4 p-4 rounded-xl bg-muted">
                  <div className="w-12 h-12 rounded-full bg-olive/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-olive" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Visit Our Store</p>
                    <p className="font-medium text-sm">{contactInfo.address}</p>
                  </div>
                </div>

                {/* CTA Button */}
                <Button
                  onClick={handleWhatsApp}
                  className="w-full btn-accent rounded-full py-6 text-lg"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Chat on WhatsApp
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
