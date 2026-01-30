import Link from "next/link";
import { ShieldCheck, FileText, Lock, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0f] text-white selection:bg-primary/20 selection:text-primary-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-md">
        <div className="container-width flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              AiLegalShield
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="inline-flex h-9 items-center justify-center rounded-lg bg-white px-4 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32">
          {/* Background Effects */}
          <div className="absolute top-0 left-1/2 -ml-[50%] -mt-[20%] h-[800px] w-[200%] rounded-[100%] bg-primary/5 blur-3xl" />
          <div className="absolute top-20 left-1/2 h-[300px] w-[600px] -translate-x-1/2 bg-primary/20 blur-[100px]" />

          <div className="container-width relative flex flex-col items-center text-center">
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-300 backdrop-blur-sm mb-6">
              <span className="flex h-2 w-2 rounded-full bg-green-500 mr-2"></span>
              Now powered by GPT-4 Turbo
            </div>

            <h1 className="max-w-4xl text-5xl font-bold tracking-tight text-white sm:text-7xl mb-8">
              Legal Protection, <br />
              <span className="bg-gradient-to-r from-primary via-accent to-blue-400 bg-clip-text text-transparent">
                Evolved by AI.
              </span>
            </h1>

            <p className="max-w-2xl text-lg text-zinc-400 mb-10 leading-relaxed">
              Upload contracts, identify risks instantly, and negotiate with confidence using our advanced AI legal assistant.
              Secure, private, and faster than any lawyer.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-8 text-base font-medium text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-hover hover:scale-105 active:scale-95"
              >
                Analyze My Contract
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-8 text-base font-medium text-white backdrop-blur-sm transition-all hover:bg-white/10"
              >
                View Demo
              </Link>
            </div>

            {/* Stats/Social Proof */}
            <div className="mt-16 flex items-center gap-8 text-zinc-500 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Instant Analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Bank-grade Security</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>24/7 Availability</span>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="border-t border-white/5 bg-white/[0.02] py-24">
          <div className="container-width">
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">Why Choose AiLegalShield?</h2>
              <p className="text-zinc-400">Everything you need to sign contracts with total peace of mind.</p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {/* Feature 1 */}
              <div className="group relative rounded-2xl border border-white/10 bg-[#13131f] p-8 transition-all hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                  <FileText className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-white">Instant Analysis</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Upload any PDF contract and get an instant, clause-by-clause breakdown of risks, obligations, and hidden terms.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="group relative rounded-2xl border border-white/10 bg-[#13131f] p-8 transition-all hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-white">Risk Detection</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Our AI automatically flags dangerous clauses, ambiguous terms, and missing protections that could leave you liable.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="group relative rounded-2xl border border-white/10 bg-[#13131f] p-8 transition-all hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10">
                  <Lock className="h-6 w-6 text-green-500" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-white">Secure & Private</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Your documents are encrypted at rest and in transit. We prioritize your data privacy with enterprise-grade security.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 text-center text-sm text-zinc-600">
        <div className="container-width flex flex-col items-center justify-between gap-4 md:flex-row">
          <p>© 2026 AiLegalShield. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-zinc-400">Privacy Policy</Link>
            <Link href="#" className="hover:text-zinc-400">Terms of Service</Link>
            <Link href="#" className="hover:text-zinc-400">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
