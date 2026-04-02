import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingCart, Menu, X, Search, User, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { totalItems } = useCart();
  const { isAuthenticated, user } = useAuth();

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 glass"
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center glow-primary">
            <span className="text-primary font-display font-bold text-sm">✦</span>
          </div>
          <span className="font-display text-xl font-bold text-gradient-nebula">STELLARA</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/products" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300">
            Products
          </Link>
          <Link to="/products?tag=electronics" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300">
            Electronics
          </Link>
          <Link to="/products?tag=audio" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300">
            Audio
          </Link>
          <Link to="/products?tag=gaming" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300">
            Gaming
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/products">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
              <Search className="w-5 h-5" />
            </Button>
          </Link>

          {isAuthenticated ? (
            <Link to="/profile">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                <User className="w-5 h-5" />
              </Button>
            </Link>
          ) : (
            <Link to="/login">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                <LogIn className="w-5 h-5" />
              </Button>
            </Link>
          )}

          <Link to="/cart">
            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-primary">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[10px] flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Button>
          </Link>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-muted-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden glass border-t border-border/50 px-6 py-4 space-y-3"
        >
          <Link to="/products" className="block text-muted-foreground hover:text-primary transition-colors" onClick={() => setIsOpen(false)}>
            Products
          </Link>
          <Link to="/cart" className="block text-muted-foreground hover:text-primary transition-colors" onClick={() => setIsOpen(false)}>
            Cart ({totalItems})
          </Link>
          {isAuthenticated ? (
            <>
              <Link to="/orders" className="block text-muted-foreground hover:text-primary transition-colors" onClick={() => setIsOpen(false)}>
                Orders
              </Link>
              <Link to="/profile" className="block text-muted-foreground hover:text-primary transition-colors" onClick={() => setIsOpen(false)}>
                Profile
              </Link>
            </>
          ) : (
            <Link to="/login" className="block text-muted-foreground hover:text-primary transition-colors" onClick={() => setIsOpen(false)}>
              Sign In
            </Link>
          )}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
