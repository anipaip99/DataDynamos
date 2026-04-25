import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, User, Shield, Eye, EyeOff,
         UserPlus, AlertCircle, CheckCircle2 } from "lucide-react";
import { useAuth } from "./AuthContext";

export default function Signup({ onSwitch }) {
  const { signup }              = useAuth();
  const [name,     setName]     = useState("");
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [confirm,  setConfirm]  = useState("");
  const [showPwd,  setShowPwd]  = useState(false);
  const [error,    setError]    = useState("");
  const [loading,  setLoading]  = useState(false);

  // Password strength
  const strength = (() => {
    if (password.length === 0) return 0;
    let s = 0;
    if (password.length >= 8)          s++;
    if (/[A-Z]/.test(password))        s++;
    if (/[0-9]/.test(password))        s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    return s;
  })();

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = [
    "", "bg-red-500", "bg-amber-500", "bg-yellow-400", "bg-emerald-500"
  ][strength];

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    if (!name || !email || !password || !confirm) {
      setError("Please fill in all fields.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 600));
      signup(email, password, name);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center
                    justify-center px-4 py-10"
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
            Create your free account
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
          <form onSubmit={handleSignup} className="space-y-4">

            {/* Name */}
            <div>
              <label className="text-slate-400 text-xs font-semibold
                                uppercase tracking-wider mb-2 block">
                Full Name
              </label>
              <div className="relative">
                <User size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2
                                 text-slate-500 pointer-events-none" />
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Ajay Kumar"
                  className="w-full bg-slate-800/60 border border-slate-700
                             rounded-xl pl-10 pr-4 py-3 text-white text-sm
                             placeholder-slate-600 outline-none
                             focus:border-cyan-500 focus:ring-1
                             focus:ring-cyan-500/30 transition-all"
                />
              </div>
            </div>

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

              {/* Strength bar */}
              {password.length > 0 && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[1,2,3,4].map(i => (
                      <div key={i}
                           className={`h-1 flex-1 rounded-full transition-all
                             ${i <= strength ? strengthColor : "bg-slate-700"}`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-slate-500">
                    Strength:{" "}
                    <span className={`font-semibold ${
                      strength <= 1 ? "text-red-400"     :
                      strength === 2 ? "text-amber-400"  :
                      strength === 3 ? "text-yellow-400" :
                                       "text-emerald-400"
                    }`}>
                      {strengthLabel}
                    </span>
                  </p>
                </div>
              )}
            </div>

            {/* Confirm */}
            <div>
              <label className="text-slate-400 text-xs font-semibold
                                uppercase tracking-wider mb-2 block">
                Confirm Password
              </label>
              <div className="relative">
                <Lock size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2
                                 text-slate-500 pointer-events-none" />
                <input
                  type="password"
                  value={confirm}
                  onChange={e => setConfirm(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-800/60 border border-slate-700
                             rounded-xl pl-10 pr-10 py-3 text-white text-sm
                             placeholder-slate-600 outline-none
                             focus:border-cyan-500 focus:ring-1
                             focus:ring-cyan-500/30 transition-all"
                />
                {confirm && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {confirm === password
                      ? <CheckCircle2 size={16} className="text-emerald-400"/>
                      : <AlertCircle  size={16} className="text-red-400"/>}
                  </div>
                )}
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
                <AlertCircle size={15} className="text-red-400 shrink-0"/>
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
                         text-white shadow-lg hover:opacity-90 transition-all
                         disabled:opacity-50 disabled:cursor-not-allowed
                         flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30
                                border-t-white rounded-full animate-spin"/>
              ) : (
                <><UserPlus size={16}/> Create Account</>
              )}
            </motion.button>
          </form>

          {/* Switch to login */}
          <p className="text-center text-slate-500 text-sm mt-6">
            Already have an account?{" "}
            <button
              onClick={onSwitch}
              className="text-cyan-400 font-semibold
                         hover:text-cyan-300 transition-colors"
            >
              Sign in
            </button>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}