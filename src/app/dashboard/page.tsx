import Link from "next/link";
import { UploadCloud, MessageSquare, History, FileCheck } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard Overview</h1>
        <p className="text-gray-400">Welcome back. Here is your contract analysis summary.</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <FileCheck className="w-24 h-24" />
          </div>
          <p className="text-sm font-medium text-gray-400 mb-1">Total Analyzed</p>
          <h2 className="text-4xl font-bold">0</h2>
          <p className="text-xs text-primary mt-2 flex items-center gap-1">
            +0% <span className="text-gray-500">from last month</span>
          </p>
        </div>
        
        <div className="glass-panel p-6 relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
             <History className="w-24 h-24" />
          </div>
          <p className="text-sm font-medium text-gray-400 mb-1">Recent Scans</p>
          <h2 className="text-4xl font-bold">0</h2>
          <p className="text-xs text-gray-500 mt-2">
            No recent activity
          </p>
        </div>

         <div className="glass-panel p-6 flex flex-col justify-center items-start gap-3 bg-primary/5 border-primary/20">
            <h3 className="font-semibold text-lg">Start New Analysis</h3>
            <p className="text-sm text-gray-400">Upload a contract to get instant legal insights.</p>
            <Link href="/dashboard/upload" className="btn btn-primary w-full mt-2">
               <UploadCloud className="w-4 h-4 mr-2" />
               Upload Contract
            </Link>
         </div>
      </div>

      {/* Quick Actions / Recent */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-panel p-6 min-h-[300px]">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <History className="w-5 h-5 text-gray-400" />
            Recent Activity
          </h3>
          <div className="flex flex-col items-center justify-center h-48 text-gray-500 text-sm border border-dashed border-gray-700 rounded-lg bg-black/20">
            <p>No recent contracts analyzed</p>
            <Link href="/dashboard/upload" className="text-primary hover:underline mt-2">
              Start your first analysis
            </Link>
          </div>
        </div>

        <div className="glass-panel p-6 min-h-[300px]">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-gray-400" />
            Quick AI Chat
          </h3>
          <p className="text-sm text-gray-400 mb-6">
            Have a general legal question? Ask our AI assistant without uploading a specific document.
          </p>
          <div className="flex-1">
             <Link href="/dashboard/chat" className="btn btn-secondary w-full py-8 border-dashed flex-col gap-2 hover:border-primary/50 hover:bg-primary/5">
                <MessageSquare className="w-8 h-8 text-primary" />
                <span>Open Legal Assistant</span>
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
