import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";

const CartPage = () => {
  const { items, removeItem, updateQuantity, totalItems, totalPrice } = useCart();
  const { isAuthenticated } = useAuth();

  return (
    <div className="relative min-h-screen">
      <div className="starfield" />
      <div className="relative z-10">
        <Navbar />
        <div className="pt-24 pb-16">
          <div className="container mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-4xl font-display font-bold mb-2">
                Your <span className="text-gradient-nebula">Cart</span>
              </h1>
              <p className="text-muted-foreground mb-10">{totalItems} item(s) in your cart</p>
            </motion.div>

            {items.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-24"
              >
                <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <h2 className="text-xl font-display font-semibold text-muted-foreground">Cart is empty</h2>
                <p className="text-sm text-muted-foreground mt-2">Explore our cosmic collection</p>
                <Link to="/products">
                  <Button className="mt-6 glow-primary">Browse Products</Button>
                </Link>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Items */}
                <div className="lg:col-span-2 space-y-4">
                  {items.map((item, i) => (
                    <motion.div
                      key={item.productId}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="glass rounded-xl p-4 flex gap-4"
                    >
                      <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted/30 flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display font-semibold text-foreground truncate">{item.name}</h3>
                        <p className="text-primary font-display font-bold mt-1">
                          ₹{item.price.toLocaleString("en-IN")}
                        </p>
                        <div className="flex items-center gap-3 mt-3">
                          <div className="flex items-center glass rounded-lg">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <span className="w-8 text-center text-sm font-display">{item.quantity}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => removeItem(item.productId)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-display font-bold">
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Summary */}
                <div>
                  <div className="glass rounded-xl p-6 sticky top-24">
                    <h3 className="font-display font-bold text-lg mb-6">Order Summary</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span>₹{totalPrice.toLocaleString("en-IN")}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Shipping</span>
                        <span className="text-green-400">Free</span>
                      </div>
                      <div className="border-t border-border/50 pt-3 flex justify-between text-lg font-display font-bold">
                        <span>Total</span>
                        <span className="text-primary">₹{totalPrice.toLocaleString("en-IN")}</span>
                      </div>
                    </div>
                    <Link to={isAuthenticated ? "/checkout" : "/login"}>
                      <Button className="w-full mt-6 glow-primary font-display">
                        {isAuthenticated ? "Proceed to Checkout" : "Sign in to Checkout"}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default CartPage;
