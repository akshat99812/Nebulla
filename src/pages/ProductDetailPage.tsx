import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { productsApi, Product } from "@/lib/products-api";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShoppingCart, Minus, Plus, ArrowLeft, Star, Loader2, Package, Truck, Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addItem } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    if (!id) return;
    const fetch = async () => {
      setLoading(true);
      try {
        const res = await productsApi.getById(id);
        setProduct(res.data);
      } catch {
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem(
      {
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.imageUrls?.[0] || "/placeholder.svg",
      },
      quantity
    );
    toast({ title: "Added to cart", description: `${quantity}x ${product.name} added.` });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="starfield" />
        <Loader2 className="w-8 h-8 animate-spin text-primary relative z-10" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background">
        <div className="starfield" />
        <div className="relative z-10 text-center">
          <h1 className="text-2xl font-display font-bold">Product not found</h1>
          <Link to="/products" className="text-primary hover:underline mt-4 inline-block">
            Browse products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <div className="starfield" />
      <div className="relative z-10">
        <Navbar />
        <div className="pt-24 pb-16">
          <div className="container mx-auto px-6">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" /> Back to products
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Images */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                <div className="glass rounded-xl overflow-hidden aspect-square mb-4">
                  <img
                    src={product.imageUrls?.[selectedImage] || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {product.imageUrls?.length > 1 && (
                  <div className="flex gap-3">
                    {product.imageUrls.map((url, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedImage(i)}
                        className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                          i === selectedImage ? "border-primary" : "border-border/50"
                        }`}
                      >
                        <img src={url} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>

              {/* Details */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <div className="flex flex-wrap gap-2 mb-3">
                  {product.tags?.map((tag) => (
                    <span key={tag} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-display">
                      {tag}
                    </span>
                  ))}
                </div>

                <h1 className="text-3xl md:text-4xl font-display font-bold">{product.name}</h1>

                <div className="flex items-center gap-2 mt-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < 4 ? "text-accent fill-accent" : "text-muted-foreground/30"}`} />
                  ))}
                  <span className="text-sm text-muted-foreground">(128 reviews)</span>
                </div>

                <div className="text-4xl font-display font-bold text-primary mt-6">
                  ₹{product.price.toLocaleString("en-IN")}
                </div>

                <p className="text-muted-foreground mt-6 leading-relaxed">{product.description}</p>

                {/* Stock */}
                <div className="mt-6">
                  <span className={`text-sm font-display ${product.stock > 0 ? "text-green-400" : "text-destructive"}`}>
                    {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                  </span>
                </div>

                {/* Quantity + Add to cart */}
                <div className="flex items-center gap-4 mt-8">
                  <div className="flex items-center glass rounded-lg">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="w-12 text-center font-display font-semibold">{quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <Button
                    size="lg"
                    className="flex-1 glow-primary font-display"
                    onClick={handleAddToCart}
                    disabled={product.stock <= 0}
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Add to Cart
                  </Button>
                </div>

                {/* Features */}
                <div className="grid grid-cols-3 gap-4 mt-10">
                  {[
                    { icon: Package, label: "Free Returns" },
                    { icon: Truck, label: "Fast Shipping" },
                    { icon: Shield, label: "2yr Warranty" },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="glass rounded-lg p-4 text-center">
                      <Icon className="w-5 h-5 text-primary mx-auto mb-2" />
                      <span className="text-xs text-muted-foreground">{label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default ProductDetailPage;
