import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const categories = [
  { name: "Audio", desc: "Hear the universe", gradient: "from-primary/20 to-secondary/20" },
  { name: "Wearables", desc: "Wear the future", gradient: "from-secondary/20 to-accent/20" },
  { name: "Gaming", desc: "Play beyond reality", gradient: "from-accent/20 to-primary/20" },
];

const CategoryBanner = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ scale: 1.02 }}
              className={`glass rounded-xl p-8 bg-gradient-to-br ${cat.gradient} cursor-pointer group`}
            >
              <h3 className="font-display text-2xl font-bold text-foreground">{cat.name}</h3>
              <p className="text-muted-foreground mt-2">{cat.desc}</p>
              <div className="mt-6 flex items-center gap-2 text-primary text-sm font-display group-hover:gap-3 transition-all">
                Explore <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryBanner;
