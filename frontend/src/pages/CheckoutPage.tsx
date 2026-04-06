import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "@/contexts/CartContext";
import { ordersApi } from "@/lib/orders-api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Loader2, MapPin, CreditCard } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const CheckoutPage = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [shipping, setShipping] = useState({
    shippingLine1: "",
    shippingCity: "",
    shippingState: "",
    shippingPostal: "",
    shippingCountry: "IN",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setLoading(true);
    try {
      const orderItems = items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      }));
      const res = await ordersApi.create({ items: orderItems, ...shipping });
      clearCart();
      toast({ title: "Order placed!", description: `Order #${res.data.id.slice(0, 8)} created.` });
      navigate(`/orders/${res.data.id}`);
    } catch (err: any) {
      toast({
        title: "Order failed",
        description: err.message || "Could not place order",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  return (
    <div className="relative min-h-screen">
      <div className="starfield" />
      <div className="relative z-10">
        <Navbar />
        <div className="pt-24 pb-16">
          <div className="container mx-auto px-6 max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-4xl font-display font-bold mb-10">
                <span className="text-gradient-nebula">Checkout</span>
              </h1>
            </motion.div>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                {/* Shipping */}
                <div className="lg:col-span-3">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass rounded-xl p-6"
                  >
                    <div className="flex items-center gap-2 mb-6">
                      <MapPin className="w-5 h-5 text-primary" />
                      <h2 className="font-display font-bold text-lg">Shipping Address</h2>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <Label>Address Line</Label>
                        <Input
                          required
                          placeholder="42 MG Road"
                          value={shipping.shippingLine1}
                          onChange={(e) => setShipping({ ...shipping, shippingLine1: e.target.value })}
                          className="bg-muted/50 border-border/50 mt-1"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>City</Label>
                          <Input
                            required
                            placeholder="Mumbai"
                            value={shipping.shippingCity}
                            onChange={(e) => setShipping({ ...shipping, shippingCity: e.target.value })}
                            className="bg-muted/50 border-border/50 mt-1"
                          />
                        </div>
                        <div>
                          <Label>State</Label>
                          <Input
                            required
                            placeholder="Maharashtra"
                            value={shipping.shippingState}
                            onChange={(e) => setShipping({ ...shipping, shippingState: e.target.value })}
                            className="bg-muted/50 border-border/50 mt-1"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Postal Code</Label>
                          <Input
                            required
                            placeholder="400001"
                            value={shipping.shippingPostal}
                            onChange={(e) => setShipping({ ...shipping, shippingPostal: e.target.value })}
                            className="bg-muted/50 border-border/50 mt-1"
                          />
                        </div>
                        <div>
                          <Label>Country</Label>
                          <Input
                            required
                            value={shipping.shippingCountry}
                            onChange={(e) => setShipping({ ...shipping, shippingCountry: e.target.value })}
                            className="bg-muted/50 border-border/50 mt-1"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Order summary */}
                <div className="lg:col-span-2">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass rounded-xl p-6 sticky top-24"
                  >
                    <div className="flex items-center gap-2 mb-6">
                      <CreditCard className="w-5 h-5 text-primary" />
                      <h2 className="font-display font-bold text-lg">Order Summary</h2>
                    </div>
                    <div className="space-y-3 mb-6">
                      {items.map((item) => (
                        <div key={item.productId} className="flex justify-between text-sm">
                          <span className="text-muted-foreground truncate mr-2">
                            {item.name} x{item.quantity}
                          </span>
                          <span>₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-border/50 pt-4 flex justify-between font-display font-bold text-lg">
                      <span>Total</span>
                      <span className="text-primary">₹{totalPrice.toLocaleString("en-IN")}</span>
                    </div>
                    <Button
                      type="submit"
                      className="w-full mt-6 glow-primary font-display"
                      disabled={loading}
                    >
                      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Place Order"}
                    </Button>
                    <p className="text-xs text-muted-foreground text-center mt-3">
                      Payment will be processed after order confirmation
                    </p>
                  </motion.div>
                </div>
              </div>
            </form>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default CheckoutPage;
