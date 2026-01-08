import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail, MessageCircle } from "lucide-react";

const footerLinks = {
  collections: [
    { name: "Shirts", href: "/collection/shirts" },
    { name: "Pants", href: "/collection/pants" },
    { name: "T-Shirts", href: "/collection/tshirts" },
    { name: "Accessories", href: "/collection/accessories" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Collections", href: "/collections" },
  ],
};

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

const contactInfo = {
  phone: "8374020647",
  whatsapp: "918374020647",
  email: "arjillianand@gmail.com",
  address: "STUPID STRANGERS, Main Road, Buttaipeta, Machilipatnam, Andhra Pradesh – 521001",
};

export const Footer = () => {
  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent("Hi! I'm interested in your products.")}`,
      "_blank"
    );
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <h3 className="font-display text-3xl">Stupid Strangers</h3>
            </Link>
            <p className="text-primary-foreground/70 mb-6 leading-relaxed">
              Premium men's fashion for the modern gentleman. Quality you can
              feel, style you can trust.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-display text-lg mb-6">Collections</h4>
            <ul className="space-y-3">
              {footerLinks.collections.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display text-lg mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg mb-6">Visit Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-accent" />
                <span className="text-primary-foreground/70 text-sm">
                  {contactInfo.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 text-accent" />
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 flex-shrink-0 text-[#25D366]" />
                <button
                  onClick={handleWhatsApp}
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  WhatsApp: {contactInfo.phone}
                </button>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-accent" />
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  {contactInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-primary-foreground/10 my-12" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/50">
          <p>© 2024 Stupid Strangers. All rights reserved.</p>
          <p className="font-elegant italic">Premium Men's Fashion</p>
        </div>
      </div>
    </footer>
  );
};
