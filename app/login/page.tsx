"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Loader2, Lock, Mail, ArrowRight, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      // --- VERSI SIMPEL (TANPA DELAY) ---
      // Karena middleware sudah dihapus/dimatikan, kita bisa langsung
      // pindah halaman tanpa perlu refresh atau nunggu cookie sync.
      router.push("/admin");

    } catch (error) {
      let message = "Terjadi kesalahan saat login.";
      if (error instanceof Error) {
        message = error.message; 
      } else if (typeof error === "string") {
        message = error;
      }

      if (message.includes("Invalid login")) {
        message = "Email atau password salah, cek lagi ya!";
      }

      setErrorMsg(message);
      setIsLoading(false); // Stop loading jika error
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-[-20%] left-[-10%] w-125 h-125 bg-white/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-125 h-125 bg-white/5 rounded-full blur-[120px]" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl relative z-10"
      >
        <div className="p-10">
          
          <div className="text-center mb-10">
            <motion.div 
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring" }}
              className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center mx-auto mb-5 text-white font-bold text-2xl shadow-xl shadow-black/20"
            >
              V
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="text-3xl font-bold text-neutral-900 tracking-tight"
            >
              Vexity<span className="text-neutral-400 font-medium">Core</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
              className="text-neutral-500 text-sm mt-2 font-medium"
            >
              Sign in to access admin workspace
            </motion.p>
          </div>

          {errorMsg && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
              className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-xs font-bold rounded-2xl flex items-center gap-3"
            >
              <AlertCircle size={16} className="shrink-0" /> 
              {errorMsg}
            </motion.div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
              <div className="relative group">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-black transition-colors" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@vexity.com"
                  className="w-full pl-12 pr-4 py-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-semibold outline-none focus:border-black focus:ring-1 focus:ring-black/10 transition-all placeholder:text-neutral-400 text-neutral-900"
                />
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
              <div className="relative group">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-black transition-colors" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full pl-12 pr-4 py-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-semibold outline-none focus:border-black focus:ring-1 focus:ring-black/10 transition-all placeholder:text-neutral-400 text-neutral-900"
                />
              </div>
            </motion.div>

            <motion.button 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
              type="submit" 
              disabled={isLoading}
              className="w-full bg-black text-white py-4 rounded-xl font-bold text-sm hover:bg-neutral-800 hover:shadow-lg hover:shadow-black/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group"
            >
              {isLoading ? (
                <Loader2 size={20} className="animate-spin text-white/50" />
              ) : (
                <>
                  Sign In <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </motion.button>
          </form>

        </div>
        
        <div className="p-4 bg-neutral-50 border-t border-neutral-100 text-center">
           <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">
             Protected by Vexity Security
           </p>
        </div>
      </motion.div>
    </div>
  );
}