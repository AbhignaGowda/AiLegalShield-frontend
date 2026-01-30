"use client";
import AnalysisResult from "@/components/AnalysisResult";

import { useState } from "react";
import { apiRequest } from "@/lib/api";
import ContractChat from "@/components/ContractChat";
import { UploadCloud, FileText, AlertTriangle, CheckCircle, XCircle, Loader2 } from "lucide-react";
import clsx from "clsx";

export default function UploadPage() {
    const [file, setFile] = useState<File | null>(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState<any | null>(null);
    const [error, setError] = useState("");

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setError("");
            setResult(null);
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setAnalyzing(true);
        setError("");

        try {
            const formData = new FormData();
            formData.append("file", file);

            // The backend upload endpoint is /upload/
            // It returns { message, filename, analysis, total_chunks }
            const data = await apiRequest("/upload/", {
                method: "POST",
                body: formData,
            });

            setResult(data);
        } catch (err: any) {
            console.error(err);
            setError(err.message || "Failed to analyze contract. Please try again.");
        } finally {
            setAnalyzing(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
            <div>
                <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Analyze Contract</h1>
                <p className="text-zinc-400">Upload your PDF contract to identify risks and liabilities.</p>
            </div>

            <div className="bg-[#13131f]/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                <label
                    className={clsx(
                        "group relative border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center text-center transition-all cursor-pointer",
                        file ? "border-primary bg-primary/5" : "border-white/10 hover:border-primary/50 hover:bg-white/5"
                    )}
                >
                    <input
                        id="file-upload"
                        type="file"
                        accept=".pdf"
                        className="hidden"
                        onChange={handleFileChange}
                        disabled={analyzing}
                    />

                    {file ? (
                        <div className="relative z-10 animate-in fade-in zoom-in duration-300">
                            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 text-primary">
                                <FileText className="w-8 h-8" />
                            </div>
                            <p className="text-lg font-medium text-white">{file.name}</p>
                            <p className="text-sm text-zinc-500 mt-1">{(file.size / 1024).toFixed(2)} KB</p>
                            {!analyzing && (
                                <button
                                    className="mt-4 px-4 py-2 rounded-lg bg-red-500/10 text-red-400 text-sm font-medium hover:bg-red-500/20 transition-colors"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setFile(null);
                                        setResult(null);
                                    }}
                                >
                                    Remove
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="relative z-10">
                            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4 text-zinc-400 group-hover:text-primary group-hover:scale-110 transition-all">
                                <UploadCloud className="w-8 h-8" />
                            </div>
                            <p className="text-lg font-medium text-white group-hover:text-primary transition-colors">
                                Click to upload or drag and drop
                            </p>
                            <p className="text-sm text-zinc-500 mt-2">PDF files only (max 10MB)</p>
                        </div>
                    )}
                </label>

                {file && !result && !analyzing && (
                    <div className="mt-8 flex justify-end">
                        <button
                            onClick={handleUpload}
                            className="inline-flex items-center justify-center rounded-xl bg-primary px-8 py-3 text-base font-medium text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-hover hover:scale-105 active:scale-95"
                        >
                            Start Analysis
                        </button>
                    </div>
                )}

                {analyzing && (
                    <div className="mt-8 text-center space-y-4">
                        <div className="flex items-center justify-center">
                            <Loader2 className="w-10 h-10 animate-spin text-primary" />
                        </div>
                        <p className="text-zinc-300 font-medium">Processing document...</p>
                        <p className="text-sm text-zinc-500">Detecting clauses, risks, and analyzing legal terms.</p>
                    </div>
                )}

                {error && (
                    <div className="mt-6 bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-start gap-3">
                        <XCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                        <p className="text-sm">{error}</p>
                    </div>
                )}
            </div>

            {result && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <AnalysisResult
                        analysis={result.analysis}
                        filename={result.filename}
                        onReset={() => {
                            setFile(null);
                            setResult(null);
                        }}
                    />

                    <ContractChat className="border border-white/10 rounded-2xl overflow-hidden bg-[#13131f]/50 backdrop-blur-xl" />
                </div>
            )}
        </div>
    );
}
