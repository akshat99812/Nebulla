import { motion } from "framer-motion";
import ProductCard from "./ProductCard";
import productHeadphones from "@/assets/product-headphones.jpg";
import productWatch from "@/assets/product-watch.jpg";
import productKeyboard from "@/assets/product-keyboard.jpg";
import productVR from "@/assets/product-vr.jpg";

const products = [
  { name: "Nova Headphones X1", price: 2999, image: productHeadphones, rating: 5, tag: "Best Seller" },
  { name: "Orbit Smartwatch Pro", price: 4599, image: productWatch, rating: 4, tag: "New" },
  { name: "Nebula Mech Keyboard", price: 7999, image: productKeyboard, rating: 5 },
  { name: "Cosmos VR Headset", price: 12499, image: productVR, rating: 4, tag: "Hot" },
];

const FeaturedProducts = () => {
  return (
    <section className="relative py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm text-primary font-display tracking-widest uppercase">Featured</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-3">
            Stellar <span className="text-gradient-nebula">Picks</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-md mx-auto">
            Handpicked tech from across the galaxy, curated for the modern explorer.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.name} {...product} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
