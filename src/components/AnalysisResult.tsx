import { AlertTriangle, CheckCircle, AlertCircle, Shield } from "lucide-react";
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
      <div className="glass-panel p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 border-b border-card-border pb-6">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-primary" />
            <div>
              <h2 className="text-xl font-bold">Contract Analysis</h2>
              <p className="text-sm text-gray-400">{filename}</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
             <span className="text-sm text-gray-400 mb-1">Safety Score</span>
             <div className={clsx(
                "text-2xl font-bold px-4 py-1 rounded-lg border",
                analysis.overall_score > 70 ? "bg-red-500/10 border-red-500/20 text-red-400" : 
                analysis.overall_score > 40 ? "bg-yellow-500/10 border-yellow-500/20 text-yellow-400" : 
                "bg-green-500/10 border-green-500/20 text-green-400"
             )}>
                {analysis.overall_score}/10
             </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mb-10">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                Executive Summary
            </h3>
            <div className="bg-white/5 p-6 rounded-xl border border-white/10 text-gray-300 leading-relaxed">
                {analysis.summary}
            </div>
        </div>

        {/* Risks */}
        <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-500" />
                Identified Risks & Recommendations
            </h3>
            <div className="space-y-6">
                {analysis.risks.map((risk, idx) => (
                    <div key={idx} className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
                        {/* Risk Header */}
                        <div className="p-4 bg-white/5 border-b border-white/10 flex justify-between items-start gap-4">
                            <h4 className="font-semibold text-gray-200 text-sm">{risk.clause}</h4>
                            <span className={clsx(
                                "text-xs font-medium px-2 py-1 rounded border whitespace-nowrap",
                                risk.severity === "High" ? "bg-red-500/10 border-red-500/20 text-red-400" :
                                risk.severity === "Medium" ? "bg-yellow-500/10 border-yellow-500/20 text-yellow-400" :
                                "bg-green-500/10 border-green-500/20 text-green-400"
                            )}>
                                {risk.severity} Risk
                            </span>
                        </div>
                        
                        {/* Risk Details */}
                        <div className="p-5 space-y-4">
                            <div>
                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Potential Risk</p>
                                <p className="text-sm text-gray-300">{risk.risk}</p>
                            </div>
                            
                            <div className="grid md:grid-cols-2 gap-4 pt-2">
                                <div className="bg-blue-500/10 p-4 rounded-lg border border-blue-500/20">
                                    <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-1">Suggestion</p>
                                    <p className="text-sm text-gray-300">{risk.suggestion}</p>
                                </div>
                                <div className="bg-green-500/10 p-4 rounded-lg border border-green-500/20">
                                    <p className="text-xs font-semibold text-green-400 uppercase tracking-wider mb-1">Safer Alternative</p>
                                    <p className="text-sm text-gray-300 italic">"{risk.safer_alternative}"</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-10 flex justify-end border-t border-card-border pt-6">
            <button 
                onClick={onReset}
                className="btn btn-secondary"
            >
                Analyze Another Contract
            </button>
        </div>
      </div>
    </div>
  );
}
