import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ordersApi, Order, OrderEvent } from "@/lib/orders-api";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Loader2, ArrowLeft, Package, MapPin, Clock, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const statusSteps = ["PENDING", "PAYMENT_PROCESSING", "CONFIRMED", "SHIPPED", "DELIVERED"];

const OrderDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [events, setEvents] = useState<OrderEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if (!id) return;
    const fetch = async () => {
      try {
        const res = await ordersApi.getById(id);
        setOrder(res.data);
        try {
          const evRes = await ordersApi.getEvents(id);
          setEvents(evRes.data || []);
        } catch {}
      } catch {
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const handleCancel = async () => {
    if (!order) return;
    try {
      await ordersApi.cancel(order.id);
      setOrder({ ...order, status: "CANCELLED" });
      toast({ title: "Order cancelled" });
    } catch (err: any) {
      toast({ title: "Cannot cancel", description: err.message, variant: "destructive" });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="starfield" />
        <Loader2 className="w-8 h-8 animate-spin text-primary relative z-10" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background">
        <div className="starfield" />
        <div className="relative z-10 text-center">
          <h1 className="text-2xl font-display font-bold">Order not found</h1>
          <Link to="/orders" className="text-primary hover:underline mt-4 inline-block">View orders</Link>
        </div>
      </div>
    );
  }

  const currentStep = statusSteps.indexOf(order.status);
  const isCancellable = ["PENDING", "CONFIRMED"].includes(order.status);

  return (
    <div className="relative min-h-screen">
      <div className="starfield" />
      <div className="relative z-10">
        <Navbar />
        <div className="pt-24 pb-16">
          <div className="container mx-auto px-6 max-w-4xl">
            <Link
              to="/orders"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" /> Back to orders
            </Link>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h1 className="text-3xl font-display font-bold">Order #{order.id.slice(0, 8)}</h1>
                  <p className="text-muted-foreground mt-1">
                    Placed on{" "}
                    {new Date(order.createdAt).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                {isCancellable && (
                  <Button variant="outline" onClick={handleCancel} className="text-destructive border-destructive/30">
                    <XCircle className="w-4 h-4 mr-2" /> Cancel Order
                  </Button>
                )}
              </div>

              {/* Status tracker */}
              {!["CANCELLED", "REFUNDED", "PAYMENT_FAILED"].includes(order.status) && (
                <div className="glass rounded-xl p-6 mb-8">
                  <div className="flex items-center justify-between">
                    {statusSteps.map((step, i) => (
                      <div key={step} className="flex items-center flex-1 last:flex-none">
                        <div className="flex flex-col items-center">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-display font-bold ${
                              i <= currentStep
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {i + 1}
                          </div>
                          <span className="text-[10px] text-muted-foreground mt-2 text-center hidden sm:block">
                            {step.replace(/_/g, " ")}
                          </span>
                        </div>
                        {i < statusSteps.length - 1 && (
                          <div
                            className={`flex-1 h-0.5 mx-2 ${
                              i < currentStep ? "bg-primary" : "bg-muted"
                            }`}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {["CANCELLED", "REFUNDED", "PAYMENT_FAILED"].includes(order.status) && (
                <div className="glass rounded-xl p-6 mb-8 border-destructive/30">
                  <span className="text-destructive font-display font-bold">
                    {order.status.replace(/_/g, " ")}
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Items */}
                <div className="lg:col-span-2 space-y-4">
                  <h2 className="font-display font-bold flex items-center gap-2">
                    <Package className="w-5 h-5 text-primary" /> Items
                  </h2>
                  {order.items?.map((item) => (
                    <div key={item.productId} className="glass rounded-xl p-4 flex gap-4">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted/30 flex-shrink-0">
                        <img
                          src={item.product?.imageUrls?.[0] || "/placeholder.svg"}
                          alt={item.product?.name || "Product"}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-display font-semibold">{item.product?.name || "Product"}</h3>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <span className="font-display font-bold text-primary">
                        ₹{((item.priceAtOrder || 0) * item.quantity).toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Sidebar */}
                <div className="space-y-4">
                  {/* Shipping */}
                  <div className="glass rounded-xl p-5">
                    <h3 className="font-display font-bold flex items-center gap-2 mb-3">
                      <MapPin className="w-4 h-4 text-primary" /> Shipping
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {order.shippingLine1}<br />
                      {order.shippingCity}, {order.shippingState} {order.shippingPostal}<br />
                      {order.shippingCountry}
                    </p>
                  </div>

                  {/* Total */}
                  <div className="glass rounded-xl p-5">
                    <div className="flex justify-between font-display font-bold text-lg">
                      <span>Total</span>
                      <span className="text-primary">₹{order.totalAmount?.toLocaleString("en-IN")}</span>
                    </div>
                  </div>

                  {/* Events timeline */}
                  {events.length > 0 && (
                    <div className="glass rounded-xl p-5">
                      <h3 className="font-display font-bold flex items-center gap-2 mb-4">
                        <Clock className="w-4 h-4 text-primary" /> Timeline
                      </h3>
                      <div className="space-y-3">
                        {events.map((event) => (
                          <div key={event.id} className="flex gap-3">
                            <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                            <div>
                              <p className="text-sm font-display">{event.type.replace(/_/g, " ")}</p>
                              {event.note && (
                                <p className="text-xs text-muted-foreground">{event.note}</p>
                              )}
                              <p className="text-xs text-muted-foreground mt-0.5">
                                {new Date(event.createdAt).toLocaleString("en-IN")}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default OrderDetailPage;
