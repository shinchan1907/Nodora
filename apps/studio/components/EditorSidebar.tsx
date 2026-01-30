"use client";

import React, { useState } from "react";
import { useDiagramStore } from "../hooks/useDiagramStore";
import { Sparkles, Code2, Play, Info } from "lucide-react";

export const EditorSidebar = () => {
    const { dsl, setDsl, syncFromDsl, setDiagram, diagram } = useDiagramStore();
    const [prompt, setPrompt] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerate = async () => {
        if (!prompt) return;
        setIsGenerating(true);
        try {
            const res = await fetch("/api/diagram/generate", {
                method: "POST",
                body: JSON.stringify({
                    prompt,
                    direction: diagram.direction,
                    theme: diagram.theme
                }),
            });
            const data = await res.json();
            if (data.diagram) {
                setDiagram(data.diagram);
                // Bonus: could sync back to DSL here if serializeDsl is ready
            }
        } catch (e) {
            console.error(e);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="w-[380px] border-r bg-slate-50 flex flex-col h-full shadow-inner">
            <div className="p-4 border-b bg-white flex items-center justify-between font-bold text-slate-700">
                <div className="flex items-center gap-2">
                    <Code2 size={18} className="text-blue-600" />
                    NODORA BUILDER
                </div>
                <button
                    onClick={syncFromDsl}
                    className="bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 flex items-center gap-2 text-xs font-semibold shadow-sm transition-all active:scale-95"
                >
                    <Play size={12} fill="white" />
                    RENDER DSL
                </button>
            </div>

            <div className="flex-1 p-0 relative group">
                <textarea
                    className="w-full h-full p-6 font-mono text-[13px] bg-white border-0 outline-none resize-none leading-relaxed text-slate-800 placeholder:text-slate-300"
                    value={dsl}
                    onChange={(e) => setDsl(e.target.value)}
                    placeholder={`node A "Input"\nnode B "Process"\nA -> B`}
                />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-[10px] font-bold border border-blue-100">
                        DSL MODE
                    </div>
                </div>
            </div>

            <div className="p-6 border-t bg-slate-50 relative overflow-hidden">
                <div className="flex items-center gap-2 mb-3 font-bold text-xs uppercase tracking-widest text-slate-500">
                    <Sparkles size={14} className="text-purple-600" />
                    Nodora Magic AI
                </div>

                <div className="relative mb-3">
                    <textarea
                        className="w-full p-4 border border-slate-200 rounded-xl text-sm shadow-sm outline-none focus:ring-2 ring-purple-500/20 min-h-[120px] bg-white text-slate-700 leading-normal"
                        placeholder="e.g. Draw a microservices flow for an e-commerce platform..."
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                    />
                </div>

                <button
                    disabled={isGenerating}
                    onClick={handleGenerate}
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-3 rounded-xl hover:from-purple-700 hover:to-indigo-700 flex items-center justify-center gap-3 text-sm font-bold shadow-md transition-all active:scale-[0.98] disabled:opacity-50"
                >
                    {isGenerating ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white" />
                    ) : (
                        <Sparkles size={16} fill="white" />
                    )}
                    {isGenerating ? "GENERATING..." : "GENERATE DIAGRAM"}
                </button>

                <div className="mt-3 flex items-start gap-2 text-[10px] text-slate-400 font-medium">
                    <Info size={12} className="mt-0.5 shrink-0" />
                    Describe your idea in natural language and let Nodora architect it for you.
                </div>

                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/5 blur-3xl pointer-events-none rounded-full" />
            </div>
        </div>
    );
};
