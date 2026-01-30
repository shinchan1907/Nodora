"use client";

import React, { useMemo, useEffect, useState, useCallback, useRef } from "react";
import {
    ReactFlow,
    Background,
    Controls,
    useNodesState,
    useEdgesState,
    MarkerType,
    ConnectionMode,
    Panel,
    Handle,
    Position,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import "./styles.css";
import { Diagram } from "../types";
import { themes } from "@nodora/theme";
import * as dagre from "dagre";

const getContrastColor = (hexcolor: string) => {
    if (!hexcolor || !hexcolor.startsWith('#')) return '#1e293b';
    const hex = hexcolor.replace("#", "");
    const r = parseInt(hex.length === 3 ? hex[0] + hex[0] : hex.substring(0, 2), 16);
    const g = parseInt(hex.length === 3 ? hex[1] + hex[1] : hex.substring(2, 4), 16);
    const b = parseInt(hex.length === 3 ? hex[2] + hex[2] : hex.substring(4, 6), 16);
    const yiq = (r * 299 + g * 587 + b * 114) / 1000;
    return yiq >= 150 ? "#1e293b" : "#ffffff";
};

const getBorderColor = (hexcolor: string) => {
    if (!hexcolor || !hexcolor.startsWith('#')) return 'rgba(0,0,0,0.1)';
    const hex = hexcolor.replace("#", "");
    const r = parseInt(hex.length === 3 ? hex[0] + hex[0] : hex.substring(0, 2), 16);
    const g = parseInt(hex.length === 3 ? hex[1] + hex[1] : hex.substring(2, 4), 16);
    const b = parseInt(hex.length === 3 ? hex[2] + hex[2] : hex.substring(4, 6), 16);

    // Create a slightly darker version of the background for the border
    const darken = (val: number) => Math.max(0, val - 30);
    const r2 = darken(r);
    const g2 = darken(g);
    const b2 = darken(b);

    return `rgba(${r2}, ${g2}, ${b2}, 0.8)`;
};

const NodeWrapper = ({ data }: any) => (
    <div className="nodora-node-inner" style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Handle type="target" position={Position.Top} />
        <div className="nodora-label">{data.label}</div>
        <Handle type="source" position={Position.Bottom} />
    </div>
);

const DecisionNode = ({ data }: any) => (
    <div className="nodora-node-inner" style={{ width: '100%', height: '100%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Handle type="target" position={Position.Top} style={{ background: '#555' }} />
        <Handle type="target" position={Position.Left} style={{ background: '#555' }} />
        <div className="nodora-label">{data.label}</div>
        <Handle type="source" position={Position.Right} style={{ background: '#555' }} />
        <Handle type="source" position={Position.Bottom} style={{ background: '#555' }} />
    </div>
);

const StartNode = (props: any) => <NodeWrapper {...props} className="nodora-start" />;
const EndNode = (props: any) => <NodeWrapper {...props} className="nodora-end" />;

const nodeTypes = {
    decision: DecisionNode,
    start: StartNode,
    end: EndNode,
    default: NodeWrapper,
    group: ({ data }: any) => (
        <div className="nodora-group-inner" style={{ width: '100%', height: '100%', position: 'relative' }}>
            <div style={{ position: 'absolute', top: -25, left: 10, fontWeight: 'bold', fontSize: '12px', color: '#64748b' }}>
                {data.label}
            </div>
        </div>
    )
};

interface DiagramCanvasProps {
    diagram: Diagram;
    onDiagramChange?: (diagram: Diagram) => void;
    readOnly?: boolean;
}

const getLayoutedElements = (nodes: any[], edges: any[], direction = "TB") => {
    try {
        const dagreGraph = new dagre.graphlib.Graph();
        dagreGraph.setDefaultEdgeLabel(() => ({}));
        dagreGraph.setGraph({ rankdir: direction, ranksep: 100, nodesep: 80 });

        const topLevelNodes = nodes.filter(n => !n.parentId);

        topLevelNodes.forEach((node) => {
            const isDecision = node.type === "decision";
            const isGroup = node.type === "group";
            dagreGraph.setNode(node.id, {
                width: isGroup ? 450 : (isDecision ? 140 : 200),
                height: isGroup ? 350 : (isDecision ? 140 : 60)
            });
        });

        edges.forEach((edge) => {
            dagreGraph.setEdge(edge.source, edge.target);
        });

        dagre.layout(dagreGraph);

        return nodes.map((node) => {
            const nodeWithPosition = dagreGraph.node(node.id);
            if (node.parentId) {
                const childSiblings = nodes.filter(n => n.parentId === node.parentId);
                const index = childSiblings.indexOf(node);
                return {
                    ...node,
                    position: {
                        x: 50 + (index % 2) * 220,
                        y: 60 + Math.floor(index / 2) * 100,
                    },
                };
            }

            if (!nodeWithPosition) return node;
            const isDecision = node.type === "decision";
            const isGroup = node.type === "group";

            return {
                ...node,
                position: {
                    x: nodeWithPosition.x - (isGroup ? 225 : (isDecision ? 70 : 100)),
                    y: nodeWithPosition.y - (isGroup ? 175 : (isDecision ? 70 : 30)),
                },
            };
        });
    } catch (err) {
        return nodes.map((n, i) => ({ ...n, position: { x: (i % 3) * 250, y: Math.floor(i / 3) * 150 } }));
    }
};

export const DiagramCanvas: React.FC<DiagramCanvasProps> = ({
    diagram,
    onDiagramChange,
    readOnly = false,
}) => {
    const themeTokens = themes[diagram.theme] || themes.modern;
    const [nodes, setNodes, onNodesChange] = useNodesState<any>([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState<any>([]);
    const [isExporting, setIsExporting] = useState(false);
    const diagramKey = useRef<string>("");

    useEffect(() => {
        const currentDataKey = JSON.stringify(diagram.nodes) + diagram.theme + diagram.direction + diagram.id;
        if (diagramKey.current === currentDataKey) return;

        const rawNodes = diagram.nodes.map((node) => {
            const bg = node.style?.bg || themeTokens.node.bg;
            return {
                id: node.id,
                data: { label: node.label },
                type: nodeTypes[node.type as keyof typeof nodeTypes] ? node.type : 'default',
                className: `nodora-${node.type || 'default'}`,
                position: { x: node.x || 0, y: node.y || 0 },
                parentId: node.parentId,
                extent: node.parentId === undefined ? undefined : 'parent',
                style: {
                    background: bg,
                    color: node.style?.color || getContrastColor(bg),
                    border: node.type === "group" ? 'none' : `1px solid ${getBorderColor(bg)}`,
                    borderRadius: node.type === "decision" ? 0 : (node.style?.radius ?? themeTokens.node.radius),
                    fontSize: node.style?.fontSize ?? themeTokens.node.fontSize,
                    fontWeight: "600",
                    width: node.type === "group" ? 450 : (node.type === "decision" ? 140 : 200),
                    height: node.type === "group" ? 350 : (node.type === "decision" ? 140 : undefined),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center'
                },
            };
        });

        const rawEdges = diagram.edges.map((edge) => {
            const edgeColor = edge.style?.stroke || themeTokens.edge.stroke;
            return {
                id: edge.id,
                source: edge.from,
                target: edge.to,
                label: edge.label,
                animated: edge.style?.strokeStyle === "dashed",
                labelStyle: { fill: themeTokens.node.color, fontWeight: 700, fontSize: 11 },
                labelBgStyle: { fill: themeTokens.canvas.background, fillOpacity: 0.9 },
                labelBgPadding: [4, 2],
                labelBgBorderRadius: 4,
                style: {
                    stroke: edgeColor,
                    strokeWidth: 3,
                },
                markerEnd: {
                    type: MarkerType.ArrowClosed,
                    color: edgeColor,
                    width: 14,
                    height: 14,
                },
                type: "smoothstep",
            };
        });

        const hasPositions = diagram.nodes.every(n => n.x !== undefined && n.y !== undefined);
        if (!hasPositions) {
            const layoutedNodes = getLayoutedElements(rawNodes, rawEdges, diagram.direction);
            setNodes(layoutedNodes);
        } else {
            setNodes(rawNodes);
        }
        setEdges(rawEdges);
        diagramKey.current = currentDataKey;
    }, [diagram, themeTokens, setNodes, setEdges]);

    const onNodeDragStop = useCallback((event: any, draggedNode: any) => {
        if (!onDiagramChange) return;

        const updatedDiagramNodes = diagram.nodes.map(n => {
            if (n.id === draggedNode.id) {
                return { ...n, x: draggedNode.position.x, y: draggedNode.position.y };
            }
            return n;
        });

        diagramKey.current = JSON.stringify(updatedDiagramNodes) + diagram.theme + diagram.direction + diagram.id;
        onDiagramChange({ ...diagram, nodes: updatedDiagramNodes });
    }, [diagram, onDiagramChange]);

    useEffect(() => {
        const handleExportStart = () => setIsExporting(true);
        const handleExportEnd = () => setIsExporting(false);
        window.addEventListener("nodora-export-start", handleExportStart);
        window.addEventListener("nodora-export-end", handleExportEnd);
        return () => {
            window.removeEventListener("nodora-export-start", handleExportStart);
            window.removeEventListener("nodora-export-end", handleExportEnd);
        };
    }, []);

    return (
        <div className={`w-full h-full ${isExporting ? "export-mode" : ""}`} style={{ background: themeTokens.canvas.background }}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={readOnly ? undefined : onNodesChange}
                onEdgesChange={readOnly ? undefined : onEdgesChange}
                onNodeDragStop={readOnly ? undefined : onNodeDragStop}
                nodeTypes={nodeTypes}
                connectionMode={ConnectionMode.Loose}
                fitView
            >
                {!isExporting && <Background color={themeTokens.canvas.dots} gap={24} size={1} />}
                {!isExporting && <Controls />}
                <Panel position="top-right" className="bg-white/80 p-2 rounded-md shadow-sm border text-[10px] font-mono text-slate-500">
                    Nodora Canvas v1.6
                </Panel>
            </ReactFlow>
        </div>
    );
};
