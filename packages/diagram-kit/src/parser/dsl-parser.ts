import { Diagram } from "../types";

/**
 * A simple DSL parser for Nodora.
 * 
 * Example:
 * direction LR
 * theme midnight
 * 
 * node A "Start" type=start
 * node B "Process" type=process
 * A -> B label="next"
 */
export function parseDsl(dsl: string): Diagram {
    const diagram: Diagram = {
        id: `diagram-${Date.now()}`,
        direction: "TB",
        theme: "modern",
        nodes: [],
        edges: [],
    };

    const lines = dsl.split("\n");
    let currentGroup: string | null = null;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line || line.startsWith("#")) continue;

        if (line.startsWith("direction ")) {
            diagram.direction = line.split(" ")[1] as any;
            continue;
        }

        if (line.startsWith("theme ")) {
            diagram.theme = line.split(" ")[1];
            continue;
        }

        if (line.startsWith("group ")) {
            const idMatch = line.match(/group\s+(\w+)\s*{/);
            const labelMatch = line.match(/"([^"]+)"/);
            if (idMatch) {
                const groupId = idMatch[1];
                const label = labelMatch ? labelMatch[1] : groupId;
                diagram.nodes.push({
                    id: groupId,
                    label: label,
                    type: "group",
                });
                currentGroup = groupId;
            }
            continue;
        }

        if (line === "}") {
            currentGroup = null;
            continue;
        }

        // Node: node ID "Label" type=process bg=#FFF
        if (line.startsWith("node ")) {
            const parts = line.split(" ");
            const id = parts[1];
            const labelMatch = line.match(/"([^"]+)"/);
            const label = labelMatch ? labelMatch[1] : id;

            const node: any = { id, label, parentId: currentGroup || undefined };

            // Parse attributes using regex to avoid issues with spaces in labels
            const attrMatches = line.matchAll(/(\w+)=([^"\s]+|"[^"]*")/g);
            for (const match of attrMatches) {
                const key = match[1];
                let val = match[2].replace(/"/g, ""); // Remove quotes if present

                if (key === "type") node.type = val;
                if (key === "bg") (node.style || (node.style = {})).bg = val;
                if (key === "color") (node.style || (node.style = {})).color = val;
            }

            diagram.nodes.push(node);
            continue;
        }

        // Edge: A -> B label="text" style=dashed
        if (line.includes("->")) {
            const [fromPart, toPart] = line.split("->").map(s => s.trim());
            const from = fromPart.split(" ")[0];
            const to = toPart.split(" ")[0];

            const edge: any = {
                id: `e-${from}-${to}-${Math.random().toString(36).substr(2, 5)}`,
                from,
                to,
            };

            const labelMatch = line.match(/label="([^"]+)"/);
            if (labelMatch) edge.label = labelMatch[1];

            const attrs = line.split(" ");
            attrs.forEach(attr => {
                if (attr.includes("=")) {
                    const [key, val] = attr.split("=");
                    if (key === "style") (edge.style || (edge.style = {})).strokeStyle = val;
                    if (key === "curve") (edge.style || (edge.style = {})).curve = val;
                    if (key === "arrow") (edge.style || (edge.style = {})).arrow = val;
                }
            });

            diagram.edges.push(edge);
        }
    }

    return diagram;
}
