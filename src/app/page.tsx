import Link from "next/link";
import { ShieldCheck, FileText, Lock } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-card-border/50 bg-[#0a0a0f]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              AiLegalShield
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium hover:text-white transition-colors">
              Sign In
            </Link>
            <Link href="/register" className="btn btn-primary text-sm px-4 py-2">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl -z-10" />
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Legal Protection, <br />
          <span className="text-primary">Evolved by AI.</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10">
          Upload contracts, identify risks, and negotiate with confidence using our advanced AI legal assistant.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/register" className="btn btn-primary text-lg px-8 py-3">
            Analyze My Contract
          </Link>
          <Link href="/login" className="btn btn-secondary text-lg px-8 py-3">
            View Demo
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-24 max-w-5xl text-left">
          <div className="glass-panel p-6">
            <FileText className="w-10 h-10 text-accent mb-4" />
            <h3 className="text-xl font-semibold mb-2">Instant Analysis</h3>
            <p className="text-sm">Upload any PDF contract and get an instant breakdown of risks and clauses.</p>
          </div>
          <div className="glass-panel p-6">
            <ShieldCheck className="w-10 h-10 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Risk Detection</h3>
            <p className="text-sm">Automatically flag dangerous clauses that could leave you liable.</p>
          </div>
          <div className="glass-panel p-6">
            <Lock className="w-10 h-10 text-green-500 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Secure & Private</h3>
            <p className="text-sm">Your documents are encrypted and processed with maximum security.</p>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="border-t border-card-border py-8 text-center text-sm text-gray-600">
        <p>© 2026 AiLegalShield. All rights reserved.</p>
      </footer>
    </main>
  );
}
