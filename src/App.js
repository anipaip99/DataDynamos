import { useState } from "react";
import { Shield, User, LogOut } from "lucide-react";
import { motion } from "framer-motion";
import UploadZone from "./components/UploadZone";
import AlertPanel from "./components/AlertPanel";
import Dashboard from "./components/Dashboard";
//demo
// Import Auth tools
import { useAuth } from "./auth/AuthContext";
import Login from "./auth/Login";
import Signup from "./auth/Signup";
import { scanDocument } from "./api/sentinelApi";

// 🚀 IMPORT YOUR NEW LANDING PAGE
import CyberHero from "./components/CyberBackground";

export default function App() {
  const { user, logout } = useAuth();
  
  // Navigation States
  const [showLanding, setShowLanding] = useState(true);
  const [showLogin, setShowLogin] = useState(true);

  // Scanner States
  const [result, setResult] = useState(null);
  const [isScanning, setScanning] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const [currentFile, setCurrentFile] = useState(null);

  const handleFileSelect = async (file) => {
    setResult(null);
    setError(null);
    setCurrentFile(file);
    setScanning(true);
    try {
      const data = await scanDocument(file);
      setResult(data);
      setHistory((prev) => [data, ...prev].slice(0, 50));
    } catch (e) {
      setError("Backend connection failed. Please check if FastAPI is running.");
    } finally {
      setScanning(false);
    }
  };

  // 🛡️ THE NAVIGATION GATE 🛡️

  // 1. Landing Page
  if (!user && showLanding) {
    return <CyberHero onGetStarted={() => setShowLanding(false)} />;
  }

  // 2. Login/Signup
  if (!user && !showLanding) {
    return showLogin ? (
      <Login onSwitch={() => setShowLogin(false)} />
    ) : (
      <Signup onSwitch={() => setShowLogin(true)} />
    );
  }

  // 3. Main Dashboard UI (When Logged In)
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-cyan-500/30">
      
      {/* Header */}
      <header className="border-b border-slate-800/60 backdrop-blur sticky top-0 z-50 bg-slate-950/80">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
              <Shield size={16} className="text-white"/>
            </div>
            <span className="font-black text-lg tracking-tight">SentinelDocs</span>
            <span className="ml-1 px-1.5 py-0.5 rounded text-xs bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
              v5.0
            </span>
          </div>

          {/* User info + logout */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <div className="w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center">
                <User size={12} className="text-cyan-400"/>
              </div>
              <span>{user.name}</span>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-700 transition-all text-xs font-medium"
            >
              <LogOut size={12}/> Logout
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-2xl mx-auto px-4 pt-10 pb-4 text-center">
        <h1 className="text-3xl font-black tracking-tight mb-2">
          Welcome back,{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            {user.name.split(" ")[0]}
          </span>
        </h1>
        <p className="text-slate-400 text-sm">
          Upload a document to scan for sensitive personal data.
        </p>
      </div>

      {/* Main Scanner Area */}
      <main className="max-w-2xl mx-auto px-4 pb-16">
        {history.length > 0 && <Dashboard history={history}/>}

        <div className="rounded-2xl border border-slate-700/50 bg-slate-900/60 backdrop-blur shadow-2xl overflow-hidden">
          <div className="px-6 pt-6 pb-4 border-b border-slate-800/60">
            <h2 className="font-semibold text-slate-200 flex items-center gap-2">
              <Shield size={16} className="text-cyan-400"/>
              Document Scanner
            </h2>
            <p className="text-slate-500 text-xs mt-0.5">
              PDF, PNG, JPG — up to 10 MB
            </p>
          </div>

          <div className="p-6">
            <UploadZone
              onFileSelect={handleFileSelect}
              isScanning={isScanning}
            />
            
            {error && (
              <div className="mt-4 rounded-xl border border-red-500/30 bg-red-950/30 p-4">
                <p className="text-red-400 text-sm font-medium">❌ {error}</p>
              </div>
            )}
            
            {result && (
              <AlertPanel result={result} currentFile={currentFile}/>
            )}
          </div>
        </div>

        <p className="text-center text-slate-600 text-xs mt-8">
          SentinelDocs · No data stored · 100% local processing
        </p>
      </main>
    </div>
  );
}