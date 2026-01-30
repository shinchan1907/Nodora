"use client";

import React, { useState } from "react";
import { GlobalHeader } from "../../components/GlobalHeader";
import { GlobalFooter } from "../../components/GlobalFooter";
import {
    Book,
    Code,
    Settings,
    Layers,
    Package,
    Terminal,
    Zap,
    Shield,
    CheckCircle2,
    ChevronRight,
    Search
} from "lucide-react";

interface DocSection {
    id: string;
    title: string;
    icon: React.ReactNode;
    content: React.ReactNode;
}

const CodeBlock = ({ children, lang }: { children: any, lang?: string }) => {
    const codeString = Array.isArray(children)
        ? children.join('')
        : typeof children === 'string'
            ? children
            : '';

    return (
        <div className="my-6 rounded-xl overflow-hidden bg-slate-900 shadow-2xl border border-slate-800">
            {lang && (
                <div className="px-4 py-2 bg-slate-800/50 border-b border-slate-700/50 flex justify-between items-center">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{lang}</span>
                    <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/40" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/20 border border-amber-500/40" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/40" />
                    </div>
                </div>
            )}
            <pre className="p-5 overflow-x-auto text-sm leading-relaxed text-indigo-100 font-mono">
                <code>{codeString.trim()}</code>
            </pre>
        </div>
    );
};

const DOCS_SECTIONS: DocSection[] = [
    {
        id: "intro",
        title: "Introduction",
        icon: <Book size={18} />,
        content: (
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    👋 Welcome to Nodora!
                </h2>
                <p className="text-slate-600 leading-relaxed text-lg">
                    Nodora is a special tool that lets you draw pictures of how computers talk to each other, just by typing simple words!
                </p>
                <div className="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-2xl my-8">
                    <p className="text-indigo-900 font-medium">
                        Imagine you are building a LEGO castle. Instead of picking up blocks with your hands, you just tell a magic robot: "Put a blue block here, and a red block there." That's exactly how Nodora works for computer "architectures"!
                    </p>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mt-12">🌟 Why Use Nodora?</h3>
                <ul className="space-y-4">
                    <li className="flex gap-3">
                        <CheckCircle2 size={20} className="text-green-500 shrink-0 mt-1" />
                        <div>
                            <strong className="text-slate-900">Typing is Fast:</strong> You don't have to spend hours dragging boxes around. Just type and it's done!
                        </div>
                    </li>
                    <li className="flex gap-3">
                        <CheckCircle2 size={20} className="text-green-500 shrink-0 mt-1" />
                        <div>
                            <strong className="text-slate-900">AI is Your Friend:</strong> You can ask our AI to help you build the first part of your drawing.
                        </div>
                    </li>
                    <li className="flex gap-3">
                        <CheckCircle2 size={20} className="text-green-500 shrink-0 mt-1" />
                        <div>
                            <strong className="text-slate-900">Always Neat:</strong> Nodora automatically tidies up your drawing so it looks like a professional made it.
                        </div>
                    </li>
                </ul>
            </div>
        )
    },
    {
        id: "setup",
        title: "Setup & Installation",
        icon: <Settings size={18} />,
        content: (
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900">🚀 How to Get Started</h2>
                <p className="text-slate-600">Setting up Nodora is as easy as 1-2-3!</p>

                <h3 className="text-xl font-bold text-slate-900 pt-6">💻 Run it on Your Computer</h3>
                <ol className="list-decimal list-inside space-y-6 text-slate-600 font-medium">
                    <li>
                        Download the code:
                        <CodeBlock lang="bash">git clone https://github.com/nodora/nodora.git</CodeBlock>
                    </li>
                    <li>
                        Install the tools:
                        <CodeBlock lang="bash">cd nodora{"\n"}npm install</CodeBlock>
                    </li>
                    <li>
                        Start the engine:
                        <CodeBlock lang="bash">npm run dev</CodeBlock>
                    </li>
                </ol>
                <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl text-amber-800 text-sm">
                    <strong>Note:</strong> Open your browser to <code>http://localhost:3000</code> after starting.
                </div>
            </div>
        )
    },
    {
        id: "dsl",
        title: "DSL Syntax",
        icon: <Code size={18} />,
        content: (
            <div className="space-y-12">
                <section>
                    <h2 className="text-2xl font-bold text-slate-900">📜 Talking to the Nodora Engine</h2>
                    <p className="text-slate-600 mt-2 text-lg">
                        The Nodora DSL is like a secret recipe book. You tell the engine exactly what to cook, and it handles the presentation!
                    </p>
                </section>

                <section className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                    <h3 className="text-xl font-bold text-slate-900 mb-4">🏠 Global Settings</h3>
                    <p className="text-sm text-slate-500 mb-6 italic">These should usually go at the very top of your file.</p>

                    <div className="space-y-6">
                        <div>
                            <span className="text-indigo-600 font-bold uppercase text-xs tracking-widest">1. The Flow (Direction)</span>
                            <p className="text-slate-600 text-sm mt-1 mb-3">Which way should your story go?</p>
                            <CodeBlock lang="dsl">direction LR  # Left to Right (Standard){"\n"}direction TB  # Top to Bottom (Steps){"\n"}direction RL  # Right to Left{"\n"}direction BT  # Bottom to Top (Roots up!)</CodeBlock>
                        </div>

                        <div>
                            <span className="text-indigo-600 font-bold uppercase text-xs tracking-widest">2. The Vibe (Themes)</span>
                            <p className="text-slate-600 text-sm mt-1 mb-3">How should the drawing feel?</p>
                            <CodeBlock lang="dsl">theme modern    # Blue and Bright{"\n"}theme midnight  # Techy Dark Mode{"\n"}theme paper     # Black and White Pencil style{"\n"}theme neon      # Glowing Colors{"\n"}theme forest    # Natural Greens{"\n"}theme slate     # Professional Grey</CodeBlock>
                        </div>
                    </div>
                </section>

                <section>
                    <h3 className="text-xl font-bold text-slate-900 mb-6">📦 Boxes (Nodes) Reference</h3>
                    <p className="text-slate-600 mb-4">Every box is created using the <code>node</code> word.</p>

                    <div className="space-y-4">
                        <div className="p-4 border border-slate-100 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow">
                            <h4 className="font-bold text-slate-900">Available Shapes (The <code>type</code> param)</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                                <div className="space-y-2">
                                    <div className="text-xs font-bold text-indigo-500 flex items-center gap-2 italic"><div className="w-4 h-4 rounded-full border border-indigo-500" /> start / end</div>
                                    <p className="text-[11px] text-slate-500">Perfect for the very first step or the final "Hooray!" step. Soft and rounded.</p>
                                </div>
                                <div className="space-y-2">
                                    <div className="text-xs font-bold text-indigo-500 flex items-center gap-2 italic"><div className="w-4 h-4 rotate-45 border border-indigo-500" /> decision</div>
                                    <p className="text-[11px] text-slate-500">The <b>Diamond Shape</b>. Use this whenever you ask a "Yes or No" question.</p>
                                </div>
                                <div className="space-y-2">
                                    <div className="text-xs font-bold text-indigo-500 flex items-center gap-2 italic"><div className="w-4 h-4 border-2 border-indigo-500" /> database</div>
                                    <p className="text-[11px] text-slate-500">Looks like a metal cylinder. This is where you save your data forever!</p>
                                </div>
                                <div className="space-y-2">
                                    <div className="text-xs font-bold text-indigo-500 flex items-center gap-2 italic"><div className="w-4 h-4 border border-indigo-500" /> process</div>
                                    <p className="text-[11px] text-slate-500">The standard rectangle. It does the hard work!</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 border border-indigo-100 rounded-3xl bg-indigo-50/30">
                            <h4 className="font-bold text-slate-900 mb-4">Full Node Parameter List</h4>
                            <CodeBlock lang="dsl">node ID "Label Name" type=X bg=#HEX color=#HEX</CodeBlock>
                            <ul className="mt-4 space-y-3">
                                <li className="text-sm text-slate-700"><b>ID</b>: The secret name of the node. No spaces! (Example: <code>api_server</code>)</li>
                                <li className="text-sm text-slate-700"><b>"Label"</b>: What users see. MUST be in quotes! (Example: <code>"Login API"</code>)</li>
                                <li className="text-sm text-slate-700"><b>bg</b>: The color of the box. Use Hex codes! (Example: <code>bg=#22c55e</code>)</li>
                                <li className="text-sm text-slate-700"><b>color</b>: The color of the text inside the box.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section>
                    <h3 className="text-xl font-bold text-slate-900 mb-6">🔗 Wires (Edges) Reference</h3>
                    <p className="text-slate-600 mb-4">Wires connect boxes. You make them using <code>-{">"}</code>.</p>

                    <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-2xl">
                        <h4 className="text-indigo-400 font-bold uppercase text-[10px] tracking-[0.2em] mb-4">Style Everything!</h4>
                        <CodeBlock lang="dsl">
                            A -{">"} B label="Nice Wire"{"\n"}
                            A -{">"} C style=dashed bg=#ef4444{"\n"}
                            C -{">"} D label="Fast path" curve=linear
                        </CodeBlock>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6 border-t border-slate-800 pt-6">
                            <div>
                                <strong className="text-xs">Line Styles:</strong>
                                <ul className="text-[11px] text-slate-400 mt-2 space-y-1">
                                    <li>• <code>solid</code>: The default strong line.</li>
                                    <li>• <code>dashed</code>: Broken line for "sometimes" paths.</li>
                                </ul>
                            </div>
                            <div>
                                <strong className="text-xs">Curve Types:</strong>
                                <ul className="text-[11px] text-slate-400 mt-2 space-y-1">
                                    <li>• <code>smoothstep</code>: Rounded corners (Default, Looks best!).</li>
                                    <li>• <code>step</code>: Sharp 90-degree corners.</li>
                                    <li>• <code>linear</code>: Straight lines (shortest path).</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="border-2 border-dashed border-slate-200 p-8 rounded-[40px]">
                    <h3 className="text-xl font-bold text-slate-900 mb-4">📂 Groups (The Room Pattern)</h3>
                    <p className="text-slate-600 mb-6 text-sm">Think of a group like a playroom. You open the door with <code>{"{"}</code> and close it with <code>{"}"}</code>. Everything inside stays together!</p>
                    <CodeBlock lang="dsl">
                        group my_room "The Server Room" {"{"}{"\n"}
                        {"  "}node inside1 "Server 1"{"\n"}
                        {"  "}node inside2 "Server 2"{"\n"}
                        {"}"}
                    </CodeBlock>
                    <p className="text-xs text-indigo-500 font-bold mt-4 italic">💡 Pro-tip: You can move the entire room just by dragging the big box!</p>
                </section>

                <div className="bg-indigo-600 text-white p-8 rounded-[50px] shadow-2xl shadow-indigo-200">
                    <h3 className="text-2xl font-black mb-4 italic">🎉 The Ultimate "Toddler-Pro" Test!</h3>
                    <p className="mb-6 opacity-90">Can you build this? Copy it into your studio and watch the magic happen!</p>
                    <CodeBlock lang="dsl">
                        direction LR{"\n"}
                        theme neon{"\n\n"}

                        node q "Are you happy?" type=decision bg=#fefce8{"\n"}
                        node yes "Eat Candy!" type=end bg=#22c55e{"\n"}
                        node no "Eat Pizza!" type=end bg=#ef4444{"\n\n"}

                        q -{">"} yes label="I AM HAPPY!"{"\n"}
                        q -{">"} no label="NOT YET" style=dashed
                    </CodeBlock>
                </div>
            </div>
        )
    },
    {
        id: "npm",
        title: "NPM Package",
        icon: <Package size={18} />,
        content: (
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900">🛠️ Build Your Own with @nodora/diagram-kit</h2>
                <p className="text-slate-600">Are you a pro builder? Put Nodora inside your own website!</p>
                <CodeBlock lang="bash">npm install @nodora/diagram-kit</CodeBlock>
                <h3 className="text-xl font-bold text-slate-900 pt-4">Usage Instance</h3>
                <CodeBlock lang="tsx">
                    {`import { DiagramCanvas } from "@nodora/diagram-kit";

// Use it in your React component
<DiagramCanvas diagram={myDiagramData} />`}
                </CodeBlock>
            </div>
        )
    },
    {
        id: "customization",
        title: "Customization",
        icon: <Layers size={18} />,
        content: (
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900">🎨 Make it Your Own!</h2>
                <p className="text-slate-600">Nodora is like a coloring book. You decide the colors!</p>
                <h3 className="text-xl font-bold text-slate-900 pt-4">🌈 Change the Theme</h3>
                <p className="text-slate-600">You can create custom JSON objects to override any color on the canvas.</p>
                <CodeBlock lang="json">{`{
  "canvas": { "background": "#000", "dots": "#111" },
  "node": { "bg": "#222", "border": "#333" }
}`}</CodeBlock>
            </div>
        )
    }
];

export default function DocumentationPage() {
    const [activeSection, setActiveSection] = useState(DOCS_SECTIONS[0]);

    return (
        <div className="min-h-screen flex flex-col bg-white">
            <GlobalHeader />

            <div className="flex-1 flex max-w-7xl mx-auto w-full">
                {/* Sidebar */}
                <aside className="w-80 border-r py-12 px-8 flex flex-col gap-8 sticky top-16 h-[calc(100vh-64px)] overflow-y-auto">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search docs..."
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 ring-indigo-500/20 outline-none transition-all"
                        />
                    </div>

                    <nav className="flex flex-col gap-1">
                        {DOCS_SECTIONS.map((section) => (
                            <button
                                key={section.id}
                                onClick={() => setActiveSection(section)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${activeSection.id === section.id
                                    ? "bg-indigo-50 text-indigo-600 shadow-sm"
                                    : "text-slate-600 hover:bg-slate-50"
                                    }`}
                            >
                                {section.icon}
                                {section.title}
                                {activeSection.id === section.id && <ChevronRight size={14} className="ml-auto" />}
                            </button>
                        ))}
                    </nav>

                    <div className="mt-auto p-4 bg-slate-900 rounded-2xl text-white shadow-xl">
                        <Shield className="text-indigo-400 mb-2" size={24} />
                        <h5 className="text-xs font-bold uppercase tracking-widest text-indigo-300">Enterprise</h5>
                        <p className="text-[11px] text-slate-400 mt-1 leading-relaxed italic">
                            Want private self-hosting?
                        </p>
                        <button className="text-[11px] font-bold text-white underline mt-2 block">Contact Sales</button>
                    </div>
                </aside>

                {/* Content */}
                <main className="flex-1 py-12 px-16 overflow-y-auto h-[calc(100vh-64px)] scroll-smooth">
                    <div className="max-w-4xl">
                        <div className="flex items-center gap-2 text-indigo-600 text-[10px] font-black uppercase tracking-widest mb-4">
                            <CheckCircle2 size={12} />
                            Verified Documentation
                        </div>
                        <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-12">
                            {activeSection.title}
                        </h1>

                        <div className="prose-container">
                            {activeSection.content}
                        </div>

                        <div className="mt-16 pt-8 border-t flex justify-between items-center text-sm text-slate-400">
                            <span>Last updated: January 2026</span>
                            <button className="flex items-center gap-2 hover:text-indigo-600 transition-colors">
                                Edit this page on GitHub
                            </button>
                        </div>
                    </div>
                </main>
            </div>

            <GlobalFooter />
        </div>
    );
}
