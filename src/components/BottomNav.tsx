import { Coffee, ShoppingBag, MapPin, User, LogIn } from "lucide-react";
import { View } from "../types";
import { motion } from "motion/react";

interface BottomNavProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  cartItemCount: number;
}

export function BottomNav({
  currentView,
  setCurrentView,
  cartItemCount,
}: BottomNavProps) {
  // Only show bottom nav for customer facing views
  if (
    currentView === "product-detail"
  ) {
    return null;
  }

  const navItems = [
    { id: "menu" as View, icon: Coffee, label: "Menu" },
    { id: "orders" as View, icon: ShoppingBag, label: "Orders" },
    { id: "cart" as View, icon: ShoppingBag, label: "Cart" },
    { id: "profile" as View, icon: User, label: "Profile" },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-solis-bg/90 backdrop-blur-md border-t border-solis-primary/10 pb-safe z-50">
      <div className="flex justify-around items-center h-20 max-w-md mx-auto px-4">
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          const Icon = item.icon;
          return (
            <motion.button
              whileTap={{ scale: 0.8 }}
              key={item.id}
              onClick={() => {
                if (navigator.vibrate) navigator.vibrate(20);
                setCurrentView(item.id);
              }}
              className={`flex flex-col items-center justify-center w-16 h-full relative ${
                isActive ? "text-solis-primary" : "text-solis-primary/30"
              }`}
            >
              <Icon className="w-6 h-6 mb-1.5" strokeWidth={isActive ? 2.5 : 1.5} />
              <span className={`text-[9px] uppercase tracking-widest ${isActive ? "font-bold" : "font-medium"}`}>
                {item.label}
              </span>
              {item.id === "cart" && cartItemCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-2 bg-solis-accent text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                >
                  {cartItemCount}
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

