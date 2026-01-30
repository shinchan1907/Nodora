"use client";

import React from "react";
import Link from "next/link";
import { Box, Book, Github, ExternalLink } from "lucide-react";

export const GlobalHeader = () => {
    return (
        <header className="h-16 border-b bg-white flex items-center justify-between px-8 sticky top-0 z-[100]">
            <div className="flex items-center gap-8">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform duration-200">
                        <Box className="text-white" size={20} />
                    </div>
                    <div>
                        <span className="text-xl font-extrabold tracking-tight text-slate-900 leading-none block">Nodora</span>
                        <span className="text-[10px] font-bold text-indigo-500 tracking-widest uppercase">Enterprise</span>
                    </div>
                </Link>

                <nav className="hidden md:flex items-center gap-6">
                    <Link href="/documentation" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors flex items-center gap-2">
                        <Book size={16} />
                        Documentation
                    </Link>
                </nav>
            </div>

            <div className="flex items-center gap-4">
                <a href="https://github.com/nodora" target="_blank" className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
                    <Github size={20} />
                </a>
                <Link href="/" className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all flex items-center gap-2">
                    Open Studio
                    <ExternalLink size={14} />
                </Link>
            </div>
        </header>
    );
};
