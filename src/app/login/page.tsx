"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";
import { ShieldCheck, Mail, Lock, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // The backend expects x-www-form-urlencoded for OAuth2 password flow
      const formData = new URLSearchParams();
      formData.append("username", email);
      formData.append("password", password);

      const data = await apiRequest("/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      });

      login(data.access_token);
    } catch (err: any) {
      setError(err.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -z-10 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[100px] -z-10 translate-x-1/2 translate-y-1/2" />

        <div className="w-full max-w-md glass-panel p-8 animate-in fade-in zoom-in duration-500">
            <div className="text-center mb-8">
                <Link href="/" className="inline-flex items-center gap-2 mb-4">
                    <ShieldCheck className="w-8 h-8 text-primary" />
                    <span className="text-xl font-bold">AiLegalShield</span>
                </Link>
                <h1 className="text-2xl font-bold mb-2">Welcome Back</h1>
                <p className="text-gray-400">Sign in to access your legal assistant.</p>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-lg mb-6 text-sm">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="form-group">
                    <label className="label">Email Address</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                        <input 
                            type="email" 
                            className="input pl-10" 
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required 
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label className="label">Password</label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                        <input 
                            type="password" 
                            className="input pl-10" 
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required 
                        />
                    </div>
                </div>

                <button 
                    type="submit" 
                    className="btn btn-primary w-full"
                    disabled={loading}
                >
                    {loading ? "Signing in..." : (
                        <span className="flex items-center gap-2">
                            Sign In <ArrowRight className="w-4 h-4" />
                        </span>
                    )}
                </button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-400">
                Don't have an account?{" "}
                <Link href="/register" className="text-primary hover:underline">
                    Sign up
                </Link>
            </div>
        </div>
    </main>
  );
}
