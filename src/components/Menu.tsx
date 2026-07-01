import { useState, useEffect, useMemo } from "react";
import { motion } from "motion/react";
import { MOCK_PRODUCTS, CATEGORIES } from "../data";
import { Product, Order } from "../types";
import { Star, Coffee, Leaf, Croissant, Sparkles } from "lucide-react";

interface MenuProps {
  onSelectProduct: (product: Product) => void;
  orders: Order[];
}

const CategoryIcon = ({ category, className }: { category: string, className?: string }) => {
  switch (category) {
    case "Coffee": return <Coffee className={className} />;
    case "Tea": return <Leaf className={className} />;
    case "Pastries": return <Croissant className={className} />;
    case "Specials": return <Sparkles className={className} />;
    default: return <Coffee className={className} />;
  }
};

export function Menu({ onSelectProduct, orders }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading for images and categories
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const productRatings = useMemo(() => {
    const ratingsMap: Record<string, { total: number; count: number }> = {};
    
    MOCK_PRODUCTS.forEach(p => {
       ratingsMap[p.id] = { total: (p.rating || 4.8) * (p.reviews || 24), count: p.reviews || 24 };
    });

    orders.forEach(order => {
      if (order.status === "Completed" && order.rating) {
        order.items.forEach(item => {
          const pid = item.product.id;
          if (!ratingsMap[pid]) {
            ratingsMap[pid] = { total: 0, count: 0 };
          }
          ratingsMap[pid].total += order.rating!;
          ratingsMap[pid].count += 1;
        });
      }
    });
    return ratingsMap;
  }, [orders]);

  const filteredProducts = MOCK_PRODUCTS.filter(
    (p) => p.category === activeCategory,
  );

  return (
    <div className="pt-20 pb-24 px-4 max-w-md mx-auto min-h-full">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h2 className="font-serif text-4xl mb-2">The Menu</h2>
        <p className="text-[10px] uppercase tracking-widest opacity-60">What would you like to drink?</p>
      </motion.div>

      {/* Category Tabs */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="flex space-x-3 overflow-x-auto no-scrollbar mb-8 pb-2"
      >
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="w-24 h-8 rounded-full bg-solis-primary/10 animate-pulse shrink-0"
              />
            ))
          : CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`flex items-center space-x-1.5 text-[10px] uppercase tracking-widest font-bold whitespace-nowrap transition-colors px-4 py-1.5 rounded-full ${
                  activeCategory === category
                    ? "bg-solis-primary text-solis-bg"
                    : "border border-solis-primary/20 text-solis-primary/60 hover:text-solis-primary"
                }`}
              >
                <CategoryIcon category={category} className="w-3 h-3" />
                <span>{category}</span>
              </button>
            ))}
      </motion.div>

      {/* Product Grid */}
      <motion.div 
        layout
        className="grid grid-cols-2 gap-4"
      >
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="flex flex-col text-left bg-solis-surface transition-colors duration-500 p-3 rounded-[32px] shadow-sm border border-solis-primary/10"
              >
                <div className="aspect-[4/5] w-full bg-solis-primary/10 rounded-3xl animate-pulse mb-3" />
                <div className="px-2 pb-2 w-full space-y-2">
                  <div className="h-4 bg-solis-primary/10 rounded animate-pulse w-3/4" />
                  <div className="h-4 bg-solis-primary/10 rounded animate-pulse w-1/2" />
                </div>
              </div>
            ))
          : filteredProducts.map((product, index) => (
              <motion.button
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="flex flex-col text-left group bg-solis-surface transition-colors duration-500 p-3 rounded-[32px] shadow-sm border border-solis-primary/10 hover:shadow-md transition-shadow active:scale-95 duration-200"
              >
                <div className="aspect-[4/5] w-full bg-solis-muted rounded-3xl overflow-hidden mb-3 relative border border-solis-primary/5">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="px-2 pb-2 w-full">
                  <h3 className="font-serif text-base leading-tight mb-1 line-clamp-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between mt-1">
                    <p className="font-mono text-xs font-bold text-solis-primary">
                      ¥{product.price.toFixed(2)}
                    </p>
                    {productRatings[product.id] && (
                      <div className="flex items-center space-x-0.5">
                        <Star className="w-3 h-3 text-solis-primary fill-solis-primary" />
                        <span className="text-[10px] text-solis-primary/60 font-mono font-bold">
                          {(productRatings[product.id].total / productRatings[product.id].count).toFixed(1)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.button>
            ))}
      </motion.div>
    </div>
  );
}
