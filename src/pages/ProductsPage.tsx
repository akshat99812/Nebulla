import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { productsApi, Product, ProductFilters } from "@/lib/products-api";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Search, ShoppingCart, Star, Loader2, SlidersHorizontal, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<ProductFilters>({
    status: "ACTIVE",
    tag: searchParams.get("tag") || "",
    minPrice: undefined,
    maxPrice: undefined,
    page: 1,
    limit: 20,
  });
  const { addItem } = useCart();
  const { toast } = useToast();

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await productsApi.list({ ...filters, search: search || undefined });
      setProducts(res.data || []);
    } catch {
      // Use mock data if API is unavailable
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(search ? { search } : {});
    fetchProducts();
  };

  const handleAddToCart = (product: Product) => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.imageUrls?.[0] || "/placeholder.svg",
    });
    toast({ title: "Added to cart", description: `${product.name} added to your cart.` });
  };

  return (
    <div className="relative min-h-screen">
      <div className="starfield" />
      <div className="relative z-10">
        <Navbar />

        <div className="pt-24 pb-16">
          <div className="container mx-auto px-6">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-10"
            >
              <h1 className="text-4xl md:text-5xl font-display font-bold">
                All <span className="text-gradient-nebula">Products</span>
              </h1>
              <p className="text-muted-foreground mt-3">Browse our interstellar collection</p>
            </motion.div>

            {/* Search & Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <form onSubmit={handleSearch} className="flex-1 flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-10 bg-muted/50 border-border/50"
                  />
                </div>
                <Button type="submit" variant="outline">Search</Button>
              </form>
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="md:w-auto"
              >
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Filters
                {showFilters && <X className="w-4 h-4 ml-2" />}
              </Button>
            </div>

            {/* Filter panel */}
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="glass rounded-xl p-6 mb-8 grid grid-cols-1 md:grid-cols-4 gap-4"
              >
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Category</label>
                  <Select
                    value={filters.tag || "all"}
                    onValueChange={(v) => setFilters({ ...filters, tag: v === "all" ? "" : v })}
                  >
                    <SelectTrigger className="bg-muted/50">
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="electronics">Electronics</SelectItem>
                      <SelectItem value="audio">Audio</SelectItem>
                      <SelectItem value="gaming">Gaming</SelectItem>
                      <SelectItem value="wearables">Wearables</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Min Price (₹)</label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={filters.minPrice ?? ""}
                    onChange={(e) => setFilters({ ...filters, minPrice: e.target.value ? Number(e.target.value) : undefined })}
                    className="bg-muted/50"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Max Price (₹)</label>
                  <Input
                    type="number"
                    placeholder="Any"
                    value={filters.maxPrice ?? ""}
                    onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value ? Number(e.target.value) : undefined })}
                    className="bg-muted/50"
                  />
                </div>
                <div className="flex items-end">
                  <Button
                    onClick={() => {
                      setFilters({ status: "ACTIVE", tag: "", minPrice: undefined, maxPrice: undefined, page: 1, limit: 20 });
                      setSearch("");
                    }}
                    variant="ghost"
                    className="w-full"
                  >
                    Clear Filters
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Product grid */}
            {loading ? (
              <div className="flex items-center justify-center py-24">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-24">
                <p className="text-muted-foreground text-lg">No products found</p>
                <p className="text-sm text-muted-foreground mt-2">Try adjusting your search or filters</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -6 }}
                    className="group glass rounded-xl overflow-hidden"
                  >
                    <Link to={`/products/${product.id}`}>
                      <div className="aspect-square overflow-hidden bg-muted/30">
                        <img
                          src={product.imageUrls?.[0] || "/placeholder.svg"}
                          alt={product.name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>
                    </Link>
                    <div className="p-4">
                      <div className="flex flex-wrap gap-1 mb-2">
                        {product.tags?.slice(0, 2).map((tag) => (
                          <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-display">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link to={`/products/${product.id}`}>
                        <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{product.description}</p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-lg font-display font-bold text-primary">
                          ₹{product.price.toLocaleString("en-IN")}
                        </span>
                        <Button
                          size="sm"
                          onClick={() => handleAddToCart(product)}
                          className="rounded-full"
                        >
                          <ShoppingCart className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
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

export default ProductsPage;
