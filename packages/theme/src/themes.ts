export type ThemeTokens = {
  canvas: {
    background: string;
    dots: string;
  };
  node: {
    bg: string;
    color: string;
    border: string;
    radius: number;
    fontSize: number;
  };
  edge: {
    stroke: string;
    strokeWidth: number;
  };
};

export const themes: Record<string, ThemeTokens> = {
  modern: {
    canvas: {
      background: "#ffffff",
      dots: "#e2e8f0",
    },
    node: {
      bg: "#f8fafc",
      color: "#0f172a",
      border: "#cbd5e1",
      radius: 8,
      fontSize: 14,
    },
    edge: {
      stroke: "#64748b",
      strokeWidth: 2,
    },
  },
  midnight: {
    canvas: {
      background: "#0f172a",
      dots: "#1e293b",
    },
    node: {
      bg: "#1e293b",
      color: "#f8fafc",
      border: "#334155",
      radius: 8,
      fontSize: 14,
    },
    edge: {
      stroke: "#94a3b8",
      strokeWidth: 2,
    },
  },
  paper: {
    canvas: {
      background: "#fdf6e3",
      dots: "#eee8d5",
    },
    node: {
      bg: "#fffbf0",
      color: "#586e75",
      border: "#93a1a1",
      radius: 4,
      fontSize: 14,
    },
    edge: {
      stroke: "#839496",
      strokeWidth: 2,
    },
  },
  neon: {
    canvas: {
      background: "#000000",
      dots: "#111111",
    },
    node: {
      bg: "#000000",
      color: "#00ff00",
      border: "#00ff00",
      radius: 4,
      fontSize: 14,
    },
    edge: {
      stroke: "#00ff00",
      strokeWidth: 2,
    },
  },
  forest: {
    canvas: {
      background: "#ecf3f0",
      dots: "#ccd5d0",
    },
    node: {
      bg: "#ffffff",
      color: "#1e3a34",
      border: "#2d5a4c",
      radius: 12,
      fontSize: 14,
    },
    edge: {
      stroke: "#2d5a4c",
      strokeWidth: 2,
    },
  },
  slate: {
    canvas: {
      background: "#f1f5f9",
      dots: "#e2e8f0",
    },
    node: {
      bg: "#ffffff",
      color: "#1e293b",
      border: "#334155",
      radius: 8,
      fontSize: 14,
    },
    edge: {
      stroke: "#334155",
      strokeWidth: 2,
    },
  },
};
