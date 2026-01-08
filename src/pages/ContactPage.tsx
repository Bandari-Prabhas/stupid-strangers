import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Phone, MessageCircle, Mail, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const contactInfo = {
  phone: "8374020647",
  whatsapp: "918374020647",
  email: "arjillianand@gmail.com",
  address: "STUPID STRANGERS, Main Road, Buttaipeta, Machilipatnam, Andhra Pradesh – 521001",
  hours: "Mon - Sat: 10:00 AM - 9:00 PM",
};

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    toast.success("Message sent! We'll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent("Hi! I'm interested in your products.")}`,
      "_blank"
    );
  };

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
          <div className="container-custom text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
                Get in Touch
              </p>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
                We'd Love to
                <br />
                <span className="italic">Hear From You</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Visit our showroom or reach out to us. Our team is here to help
                you find the perfect style.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="font-display text-3xl mb-8">Contact Information</h2>
                <div className="space-y-6">
                  {/* Phone */}
                  <a
                    href={`tel:${contactInfo.phone}`}
                    className="flex items-center gap-4 p-5 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
                  >
                    <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Call Us</p>
                      <p className="font-medium text-lg">{contactInfo.phone}</p>
                    </div>
                  </a>

                  {/* WhatsApp */}
                  <button
                    onClick={handleWhatsApp}
                    className="w-full flex items-center gap-4 p-5 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 transition-colors"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#25D366]/20 flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="w-6 h-6 text-[#25D366]" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-muted-foreground">WhatsApp</p>
                      <p className="font-medium text-lg">{contactInfo.phone}</p>
                    </div>
                  </button>

                  {/* Email */}
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="flex items-center gap-4 p-5 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
                  >
                    <div className="w-14 h-14 rounded-full bg-highlight/20 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-highlight" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium text-lg">{contactInfo.email}</p>
                    </div>
                  </a>

                  {/* Address */}
                  <div className="flex items-start gap-4 p-5 rounded-xl bg-muted">
                    <div className="w-14 h-14 rounded-full bg-olive/20 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-olive" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Visit Us</p>
                      <p className="font-medium">{contactInfo.address}</p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-center gap-4 p-5 rounded-xl bg-muted">
                    <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Store Hours</p>
                      <p className="font-medium">{contactInfo.hours}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="card-premium p-8">
                  <h2 className="font-display text-3xl mb-6">Send a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <Input
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        required
                        className="h-12 rounded-xl"
                      />
                    </div>
                    <div>
                      <Input
                        type="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                        className="h-12 rounded-xl"
                      />
                    </div>
                    <div>
                      <Input
                        type="tel"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="h-12 rounded-xl"
                      />
                    </div>
                    <div>
                      <Textarea
                        placeholder="Your Message"
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        required
                        className="min-h-32 rounded-xl resize-none"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full btn-accent rounded-full py-6 text-lg"
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="h-96 bg-muted relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-accent mx-auto mb-4" />
              <p className="font-display text-xl">Stupid Strangers Showroom</p>
              <p className="text-muted-foreground">{contactInfo.address}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </motion.div>
  );
};

export default ContactPage;
