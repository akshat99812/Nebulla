import { motion } from "framer-motion";
import { ShoppingCart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  name: string;
  price: number;
  image: string;
  rating: number;
  tag?: string;
  delay?: number;
}

const ProductCard = ({ name, price, image, rating, tag, delay = 0 }: ProductCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -8 }}
      className="group glass rounded-xl overflow-hidden cursor-pointer"
    >
      <div className="relative aspect-square overflow-hidden bg-muted/30">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {tag && (
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-display font-bold">
            {tag}
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <Button size="icon" className="rounded-full glow-primary">
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-1 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-3 h-3 ${i < rating ? "text-accent fill-accent" : "text-muted-foreground/30"}`}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">{rating}.0</span>
        </div>
        <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">
          {name}
        </h3>
        <p className="text-lg font-display font-bold text-primary mt-1">
          ₹{price.toLocaleString("en-IN")}
        </p>
      </div>
    </motion.div>
  );
};

export default ProductCard;
