import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ordersApi, Order } from "@/lib/orders-api";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Loader2, Package, ChevronRight } from "lucide-react";

const statusColor: Record<string, string> = {
  PENDING: "bg-accent/20 text-accent",
  PAYMENT_PROCESSING: "bg-primary/20 text-primary",
  CONFIRMED: "bg-green-500/20 text-green-400",
  SHIPPED: "bg-blue-500/20 text-blue-400",
  DELIVERED: "bg-green-600/20 text-green-500",
  CANCELLED: "bg-destructive/20 text-destructive",
  REFUNDED: "bg-muted text-muted-foreground",
  PAYMENT_FAILED: "bg-destructive/20 text-destructive",
};

const OrdersPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await ordersApi.list();
        setOrders(res.data || []);
      } catch {
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  return (
    <div className="relative min-h-screen">
      <div className="starfield" />
      <div className="relative z-10">
        <Navbar />
        <div className="pt-24 pb-16">
          <div className="container mx-auto px-6 max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-4xl font-display font-bold mb-2">
                Your <span className="text-gradient-nebula">Orders</span>
              </h1>
              <p className="text-muted-foreground mb-10">Track your interstellar shipments</p>
            </motion.div>

            {loading ? (
              <div className="flex justify-center py-24">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-24">
                <Package className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <h2 className="text-xl font-display font-semibold text-muted-foreground">No orders yet</h2>
                <Link to="/products" className="text-primary hover:underline mt-4 inline-block">
                  Start shopping
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order, i) => (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link to={`/orders/${order.id}`}>
                      <div className="glass rounded-xl p-5 hover:border-primary/30 transition-colors group">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <span className="font-display font-semibold text-foreground">
                                #{order.id.slice(0, 8)}
                              </span>
                              <span className={`text-xs px-2.5 py-0.5 rounded-full font-display ${statusColor[order.status] || "bg-muted text-muted-foreground"}`}>
                                {order.status.replace(/_/g, " ")}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {new Date(order.createdAt).toLocaleDateString("en-IN", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              })}
                              {" · "}
                              {order.items?.length || 0} item(s)
                            </p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="font-display font-bold text-primary text-lg">
                              ₹{order.totalAmount?.toLocaleString("en-IN")}
                            </span>
                            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default OrdersPage;
