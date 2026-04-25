import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, Shield, Eye, EyeOff, LogIn, AlertCircle } from "lucide-react";
import { useAuth } from "./AuthContext";

export default function Login({ onSwitch }) {
  const { login }               = useAuth();
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [showPwd,  setShowPwd]  = useState(false);
  const [error,    setError]    = useState("");
  const [loading,  setLoading]  = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 600)); // simulate async
      login(email, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center
                    justify-center px-4"
         style={{
           backgroundImage: `radial-gradient(ellipse 80% 50% at 50% -10%,
             rgba(6,182,212,0.08) 0%, transparent 60%)`
         }}>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="w-14 h-14 rounded-2xl bg-gradient-to-br
                       from-cyan-500 to-blue-600 flex items-center
                       justify-center shadow-lg mb-4"
          >
            <Shield size={28} className="text-white" />
          </motion.div>
          <h1 className="text-2xl font-black text-white tracking-tight">
            SentinelDocs
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Sign in to your account
          </p>
        </div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-slate-900/80 backdrop-blur border border-slate-700/50
                     rounded-2xl p-8 shadow-2xl"
        >
          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label className="text-slate-400 text-xs font-semibold
                                uppercase tracking-wider mb-2 block">
                Email
              </label>
              <div className="relative">
                <Mail size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2
                                 text-slate-500 pointer-events-none" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-slate-800/60 border border-slate-700
                             rounded-xl pl-10 pr-4 py-3 text-white text-sm
                             placeholder-slate-600 outline-none
                             focus:border-cyan-500 focus:ring-1
                             focus:ring-cyan-500/30 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-slate-400 text-xs font-semibold
                                uppercase tracking-wider mb-2 block">
                Password
              </label>
              <div className="relative">
                <Lock size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2
                                 text-slate-500 pointer-events-none" />
                <input
                  type={showPwd ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-800/60 border border-slate-700
                             rounded-xl pl-10 pr-10 py-3 text-white text-sm
                             placeholder-slate-600 outline-none
                             focus:border-cyan-500 focus:ring-1
                             focus:ring-cyan-500/30 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-1/2 -translate-y-1/2
                             text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPwd ? <EyeOff size={16}/> : <Eye size={16}/>}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 bg-red-500/10
                           border border-red-500/30 rounded-xl px-4 py-3"
              >
                <AlertCircle size={15} className="text-red-400 shrink-0" />
                <p className="text-red-400 text-sm">{error}</p>
              </motion.div>
            )}

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-xl font-bold text-sm
                         bg-gradient-to-r from-cyan-500 to-blue-600
                         text-white shadow-lg hover:opacity-90
                         transition-all disabled:opacity-50
                         disabled:cursor-not-allowed
                         flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30
                                border-t-white rounded-full animate-spin" />
              ) : (
                <><LogIn size={16}/> Sign In</>
              )}
            </motion.button>
          </form>

          {/* Switch to signup */}
          <p className="text-center text-slate-500 text-sm mt-6">
            Don't have an account?{" "}
            <button
              onClick={onSwitch}
              className="text-cyan-400 font-semibold hover:text-cyan-300
                         transition-colors"
            >
              Create one
            </button>
          </p>
        </motion.div>

        <p className="text-center text-slate-700 text-xs mt-6">
          SentinelDocs · Privacy-first document scanner
        </p>
      </motion.div>
    </div>
  );
}