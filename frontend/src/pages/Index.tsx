import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryBanner from "@/components/CategoryBanner";
import FeaturedProducts from "@/components/FeaturedProducts";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative min-h-screen">
      <div className="starfield" />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <CategoryBanner />
        <FeaturedProducts />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
