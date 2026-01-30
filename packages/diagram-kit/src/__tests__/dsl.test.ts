import { describe, it, expect } from "vitest";
import { parseDsl } from "../src/parser/dsl-parser";
import { serializeDsl } from "../src/parser/dsl-serializer";

describe("Nodora DSL", () => {
    it("should parse a simple DSL", () => {
        const dsl = `direction LR
theme midnight
node A "Start" type=start
node B "End" type=end
A -> B label="to"`;

        const diagram = parseDsl(dsl);

        expect(diagram.direction).toBe("LR");
        expect(diagram.theme).toBe("midnight");
        expect(diagram.nodes).toHaveLength(2);
        expect(diagram.edges).toHaveLength(1);
        expect(diagram.edges[0].from).toBe("A");
        expect(diagram.edges[0].to).toBe("B");
        expect(diagram.edges[0].label).toBe("to");
    });

    it("should serialize a diagram back to DSL", () => {
        const dsl = `direction LR
theme modern

node A "Start" type=process bg=#fff


A -> B label="link"
`;
        const diagram = parseDsl(dsl);
        const serialized = serializeDsl(diagram);

        expect(serialized).toContain("direction LR");
        expect(serialized).toContain("theme modern");
        expect(serialized).toContain('node A "Start" type=process bg=#fff');
        expect(serialized).toContain('A -> B label="link"');
    });
});
