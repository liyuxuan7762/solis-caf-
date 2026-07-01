import { useState } from "react";
import { motion } from "motion/react";
import { Product, CartItem } from "../types";
import { ArrowLeft, Minus, Plus } from "lucide-react";

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (item: Omit<CartItem, "id">) => void;
}

export function ProductDetail({
  product,
  onBack,
  onAddToCart,
}: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [selections, setSelections] = useState<{
    size?: string;
    milk?: string;
    temperature?: string;
  }>({
    size: product.options.size?.[0],
    milk: product.options.milk?.[0],
    temperature: product.options.temperature?.[0],
  });

  const handleAddToCart = () => {
    if (navigator.vibrate) navigator.vibrate(50);
    onAddToCart({
      product,
      quantity,
      selections,
      totalPrice: product.price * quantity,
    });
    onBack();
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-full bg-solis-bg pb-24"
    >
      {/* Hero Image */}
      <motion.div 
        layoutId={`product-image-${product.id}`}
        className="relative h-[45vh] w-full bg-solis-muted"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <button
          onClick={onBack}
          className="absolute top-safe left-4 top-4 w-10 h-10 bg-solis-surface/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg border border-solis-primary/10 text-solis-primary"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      </motion.div>

      <div className="px-5 pt-6 max-w-md mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex justify-between items-start mb-2"
        >
          <h1 className="font-serif text-4xl pr-4">{product.name}</h1>
          <span className="font-mono text-xl font-bold">
            ¥{product.price.toFixed(2)}
          </span>
        </motion.div>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="text-[10px] uppercase tracking-widest opacity-60 leading-relaxed mb-8"
        >
          {product.description}
        </motion.p>

        {/* Options */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="space-y-6 mb-8"
        >
          {Object.entries(product.options).map(([optionName, values]) => {
            if (!values || values.length === 0) return null;
            const key = optionName as keyof typeof selections;

            return (
              <div key={optionName}>
                <h3 className="text-[10px] uppercase tracking-widest opacity-60 mb-3">
                  {optionName}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {values.map((val) => (
                    <button
                      key={val}
                      onClick={() =>
                        setSelections((s) => ({ ...s, [key]: val }))
                      }
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-colors border ${
                        selections[key] === val
                          ? "bg-solis-primary text-solis-bg border-solis-primary"
                          : "bg-transparent text-solis-primary/60 border-solis-primary/20 hover:border-solis-primary/40"
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Quantity */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="flex items-center justify-between mb-8"
        >
          <h3 className="text-[10px] uppercase tracking-widest opacity-60">Quantity</h3>
          <div className="flex items-center space-x-4 bg-solis-surface transition-colors duration-500 px-4 py-2 rounded-full shadow-sm border border-solis-primary/10">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="text-solis-primary/40 hover:text-solis-primary"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-mono font-bold min-w-[20px] text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="text-solis-primary/40 hover:text-solis-primary"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Action */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          onClick={handleAddToCart}
          className="w-full bg-solis-primary text-solis-bg py-4 rounded-2xl text-xs uppercase tracking-[0.2em] font-bold hover:bg-opacity-90 transition-colors shadow-xl active:scale-95 duration-200"
        >
          Add to Cart — ¥{(product.price * quantity).toFixed(2)}
        </motion.button>
      </div>
    </motion.div>
  );
}
