"use client";

import { DiagramCanvas } from "@nodora/diagram-kit";
import { useDiagramStore } from "../hooks/useDiagramStore";
import { EditorSidebar } from "../components/EditorSidebar";
import { TopBar } from "../components/TopBar";

export default function EditorPage() {
    const { diagram, setDiagram } = useDiagramStore();

    return (
        <main className="flex flex-col h-screen">
            <TopBar />
            <div className="flex flex-1 overflow-hidden">
                <EditorSidebar />
                <div className="flex-1 relative bg-slate-50">
                    <DiagramCanvas
                        diagram={diagram}
                        onDiagramChange={setDiagram}
                    />
                </div>
            </div>
        </main>
    );
}
