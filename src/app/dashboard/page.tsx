import Link from "next/link";
import { UploadCloud, MessageSquare, History, FileCheck, ArrowUpRight } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Dashboard Overview</h1>
          <p className="text-zinc-400">Welcome back. Here is your contract analysis summary.</p>
        </div>
        <Link href="/dashboard/upload" className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-hover hover:scale-105 active:scale-95">
          <UploadCloud className="w-4 h-4 mr-2" />
          New Analysis
        </Link>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#13131f]/50 p-6 backdrop-blur-xl transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
          <div className="absolute right-0 top-0 p-6 opacity-10 transition-opacity group-hover:opacity-20">
            <FileCheck className="h-24 w-24 text-primary" />
          </div>
          <div className="relative">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <FileCheck className="h-5 w-5 text-primary" />
            </div>
            <p className="text-sm font-medium text-zinc-400">Total Analyzed</p>
            <h2 className="mt-2 text-4xl font-bold text-white">0</h2>
            <p className="mt-2 text-xs flex items-center gap-1 text-zinc-500">
              <span className="text-emerald-500 flex items-center">+0% <ArrowUpRight className="w-3 h-3" /></span> from last month
            </p>
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#13131f]/50 p-6 backdrop-blur-xl transition-all hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5">
          <div className="absolute right-0 top-0 p-6 opacity-10 transition-opacity group-hover:opacity-20">
            <History className="h-24 w-24 text-accent" />
          </div>
          <div className="relative">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
              <History className="h-5 w-5 text-accent" />
            </div>
            <p className="text-sm font-medium text-zinc-400">Recent Scans</p>
            <h2 className="mt-2 text-4xl font-bold text-white">0</h2>
            <p className="mt-2 text-xs text-zinc-500">
              No recent activity
            </p>
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-2xl border border-primary/20 bg-primary/5 p-6 backdrop-blur-xl transition-all hover:border-primary/50 hover:bg-primary/10">
          <div className="flex h-full flex-col justify-between">
            <div>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                <UploadCloud className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-white">Quick Analysis</h3>
              <p className="mt-2 text-sm text-zinc-400">
                Upload a contract now to get instant legal insights and risk detection.
              </p>
            </div>
            <Link
              href="/dashboard/upload"
              className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white"
            >
              Start Upload
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Actions / Recent */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-white/10 bg-[#13131f]/50 p-6 backdrop-blur-xl">
          <h3 className="mb-6 flex items-center gap-2 text-lg font-semibold text-white">
            <History className="h-5 w-5 text-primary" />
            Recent Activity
          </h3>
          <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-black/20 text-center">
            <div className="rounded-full bg-white/5 p-4 mb-3">
              <FileCheck className="h-6 w-6 text-zinc-500" />
            </div>
            <p className="text-sm text-zinc-400">No recent contracts analyzed</p>
            <Link href="/dashboard/upload" className="mt-2 text-sm text-primary hover:underline hover:text-primary-hover">
              Start your first analysis
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#13131f]/50 p-6 backdrop-blur-xl">
          <h3 className="mb-6 flex items-center gap-2 text-lg font-semibold text-white">
            <MessageSquare className="h-5 w-5 text-accent" />
            Quick AI Chat
          </h3>
          <p className="mb-8 text-sm text-zinc-400">
            Have a general legal question? Ask our AI assistant without uploading a specific document. Get answers about local laws, contract terms, or general guidance.
          </p>
          <Link
            href="/dashboard/chat"
            className="group flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-white/10 bg-white/5 py-8 transition-all hover:border-primary/50 hover:bg-primary/5"
          >
            <div className="mb-3 rounded-full bg-primary/10 p-4 transition-transform group-hover:scale-110">
              <MessageSquare className="h-8 w-8 text-primary" />
            </div>
            <span className="text-base font-medium text-white">Open Legal Assistant</span>
            <span className="text-xs text-zinc-500 mt-1">Ask anything, anytime</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
