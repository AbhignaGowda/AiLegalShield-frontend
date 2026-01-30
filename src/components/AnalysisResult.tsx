import { AlertTriangle, CheckCircle, Shield } from "lucide-react";
import clsx from "clsx";

interface Risk {
  clause: string;
  risk: string;
  severity: "High" | "Medium" | "Low";
  suggestion: string;
  safer_alternative: string;
}

interface AnalysisData {
  summary: string;
  risks: Risk[];
  overall_score: number;
}

interface AnalysisResultProps {
  analysis: AnalysisData;
  filename: string;
  onReset: () => void;
}

export default function AnalysisResult({ analysis, filename, onReset }: AnalysisResultProps) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="bg-[#13131f]/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-white/5 pb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Contract Analysis</h2>
              <p className="text-sm text-zinc-400">{filename}</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-sm font-medium text-zinc-400 mb-2">Safety Score</span>
            <div className="flex items-center gap-3">
              <div className="h-2 w-32 bg-white/10 rounded-full overflow-hidden">
                <div
                  className={clsx(
                    "h-full rounded-full transition-all duration-1000 ease-out",
                    analysis.overall_score > 70 ? "bg-red-500" :
                      analysis.overall_score > 40 ? "bg-yellow-500" :
                        "bg-emerald-500"
                  )}
                  style={{ width: `${analysis.overall_score * 10}%` }}
                />
              </div>
              <div className={clsx(
                "text-xl font-bold px-3 py-1 rounded-lg border",
                analysis.overall_score > 70 ? "bg-red-500/10 border-red-500/20 text-red-500" :
                  analysis.overall_score > 40 ? "bg-yellow-500/10 border-yellow-500/20 text-yellow-500" :
                    "bg-emerald-500/10 border-emerald-500/20 text-emerald-500"
              )}>
                {analysis.overall_score}/10
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mb-12">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-white">
            <CheckCircle className="w-5 h-5 text-emerald-500" />
            Executive Summary
          </h3>
          <div className="bg-white/5 p-6 rounded-2xl border border-white/5 text-zinc-300 leading-relaxed shadow-inner">
            {analysis.summary}
          </div>
        </div>

        {/* Risks */}
        <div>
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2 text-white">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            Identified Risks & Recommendations
          </h3>
          <div className="space-y-6">
            {analysis.risks.map((risk, idx) => (
              <div key={idx} className="bg-[#0a0a0f]/50 rounded-xl border border-white/10 overflow-hidden hover:border-white/20 transition-colors">
                {/* Risk Header */}
                <div className="p-4 bg-white/[0.02] border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h4 className="font-semibold text-white text-sm tracking-wide">{risk.clause}</h4>
                  <span className={clsx(
                    "text-xs font-bold px-2 py-1 rounded-lg border self-start sm:self-auto",
                    risk.severity === "High" ? "bg-red-500/10 border-red-500/20 text-red-400" :
                      risk.severity === "Medium" ? "bg-yellow-500/10 border-yellow-500/20 text-yellow-400" :
                        "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                  )}>
                    {risk.severity} Risk
                  </span>
                </div>

                {/* Risk Details */}
                <div className="p-6 space-y-6">
                  <div>
                    <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Potential Risk</p>
                    <p className="text-sm text-zinc-300 leading-relaxed">{risk.risk}</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-blue-500/5 p-4 rounded-xl border border-blue-500/10">
                      <p className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2">Suggestion</p>
                      <p className="text-sm text-zinc-300">{risk.suggestion}</p>
                    </div>
                    <div className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/10">
                      <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">Safer Alternative</p>
                      <p className="text-sm text-zinc-300 italic">"{risk.safer_alternative}"</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-12 flex justify-end border-t border-white/5 pt-8">
          <button
            onClick={onReset}
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-white/10 hover:border-white/20"
          >
            Analyze Another Contract
          </button>
        </div>
      </div>
    </div>
  );
}
