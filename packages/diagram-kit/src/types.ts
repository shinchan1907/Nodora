import { z } from "zod";

export const DiagramSchema = z.object({
    id: z.string(),
    title: z.string().optional(),
    direction: z.enum(["LR", "RL", "TB", "BT"]).default("TB"),
    theme: z.string().default("modern"),
    nodes: z.array(
        z.object({
            id: z.string(),
            label: z.string(),
            type: z.enum(["process", "decision", "start", "end", "note", "group"]).optional(),
            parentId: z.string().optional(),
            x: z.number().optional(),
            y: z.number().optional(),
            style: z.object({
                color: z.string().optional(),
                bg: z.string().optional(),
                borderColor: z.string().optional(),
                borderStyle: z.enum(["solid", "dashed", "dotted"]).optional(),
                borderWidth: z.number().optional(),
                radius: z.number().optional(),
                fontSize: z.number().optional(),
            }).optional(),
        })
    ),
    edges: z.array(
        z.object({
            id: z.string(),
            from: z.string(),
            to: z.string(),
            label: z.string().optional(),
            style: z.object({
                stroke: z.string().optional(),
                strokeWidth: z.number().optional(),
                strokeStyle: z.enum(["solid", "dashed", "dotted"]).optional(),
                curve: z.enum(["straight", "step", "bezier"]).optional(),
                arrow: z.enum(["none", "end", "both"]).optional(),
            }).optional(),
        })
    ),
});

export type Diagram = z.infer<typeof DiagramSchema>;
