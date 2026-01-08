import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductCard, Product } from "@/components/ProductCard";

const collectionsData: Record<string, { title: string; description: string; products: Product[] }> = {
  shirts: {
    title: "Shirts Collection",
    description: "Premium cotton, linen, and formal shirts for every occasion",
    products: [
      { id: "1", name: "Cotton Shirts", description: "Breathable pure cotton for everyday comfort", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&h=650&fit=crop", rating: 4.8, tag: "Best Seller" },
      { id: "2", name: "Linen Shirts", description: "Lightweight linen for summer elegance", image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500&h=650&fit=crop", rating: 4.7 },
      { id: "3", name: "Formal Shirts", description: "Crisp professional wear for office", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&h=650&fit=crop", rating: 4.9, tag: "Premium" },
      { id: "4", name: "Korean Linen Shirts", description: "Trendy Korean style with premium fabric", image: "https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=500&h=650&fit=crop", rating: 4.6, tag: "Trending" },
      { id: "5", name: "Party Wear Shirts", description: "Stand out at every celebration", image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500&h=650&fit=crop", rating: 4.7 },
      { id: "6", name: "Popcorn Shirts", description: "Textured fabric with unique style", image: "https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=500&h=650&fit=crop", rating: 4.5 },
      { id: "7", name: "Matty Shirts", description: "Soft matte finish casual wear", image: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=500&h=650&fit=crop", rating: 4.6 },
      { id: "8", name: "Khadar Shirts", description: "Traditional handwoven excellence", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=650&fit=crop", rating: 4.8, tag: "New" },
      { id: "9", name: "Checks Shirts", description: "Classic check patterns for timeless style", image: "https://images.unsplash.com/photo-1604695573706-53170668f6a6?w=500&h=650&fit=crop", rating: 4.7 },
      { id: "10", name: "Back Print Shirts", description: "Bold prints for the confident", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&h=650&fit=crop", rating: 4.5 },
      { id: "11", name: "Printed Shirts", description: "Express yourself with unique prints", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&h=650&fit=crop", rating: 4.6 },
      { id: "12", name: "Jeans Shirts", description: "Denim style casual comfort", image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=500&h=650&fit=crop", rating: 4.7 },
    ],
  },
  pants: {
    title: "Pants Collection",
    description: "Denim, cargo, and cotton pants for every style",
    products: [
      { id: "1", name: "Denim Jeans", description: "Classic denim for everyday wear", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&h=650&fit=crop", rating: 4.8, tag: "Best Seller" },
      { id: "2", name: "Matty Jeans", description: "Soft matte finish denim", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=650&fit=crop", rating: 4.6 },
      { id: "3", name: "Cargo Jeans", description: "Utility meets fashion", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=650&fit=crop", rating: 4.7, tag: "Trending" },
      { id: "4", name: "Cotton Pants", description: "Comfortable cotton casual wear", image: "https://images.unsplash.com/photo-1584865288642-42078afe6942?w=500&h=650&fit=crop", rating: 4.5 },
      { id: "5", name: "Formal Pants", description: "Crisp formal trousers for office", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=650&fit=crop", rating: 4.9, tag: "Premium" },
      { id: "6", name: "Linen Cotton Pants", description: "Breathable blend for comfort", image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=500&h=650&fit=crop", rating: 4.7 },
    ],
  },
  trousers: {
    title: "Trousers Collection",
    description: "Cotton, lycra, and cargo trousers for comfort and style",
    products: [
      { id: "1", name: "Cotton Trousers", description: "Classic cotton comfort", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=650&fit=crop", rating: 4.7 },
      { id: "2", name: "Lycra Trousers", description: "Stretch comfort for active days", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&h=650&fit=crop", rating: 4.8, tag: "Best Seller" },
      { id: "3", name: "Cargo Trousers", description: "Multi-pocket utility style", image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=500&h=650&fit=crop", rating: 4.6 },
      { id: "4", name: "Sports Wear Trousers", description: "Performance wear for athletes", image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=500&h=650&fit=crop", rating: 4.5, tag: "New" },
    ],
  },
  tshirts: {
    title: "T-Shirts Collection",
    description: "Hoodies, sweatshirts, and casual tees",
    products: [
      { id: "1", name: "Full Hands T-Shirts", description: "Long sleeve casual comfort", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=650&fit=crop", rating: 4.7 },
      { id: "2", name: "Half Hands T-Shirts", description: "Classic short sleeve tees", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=650&fit=crop", rating: 4.8, tag: "Best Seller" },
      { id: "3", name: "Hoodies", description: "Cozy hooded comfort", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=650&fit=crop", rating: 4.9, tag: "Trending" },
      { id: "4", name: "Sweat Shirts", description: "Warm and stylish layering", image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=500&h=650&fit=crop", rating: 4.6 },
      { id: "5", name: "Grip T-Shirts", description: "Athletic fit performance wear", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&h=650&fit=crop", rating: 4.7 },
    ],
  },
  innerwear: {
    title: "Inner Wear Collection",
    description: "Premium comfort essentials",
    products: [
      { id: "1", name: "Dixoy Cotton", description: "Pure cotton comfort", image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500&h=650&fit=crop", rating: 4.8, tag: "Premium" },
      { id: "2", name: "Jockey Collection", description: "Trusted brand quality", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=650&fit=crop", rating: 4.9, tag: "Best Seller" },
      { id: "3", name: "Premium Brands", description: "Luxury inner wear selection", image: "https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=500&h=650&fit=crop", rating: 4.7 },
    ],
  },
  tracks: {
    title: "Tracks Collection",
    description: "Sportswear and athleisure",
    products: [
      { id: "1", name: "Sports Tracks", description: "Performance sportswear", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=650&fit=crop", rating: 4.7, tag: "New" },
      { id: "2", name: "Casual Tracks", description: "Everyday comfort wear", image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=500&h=650&fit=crop", rating: 4.6 },
      { id: "3", name: "Premium Tracks", description: "Luxury athleisure", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=650&fit=crop", rating: 4.8, tag: "Premium" },
    ],
  },
  cargos: {
    title: "Cargos Collection",
    description: "Utility meets style",
    products: [
      { id: "1", name: "Classic Cargos", description: "Traditional cargo pants", image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=500&h=650&fit=crop", rating: 4.7, tag: "Best Seller" },
      { id: "2", name: "Slim Fit Cargos", description: "Modern fitted style", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=650&fit=crop", rating: 4.6 },
      { id: "3", name: "Jogger Cargos", description: "Comfort meets utility", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&h=650&fit=crop", rating: 4.8, tag: "Trending" },
    ],
  },
  accessories: {
    title: "Accessories Collection",
    description: "Belts, perfumes, and wallets",
    products: [
      { id: "1", name: "Leather Belts", description: "Premium genuine leather", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=650&fit=crop", rating: 4.9, tag: "Premium" },
      { id: "2", name: "Premium Perfumes", description: "Long-lasting fragrances", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=650&fit=crop", rating: 4.8, tag: "Best Seller" },
      { id: "3", name: "Card Wallets", description: "Slim and stylish wallets", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&h=650&fit=crop", rating: 4.7 },
      { id: "4", name: "Bi-Fold Wallets", description: "Classic wallet design", image: "https://images.unsplash.com/photo-1606503825008-909a67e63c3d?w=500&h=650&fit=crop", rating: 4.6 },
    ],
  },
};

const CollectionPage = () => {
  const { id } = useParams<{ id: string }>();
  const collection = id ? collectionsData[id] : null;

  if (!collection) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl mb-4">Collection Not Found</h1>
          <Link to="/" className="btn-primary">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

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
            className="mb-12"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-4">
              {collection.title}
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              {collection.description}
            </p>
          </motion.div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {collection.products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </motion.div>
  );
};

export default CollectionPage;
