import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Order } from "../types";
import { Package, ChevronDown, ChevronUp, Star, ShoppingBag } from "lucide-react";

interface OrdersProps {
  orders: Order[];
  onRateOrder?: (orderId: string, rating: number) => void;
  onReorder?: (order: Order) => void;
}

export function Orders({ orders, onRateOrder, onReorder }: OrdersProps) {
  const [expandedOrders, setExpandedOrders] = useState<Record<string, boolean>>({});

  const toggleOrder = (id: string) => {
    setExpandedOrders((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  if (orders.length === 0) {
    return (
      <div className="pt-24 px-4 max-w-md mx-auto min-h-full flex flex-col items-center justify-center pb-32">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-20 h-20 bg-solis-surface transition-colors duration-500 rounded-full flex items-center justify-center mb-6 shadow-2xl border border-solis-primary/10"
        >
          <Package className="w-8 h-8 text-solis-primary/30" />
        </motion.div>
        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="font-serif text-3xl mb-2"
        >
          No past orders
        </motion.h2>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-[10px] uppercase tracking-widest opacity-60 text-center"
        >
          Your order history will appear here once you place an order.
        </motion.p>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-solis-primary/10 text-solis-primary";
      case "Preparing":
        return "bg-solis-primary text-solis-bg";
      case "Ready":
        return "bg-green-100 text-green-800";
      case "Completed":
        return "bg-solis-primary/5 text-solis-primary/60";
      default:
        return "bg-solis-primary/10 text-solis-primary/60";
    }
  };

  const steps = ["Pending", "Preparing", "Ready", "Completed"];

  const OrderProgress = ({ status }: { status: string }) => {
    const currentIndex = steps.indexOf(status);
    
    return (
      <div className="flex items-center justify-between w-full mb-8 mt-2 relative px-2">
        <div className="absolute left-4 right-4 top-1.5 -translate-y-1/2 h-0.5 bg-solis-primary/10 z-0"></div>
        <div 
          className="absolute left-4 top-1.5 -translate-y-1/2 h-0.5 bg-solis-primary z-0 transition-all duration-700 ease-in-out" 
          style={{ width: `calc(${(currentIndex / (steps.length - 1)) * 100}% - 2rem)` }}
        ></div>
        {steps.map((step, index) => {
          const isCompleted = index <= currentIndex;
          const isActive = index === currentIndex && status !== "Completed";
          return (
            <div key={step} className="flex flex-col items-center relative z-10 w-12">
              <div className="relative mb-2">
                {isActive && (
                  <div className="absolute inset-0 rounded-full bg-solis-primary animate-pulse-ring" />
                )}
                <div className={`w-3 h-3 rounded-full transition-colors duration-700 ${isCompleted ? 'bg-solis-primary' : 'bg-solis-primary/20'} border-2 border-solis-surface relative z-10`} />
              </div>
              <span className={`text-[8px] uppercase tracking-widest text-center mt-1 ${isCompleted ? 'text-solis-primary font-bold' : 'text-solis-primary/40'}`}>
                {step}
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  const stats = React.useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    let monthlyOrders = 0;
    let yearlyOrders = 0;
    let totalOrders = orders.length;

    orders.forEach(order => {
      const date = new Date(order.date);
      if (date.getFullYear() === currentYear) {
        yearlyOrders++;
        if (date.getMonth() === currentMonth) {
          monthlyOrders++;
        }
      }
    });

    return { monthlyOrders, yearlyOrders, totalOrders };
  }, [orders]);

  return (
    <div className="pt-20 pb-32 px-4 max-w-md mx-auto min-h-full">
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif text-3xl mb-6"
      >
        Your Orders
      </motion.h2>

      {stats.totalOrders > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 bg-solis-surface transition-colors duration-500 p-5 rounded-[32px] shadow-sm border border-solis-primary/10"
        >
          <div className="mb-6 flex items-end justify-between">
            <h3 className="font-serif text-xl leading-none">Spending Habits</h3>
            <span className="text-[10px] uppercase tracking-widest opacity-60 font-sans leading-none">Summary</span>
          </div>
          <div className="flex justify-between items-end gap-2 text-center">
            <div className="flex flex-col flex-1 bg-solis-primary/5 rounded-2xl p-4">
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-70 mb-2">MONTH</span>
              <span className="font-serif text-4xl text-solis-accent">{stats.monthlyOrders}</span>
            </div>
            <div className="flex flex-col flex-1 bg-solis-primary/5 rounded-2xl p-4">
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-70 mb-2">YEAR</span>
              <span className="font-serif text-4xl text-solis-accent">{stats.yearlyOrders}</span>
            </div>
            <div className="flex flex-col flex-1 bg-solis-primary/5 rounded-2xl p-4">
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-70 mb-2">TOTAL</span>
              <span className="font-serif text-4xl text-solis-accent">{stats.totalOrders}</span>
            </div>
          </div>
        </motion.div>
      )}

      <div className="space-y-4">
        {orders.map((order, index) => {
          const isExpanded = expandedOrders[order.id];
          return (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              key={order.id}
              className="bg-solis-surface transition-colors duration-500 p-5 rounded-2xl shadow-sm border border-solis-primary/10 cursor-pointer transition-colors hover:bg-solis-muted"
              onClick={() => toggleOrder(order.id)}
            >
              <motion.div layout className="flex justify-between items-center mb-4">
                <div className="flex flex-col">
                  <span className="font-mono text-xs text-solis-primary/60 font-bold mb-1">
                    {new Date(order.date).toLocaleDateString()} • {new Date(order.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <span className="font-mono text-[10px] text-solis-primary/40 uppercase tracking-widest">
                    Order #{order.id.slice(0, 8)}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${getStatusColor(order.status)}`}
                  >
                    {order.status}
                  </span>
                  <motion.div 
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    className="text-solis-primary/40"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </div>
              </motion.div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 pb-2">
                      <OrderProgress status={order.status} />
                    </div>
                    <div className="space-y-4 mb-4 border-b border-solis-primary/10 pb-4 mt-2">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center text-sm"
                        >
                          <div className="w-12 h-12 rounded-xl overflow-hidden bg-solis-muted flex-shrink-0 mr-4 border border-solis-primary/10">
                            <img
                              src={item.product.imageUrl}
                              alt={item.product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <span className="font-serif text-sm leading-tight">
                                <span className="text-solis-primary/40 mr-2 font-mono text-sm">{item.quantity}x</span>
                                {item.product.name}
                              </span>
                              <span className="font-mono font-bold ml-2">
                                ¥{item.totalPrice.toFixed(2)}
                              </span>
                            </div>
                            {Object.values(item.selections).filter(Boolean).length > 0 && (
                              <div className="text-[10px] uppercase tracking-widest text-solis-primary/50 mt-1">
                                {Object.values(item.selections).filter(Boolean).join(" • ")}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div layout className="flex justify-between items-center font-serif mt-2">
                <span className="text-[10px] uppercase tracking-widest opacity-60 font-sans">Total</span>
                <span className="font-serif text-xl">
                  ¥{order.total.toFixed(2)}
                </span>
              </motion.div>

              {order.status === "Completed" && (
                <motion.div layout className="mt-6 pt-4 border-t border-solis-primary/10 flex flex-col items-center">
                  <span className="text-[10px] uppercase tracking-widest opacity-60 mb-3">
                    {order.rating ? "Your Rating" : "Rate this order"}
                  </span>
                  <div className="flex space-x-2 mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onRateOrder) {
                            onRateOrder(order.id, star);
                          }
                        }}
                        disabled={!!order.rating}
                        className={`transition-all duration-200 ${
                          order.rating && star <= order.rating
                            ? "text-solis-primary scale-110"
                            : order.rating
                            ? "text-solis-primary/20"
                            : "text-solis-primary/30 hover:text-solis-primary hover:scale-110 active:scale-95"
                        }`}
                      >
                        <Star className="w-6 h-6" fill={order.rating && star <= order.rating ? "currentColor" : "none"} />
                      </button>
                    ))}
                  </div>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onReorder) {
                        onReorder(order);
                      }
                    }}
                    className="flex items-center space-x-2 px-6 py-3 bg-solis-primary text-solis-bg rounded-full text-xs font-bold uppercase tracking-widest active:scale-95 transition-transform w-full justify-center"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Quick Reorder</span>
                  </button>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
