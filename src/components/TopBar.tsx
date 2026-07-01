import { View } from "../types";
import { UserCircle } from "lucide-react";

interface TopBarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

export function TopBar({ currentView, setCurrentView }: TopBarProps) {
  if (
    currentView === "product-detail"
  ) {
    return null;
  }

  return (
    <div className="absolute top-0 left-0 right-0 bg-solis-bg/90 backdrop-blur-md z-40 pt-safe border-b border-solis-primary/10">
      <div className="flex justify-between items-center h-16 px-4 max-w-md mx-auto">
        <div className="w-8"></div> {/* Spacer */}
        <h1 className="font-serif text-2xl tracking-wide">
          Solis Café
        </h1>
        <button
          onClick={() => setCurrentView("profile")}
          className="w-8 h-8 flex items-center justify-center rounded-full text-solis-primary/40 hover:text-solis-primary transition-colors"
        >
          <UserCircle className="w-6 h-6" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
