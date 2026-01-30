"use client";

import React from "react";
import { useDiagramStore } from "../hooks/useDiagramStore";
import { Download, FileJson, Layers, Monitor, FileText } from "lucide-react";
import { toPng, toJpeg } from "html-to-image";
import { jsPDF } from "jspdf";

export const ExportActions = () => {
    const { diagram, setDiagram } = useDiagramStore();

    const prepareExport = () => {
        window.dispatchEvent(new CustomEvent("nodora-export-start"));
    };

    const cleanupExport = () => {
        // Use a small timeout to let the browser catch up
        setTimeout(() => {
            window.dispatchEvent(new CustomEvent("nodora-export-end"));
        }, 500);
    };

    const exportImage = async (format: "png" | "jpeg") => {
        const el = document.querySelector(".react-flow") as HTMLElement;
        if (!el) return;

        prepareExport();

        // Small wait for UI elements to hide
        await new Promise(r => setTimeout(r, 100));

        const options = {
            backgroundColor: null as any, // Transparency or CSS bg
            pixelRatio: 3,
            quality: 1,
            filter: (node: any) => {
                // Filter out problematic elements manually if needed
                const exclusionClasses = ['react-flow__controls', 'react-flow__panel', 'react-flow__attribution', 'react-flow__background'];
                return !exclusionClasses.some(cls => node.classList?.contains(cls));
            }
        };

        try {
            const dataUrl = format === "png"
                ? await toPng(el, options)
                : await toJpeg(el, options);

            const link = document.createElement("a");
            link.download = `nodora-${diagram.title || "diagram"}.${format}`;
            link.href = dataUrl;
            link.click();
        } catch (e) {
            console.error("Export failed", e);
        } finally {
            cleanupExport();
        }
    };

    const exportPdf = async () => {
        const el = document.querySelector(".react-flow") as HTMLElement;
        if (!el) return;

        prepareExport();
        await new Promise(r => setTimeout(r, 100));

        try {
            const dataUrl = await toPng(el, { pixelRatio: 2 });
            const pdf = new jsPDF({
                orientation: "landscape",
                unit: "px",
                format: [el.offsetWidth * 2, el.offsetHeight * 2],
            });

            pdf.addImage(dataUrl, "PNG", 0, 0, el.offsetWidth * 2, el.offsetHeight * 2);
            pdf.save(`nodora-${diagram.title || "diagram"}.pdf`);
        } catch (e) {
            console.error("PDF export failed", e);
        } finally {
            cleanupExport();
        }
    };

    const saveJson = () => {
        const data = JSON.stringify(diagram, null, 2);
        const blob = new Blob([data], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = `nodora-diagram.json`;
        link.href = url;
        link.click();
    };

    const loadJson = () => {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = ".json";
        input.onchange = (e: any) => {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (re: any) => {
                const diagram = JSON.parse(re.target.result);
                setDiagram(diagram);
            };
            reader.readAsText(file);
        };
        input.click();
    };

    return (
        <div className="flex items-center gap-2 px-4">
            <button
                onClick={saveJson}
                className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-md text-sm font-medium transition-colors"
            >
                <FileJson size={16} />
                JSON
            </button>
            <button
                onClick={loadJson}
                className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-md text-sm font-medium transition-colors"
            >
                <Layers size={16} />
                Open
            </button>
            <div className="w-px h-6 bg-slate-200 mx-2" />
            <button
                onClick={() => exportImage("png")}
                className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white hover:bg-blue-700 rounded-md text-sm font-medium transition-colors"
            >
                <Download size={16} />
                PNG
            </button>
            <button
                onClick={() => exportImage("jpeg")}
                className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white hover:bg-blue-700 rounded-md text-sm font-medium transition-colors"
            >
                <Monitor size={16} />
                JPG
            </button>
            <button
                onClick={exportPdf}
                className="flex items-center gap-2 px-3 py-1.5 bg-red-600 text-white hover:bg-red-700 rounded-md text-sm font-medium transition-colors"
            >
                <FileText size={16} />
                PDF
            </button>
        </div>
    );
};
