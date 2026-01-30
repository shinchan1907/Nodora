import { Diagram } from "../types";

export function serializeDsl(diagram: Diagram): string {
    let dsl = `direction ${diagram.direction || "TB"}\n`;
    dsl += `theme ${diagram.theme || "modern"}\n\n`;

    // Group nodes by group
    const rootNodes = diagram.nodes.filter(n => !n.parentId && n.type !== "group");
    const groups = diagram.nodes.filter(n => n.type === "group");

    groups.forEach(group => {
        dsl += `group ${group.id} {\n`;
        diagram.nodes
            .filter(n => n.parentId === group.id)
            .forEach(node => {
                dsl += `  node ${node.id} "${node.label}"${node.type ? ` type=${node.type}` : ""}${node.style?.bg ? ` bg=${node.style.bg}` : ""}\n`;
            });
        dsl += `}\n\n`;
    });

    rootNodes.forEach(node => {
        dsl += `node ${node.id} "${node.label}"${node.type ? ` type=${node.type}` : ""}${node.style?.bg ? ` bg=${node.style.bg}` : ""}\n`;
    });

    dsl += "\n";

    diagram.edges.forEach(edge => {
        dsl += `${edge.from} -> ${edge.to}${edge.label ? ` label="${edge.label}"` : ""}${edge.style?.strokeStyle ? ` style=${edge.style.strokeStyle}` : ""}${edge.style?.arrow ? ` arrow=${edge.style.arrow}` : ""}\n`;
    });

    return dsl;
}
