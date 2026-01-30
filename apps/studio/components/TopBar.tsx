"use client";

import React from "react";
import { useDiagramStore } from "../hooks/useDiagramStore";
import { ExportActions } from "./ExportActions";
import { Share2, Box } from "lucide-react";

export const TopBar = () => {
    const { diagram, setDiagram } = useDiagramStore();

    return (
        <div className="h-16 glass flex items-center justify-between px-6 z-50">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                    <Box className="text-white" size={20} />
                </div>
                <h1 className="text-xl font-bold tracking-tight">Nodora Studio</h1>
                <div className="h-6 w-px bg-slate-200 mx-2" />
                <a href="/documentation" className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors">Docs</a>
            </div>

            <div className="flex items-center gap-4">
                <select
                    className="bg-slate-50 border border-slate-200 text-sm rounded-md px-3 py-1.5 outline-none focus:ring-2 ring-blue-500/20"
                    value={diagram.theme}
                    onChange={(e) => setDiagram({ ...diagram, theme: e.target.value })}
                >
                    <option value="modern">Modern Theme</option>
                    <option value="midnight">Midnight Theme</option>
                    <option value="paper">Paper Theme</option>
                    <option value="neon">Neon Night</option>
                    <option value="forest">Forest Green</option>
                    <option value="slate">Classic Slate</option>
                </select>

                <select
                    className="bg-slate-50 border border-slate-200 text-sm rounded-md px-3 py-1.5 outline-none focus:ring-2 ring-blue-500/20"
                    value={diagram.direction}
                    onChange={(e) => setDiagram({ ...diagram, direction: e.target.value as any })}
                >
                    <option value="LR">Left to Right</option>
                    <option value="RL">Right to Left</option>
                    <option value="TB">Top to Bottom</option>
                    <option value="BT">Bottom to Top</option>
                </select>

                <ExportActions />

                <button className="flex items-center gap-2 px-4 py-2 bg-black text-white hover:bg-slate-800 rounded-lg text-sm font-semibold transition-all shadow-sm">
                    <Share2 size={16} />
                    Share
                </button>
            </div>
        </div>
    );
};
