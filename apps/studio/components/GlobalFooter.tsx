"use client";

import React from "react";
import Link from "next/link";
import { Box, Mail, Twitter, Github } from "lucide-react";

export const GlobalFooter = () => {
    return (
        <footer className="bg-slate-50 border-t py-12 px-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center gap-3 mb-4">
                        <Box className="text-indigo-600" size={24} />
                        <span className="text-xl font-bold">Nodora</span>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed">
                        Enterprise architecture as code. Powered by AI and designed for high-velocity engineering teams.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wider">Product</h4>
                    <ul className="space-y-2 text-sm text-slate-600">
                        <li><Link href="/" className="hover:text-indigo-600 transition-colors">Editor Studio</Link></li>
                        <li><Link href="/documentation" className="hover:text-indigo-600 transition-colors">Documentation</Link></li>
                        <li><a href="#" className="hover:text-indigo-600 transition-colors">CLI Tool</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wider">Resources</h4>
                    <ul className="space-y-2 text-sm text-slate-600">
                        <li><a href="#" className="hover:text-indigo-600 transition-colors">DSL Syntax</a></li>
                        <li><a href="#" className="hover:text-indigo-600 transition-colors">API Reference</a></li>
                        <li><a href="#" className="hover:text-indigo-600 transition-colors">Theme Registry</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wider">Connect</h4>
                    <div className="flex gap-4">
                        <a href="#" className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-indigo-600 shadow-sm transition-all"><Twitter size={18} /></a>
                        <a href="#" className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-indigo-600 shadow-sm transition-all"><Github size={18} /></a>
                        <a href="#" className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-indigo-600 shadow-sm transition-all"><Mail size={18} /></a>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t flex flex-col md:row justify-between items-center bg-slate-50">
                <p className="text-slate-400 text-xs">© 2026 Nodora Engine. Released under Apache 2.0.</p>
                <div className="flex gap-6 mt-4 md:mt-0">
                    <a href="#" className="text-slate-400 text-xs hover:text-slate-600 transition-colors">Privacy Policy</a>
                    <a href="#" className="text-slate-400 text-xs hover:text-slate-600 transition-colors">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};
