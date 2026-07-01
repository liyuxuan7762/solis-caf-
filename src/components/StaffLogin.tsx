import React, { useState } from "react";
import { View } from "../types";
import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

interface StaffLoginProps {
  onLogin: () => void;
  onBack?: () => void;
}

export function StaffLogin({ onLogin, onBack }: StaffLoginProps) {
  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (employeeId && password) {
      onLogin();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: "100%" }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="min-h-full bg-[#1f3d32] text-[#fff8f4] pt-12 px-6 flex flex-col"
    >
      {onBack && (
        <button
          onClick={onBack}
          className="w-10 h-10 mb-8 flex items-center justify-center -ml-2 text-[#fff8f4]/70 hover:text-[#fff8f4]"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
      )}

      <div className="flex-1 flex flex-col justify-center pb-32">
        <motion.span 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-[10px] tracking-[0.3em] uppercase opacity-60 mb-4 block text-[#fff8f4]"
        >
          Internal
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="font-serif text-5xl leading-tight mb-8"
        >
          Solis
          <br />
          Café
        </motion.h1>

        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          onSubmit={handleSubmit} 
          className="space-y-6"
        >
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-[#fff8f4]/60 mb-2">
              Employee ID
            </label>
            <input
              type="text"
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              className="w-full bg-[#fff8f4]/10 border border-[#fff8f4]/20 rounded-2xl px-4 py-4 font-mono text-sm text-[#fff8f4] focus:outline-none focus:border-[#fff8f4]/50 transition-colors placeholder:text-[#fff8f4]/30"
              placeholder="EMP-1042"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-widest text-[#fff8f4]/60 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#fff8f4]/10 border border-[#fff8f4]/20 rounded-2xl px-4 py-4 font-mono text-sm text-[#fff8f4] focus:outline-none focus:border-[#fff8f4]/50 transition-colors placeholder:text-[#fff8f4]/30"
              placeholder="••••••••"
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-[#fff8f4] text-[#1f3d32] py-4 rounded-2xl text-xs uppercase tracking-[0.2em] font-bold mt-4 hover:bg-white transition-colors"
          >
            Authenticate
          </motion.button>
        </motion.form>
      </div>
    </motion.div>
  );
}

