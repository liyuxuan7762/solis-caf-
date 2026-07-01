import { View, User } from "../types";
import { MapPin, Lock, Moon, Sun } from "lucide-react";
import { motion } from "motion/react";

interface ProfileProps {
  user: User | null;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onNavigate: (view: View) => void;
}

export function Profile({ user, theme, onToggleTheme, onNavigate }: ProfileProps) {
  return (
    <div className="pt-20 pb-32 px-4 max-w-md mx-auto min-h-full">
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif text-3xl mb-6"
      >
        Profile
      </motion.h2>

      {user && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-solis-surface transition-colors duration-500 p-6 rounded-2xl shadow-sm border border-solis-primary/10 mb-8 flex items-center"
        >
          <div className="w-16 h-16 bg-solis-primary rounded-full text-solis-bg flex items-center justify-center font-serif text-2xl">
            {user.name.charAt(0)}
          </div>
          <div className="ml-4">
            <h3 className="font-serif text-xl">{user.name}</h3>
            <p className="text-[10px] uppercase tracking-widest opacity-60 mt-1">{user.email}</p>
          </div>
        </motion.div>
      )}

      <div className="space-y-3 mb-10">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          onClick={onToggleTheme}
          className="w-full bg-solis-surface transition-colors duration-500 p-4 rounded-2xl border border-solis-primary/10 flex items-center text-left hover:bg-solis-muted transition-colors active:scale-95 duration-200"
        >
          <div className="w-10 h-10 rounded-full bg-solis-primary/5 flex items-center justify-center mr-4 text-solis-primary">
            {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </div>
          <span className="text-xs uppercase tracking-widest font-bold flex-1">
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </span>
          <div className={`w-10 h-6 rounded-full border border-solis-primary/20 flex items-center px-1 transition-colors duration-300 ${theme === "dark" ? 'bg-solis-primary' : 'bg-transparent'}`}>
             <div className={`w-4 h-4 rounded-full transition-transform duration-300 ${theme === "dark" ? 'translate-x-4 bg-solis-bg' : 'translate-x-0 bg-solis-primary'}`}></div>
          </div>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          onClick={() => onNavigate("addresses")}
          className="w-full bg-solis-surface transition-colors duration-500 p-4 rounded-2xl border border-solis-primary/10 flex items-center text-left hover:bg-solis-muted transition-colors active:scale-95 duration-200"
        >
          <div className="w-10 h-10 rounded-full bg-solis-primary/5 flex items-center justify-center mr-4 text-solis-primary">
            <MapPin className="w-5 h-5" />
          </div>
          <span className="text-xs uppercase tracking-widest font-bold flex-1">Saved Addresses</span>
        </motion.button>
      </div>
    </div>
  );
}

