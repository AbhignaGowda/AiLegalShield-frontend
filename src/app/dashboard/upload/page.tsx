"use client";
import AnalysisResult from "@/components/AnalysisResult";

import { useState } from "react";
import { apiRequest } from "@/lib/api";
import ContractChat from "@/components/ContractChat";
import { UploadCloud, FileText, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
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
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
         <h1 className="text-3xl font-bold mb-2">Analyze Contract</h1>
         <p className="text-gray-400">Upload your PDF contract to identify risks and liabilities.</p>
      </div>

      <div className="glass-panel p-8">
        <div 
            className={clsx(
                "border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center text-center transition-colors cursor-pointer",
                file ? "border-primary bg-primary/5" : "border-gray-700 hover:border-gray-500 hover:bg-white/5"
            )}
            onClick={() => document.getElementById('file-upload')?.click()}
            >
            <input 
                id="file-upload" 
                type="file" 
                accept=".pdf"
                className="hidden"
                onChange={handleFileChange}
                />
            
            {file ? (
                <>
                    <FileText className="w-12 h-12 text-primary mb-4" />
                    <p className="text-lg font-medium">{file.name}</p>
                    <p className="text-sm text-gray-500 mt-1">{(file.size / 1024).toFixed(2)} KB</p>
                    <button 
                        className="mt-4 text-sm text-red-400 hover:text-red-300 z-10"
                        onClick={(e) => {
                            e.stopPropagation();
                            setFile(null);
                            setResult(null);
                        }}
                        >
                        Remove
                    </button>
                </>
            ) : (
                <>
                    <UploadCloud className="w-12 h-12 text-gray-400 mb-4" />
                    <p className="text-lg font-medium">Click to upload or drag and drop</p>
                    <p className="text-sm text-gray-500 mt-1">PDF files only (max 10MB)</p>
                </>
            )}
        </div>

        {file && !result && (
            <div className="mt-6 flex justify-end">
                <button 
                    onClick={handleUpload}
                    disabled={analyzing}
                    className="btn btn-primary min-w-[150px]"
                    >
                    {analyzing ? "Analyzing..." : "Start Analysis"}
                </button>
            </div>
        )}

        {analyzing && (
            <div className="mt-8 text-center space-y-4">
                <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-gray-300">Processing document content and detecting risks...</p>
            </div>
        )}

        {error && (
            <div className="mt-6 bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-lg flex items-center gap-3">
                <XCircle className="w-5 h-5" />
                {error}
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
            
            <ContractChat />
        </div>
      )}
    </div>
  );
}
