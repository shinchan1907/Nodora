import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Diagram, parseDsl, serializeDsl } from "@nodora/diagram-kit";

interface DiagramState {
    diagram: Diagram;
    dsl: string;
    setDiagram: (diagram: Diagram) => void;
    setDsl: (dsl: string) => void;
    syncFromDsl: () => void;
    syncToDsl: () => void;
    updateNodePosition: (id: string, x: number, y: number) => void;
}

const initialDsl = `direction LR
theme modern

node A "Start" type=start
node B "Build Node" type=process
node C "Deploy" type=end

A -> B label="trigger"
B -> C style=dashed
`;

export const useDiagramStore = create<DiagramState>()(
    persist(
        (set, get) => ({
            diagram: parseDsl(initialDsl),
            dsl: initialDsl,
            setDiagram: (diagram) => {
                set({ diagram });
                const dsl = serializeDsl(diagram);
                set({ dsl });
            },
            setDsl: (dsl) => set({ dsl }),
            syncFromDsl: () => {
                const { dsl } = get();
                try {
                    const diagram = parseDsl(dsl);
                    set({ diagram });
                } catch (e) {
                    console.error("Failed to parse DSL", e);
                }
            },
            updateNodePosition: (id, x, y) => {
                const { diagram } = get();
                const newNodes = diagram.nodes.map(n => n.id === id ? { ...n, x, y } : n);
                set({ diagram: { ...diagram, nodes: newNodes } });
            },
            syncToDsl: () => {
                const { diagram } = get();
                const dsl = serializeDsl(diagram);
                set({ dsl });
            },
        }),
        {
            name: "nodora-storage",
        }
    )
);
