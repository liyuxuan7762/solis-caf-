import { useState } from "react";
import { Address } from "../types";
import { SwipeToDelete } from "./SwipeToDelete";
import { Plus, Check, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AddressesProps {
  addresses: Address[];
  onAddAddress: (addr: Omit<Address, "id">) => void;
  onRemoveAddress: (id: string) => void;
  onSelectAddress?: (addr: Address) => void;
  onBack?: () => void;
  isSelectionMode?: boolean;
}

export function Addresses({
  addresses,
  onAddAddress,
  onRemoveAddress,
  onSelectAddress,
  onBack,
  isSelectionMode,
}: AddressesProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newAddr, setNewAddr] = useState({
    buildingNumber: "",
    level: "",
    extraInfo: "",
  });

  const handleSave = () => {
    if (newAddr.buildingNumber) {
      onAddAddress(newAddr);
      setIsAdding(false);
      setNewAddr({ buildingNumber: "", level: "", extraInfo: "" });
    }
  };

  if (isAdding) {
    return (
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="pt-20 pb-32 px-4 max-w-md mx-auto min-h-full"
      >
        <div className="flex items-center mb-6">
          <button
            onClick={() => setIsAdding(false)}
            className="mr-3 text-solis-primary"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="font-serif text-3xl">New Address</h2>
        </div>

        <div className="space-y-4">
          <div className="flex space-x-4">
            <input
              type="text"
              placeholder="Building No."
              value={newAddr.buildingNumber}
              onChange={(e) =>
                setNewAddr((s) => ({ ...s, buildingNumber: e.target.value }))
              }
              className="w-1/2 bg-solis-surface transition-colors duration-500 px-4 py-4 rounded-2xl border border-solis-primary/10 font-sans focus:outline-none focus:border-solis-primary/30 text-sm transition-colors"
            />
            <input
              type="text"
              placeholder="Level/Apt"
              value={newAddr.level}
              onChange={(e) =>
                setNewAddr((s) => ({ ...s, level: e.target.value }))
              }
              className="w-1/2 bg-solis-surface transition-colors duration-500 px-4 py-4 rounded-2xl border border-solis-primary/10 font-sans focus:outline-none focus:border-solis-primary/30 text-sm transition-colors"
            />
          </div>
          <textarea
            placeholder="Extra instructions (e.g., Gate code, leave at door)"
            value={newAddr.extraInfo}
            onChange={(e) =>
              setNewAddr((s) => ({ ...s, extraInfo: e.target.value }))
            }
            rows={3}
            className="w-full bg-solis-surface transition-colors duration-500 px-4 py-4 rounded-2xl border border-solis-primary/10 font-sans focus:outline-none focus:border-solis-primary/30 text-sm transition-colors resize-none"
          />
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-solis-primary text-solis-bg py-4 rounded-2xl text-xs uppercase tracking-[0.2em] font-bold mt-8 shadow-2xl active:scale-95 duration-200"
        >
          Save Address
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-20 pb-32 px-4 max-w-md mx-auto min-h-full"
    >
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          {onBack && (
            <button onClick={onBack} className="mr-3 text-solis-primary">
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-3xl"
          >
            {isSelectionMode ? "Deliver To" : "Saved Addresses"}
          </motion.h2>
        </div>
        <motion.button
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          onClick={() => setIsAdding(true)}
          className="w-10 h-10 bg-solis-surface transition-colors duration-500 rounded-full flex items-center justify-center text-solis-primary shadow-lg border border-solis-primary/10 active:scale-90 duration-200"
        >
          <Plus className="w-5 h-5" />
        </motion.button>
      </div>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {addresses.map((addr, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.05 }}
              key={addr.id}
            >
              <SwipeToDelete
                onDelete={() => onRemoveAddress(addr.id)}
              >
                <div
                  className={`p-5 bg-solis-surface transition-colors duration-500 rounded-2xl border border-solis-primary/10 transition-colors ${isSelectionMode ? "cursor-pointer hover:bg-solis-muted active:scale-[0.98] duration-200" : ""}`}
                  onClick={() =>
                    isSelectionMode && onSelectAddress && onSelectAddress(addr)
                  }
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-serif text-base mb-1">Building {addr.buildingNumber}</h3>
                      {addr.level && (
                        <p className="text-[10px] uppercase tracking-widest opacity-60 mt-0.5">
                          Level {addr.level}
                        </p>
                      )}
                      {addr.extraInfo && (
                        <p className="text-[10px] uppercase tracking-widest opacity-40 mt-1 italic">
                          "{addr.extraInfo}"
                        </p>
                      )}
                    </div>
                    {isSelectionMode && (
                      <div className="w-6 h-6 rounded-full border border-solis-primary/30 flex items-center justify-center">
                        {/* Select indicator could go here */}
                      </div>
                    )}
                  </div>
                </div>
              </SwipeToDelete>
            </motion.div>
          ))}
        </AnimatePresence>
        {addresses.length === 0 && (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-[10px] uppercase tracking-widest opacity-60 mt-10"
          >
            No saved addresses yet.
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}

