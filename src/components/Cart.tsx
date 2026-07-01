import { CartItem } from "../types";
import { SwipeToDelete } from "./SwipeToDelete";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CartProps {
  cart: CartItem[];
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export function Cart({ cart, onRemoveItem, onCheckout }: CartProps) {
  const total = cart.reduce((sum, item) => sum + item.totalPrice, 0);

  if (cart.length === 0) {
    return (
      <div className="pt-24 px-4 max-w-md mx-auto min-h-full flex flex-col items-center justify-center pb-32">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-20 h-20 bg-solis-surface transition-colors duration-500 rounded-full flex items-center justify-center mb-6 shadow-2xl border border-solis-primary/10"
        >
          <ShoppingBag className="w-8 h-8 text-solis-primary/30" />
        </motion.div>
        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="font-serif text-3xl mb-2"
        >
          Your cart is empty
        </motion.h2>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-[10px] uppercase tracking-widest opacity-60 text-center"
        >
          Add some delicious items from our menu to get started.
        </motion.p>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-32 px-4 max-w-md mx-auto min-h-full">
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif text-3xl mb-1"
      >
        Your Cart
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-[10px] uppercase tracking-widest opacity-60 mb-8"
      >
        Swipe left to remove
      </motion.p>

      <div className="space-y-4 mb-8">
        <AnimatePresence mode="popLayout">
          {cart.map((item, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.05 }}
              key={item.id}
            >
              <SwipeToDelete onDelete={() => onRemoveItem(item.id)}>
                <div className="p-4 flex items-center bg-solis-surface transition-colors duration-500 rounded-2xl border border-solis-primary/10 relative overflow-hidden">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-solis-muted flex-shrink-0">
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="ml-4 flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="font-serif text-base">{item.product.name}</h3>
                      <span className="font-mono text-sm font-bold text-solis-primary ml-2">
                        ¥{item.totalPrice.toFixed(2)}
                      </span>
                    </div>

                    <div className="mt-1 flex flex-wrap gap-x-2 text-[10px] text-solis-primary/60 uppercase tracking-widest">
                      <span>Qty: {item.quantity}</span>
                      {Object.values(item.selections).map((val, idx) =>
                        val ? <span key={idx}>• {val}</span> : null
                      )}
                    </div>
                  </div>
                </div>
              </SwipeToDelete>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <motion.div 
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="border-t border-solis-primary/10 pt-6 mt-4 space-y-4"
      >
        <div className="flex justify-between font-serif text-2xl items-end">
          <span>Total</span>
          <span className="font-mono font-bold text-solis-primary">¥{total.toFixed(2)}</span>
        </div>

        <button
          onClick={onCheckout}
          className="w-full bg-solis-primary text-solis-bg py-4 rounded-2xl text-xs uppercase tracking-[0.2em] font-bold flex items-center justify-center group hover:bg-opacity-90 transition-colors mt-4 shadow-2xl active:scale-95 duration-200"
        >
          <span>Select Address</span>
          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
    </div>
  );
}

