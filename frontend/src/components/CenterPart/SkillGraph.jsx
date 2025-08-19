import React, { useCallback } from "react";
import ReactFlow, {
  Controls,
  Background,
  useNodesState,
  useEdgesState,
} from "reactflow";
import "reactflow/dist/style.css";

// Node styling
const getNodeStyle = (category) => {
  const baseStyle = {
    borderRadius: "16px",
    padding: "10px 16px",
    margin:"5px",
    color: "#fff",
    fontWeight: "600",
    fontSize: "14px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    minWidth: "120px",
    textAlign: "center",
  };

  const colorMap = {
    core: { ...baseStyle, background: "linear-gradient(135deg, #1e1b4b, #4338ca)", fontSize: "16px", fontWeight: "700" },
    language: { ...baseStyle, background: "linear-gradient(135deg, #0ea5e9, #06b6d4)" },
    lowlevel: { ...baseStyle, background: "linear-gradient(135deg, #1e40af, #3b82f6)" },
    web: { ...baseStyle, background: "linear-gradient(135deg, #0891b2, #22d3ee)" },
    blockchain: { ...baseStyle, background: "linear-gradient(135deg, #7c3aed, #a78bfa)" },
    frontend: { ...baseStyle, background: "linear-gradient(135deg, #059669, #34d399)" },
    ui: { ...baseStyle, background: "linear-gradient(135deg, #16a34a, #4ade80)" },
    animation: { ...baseStyle, background: "linear-gradient(135deg, #ea580c, #fb923c)" },
    backend: { ...baseStyle, background: "linear-gradient(135deg, #7e22ce, #c084fc)" },
    database: { ...baseStyle, background: "linear-gradient(135deg, #be123c, #f43f5e)" },
    contract: { ...baseStyle, background: "linear-gradient(135deg, #4338ca, #818cf8)" },
    editor: { ...baseStyle, background: "linear-gradient(135deg, #dc2626, #f87171)" },
    vcs: { ...baseStyle, background: "linear-gradient(135deg, #d97706, #fbbf24)" },
    deployment: { ...baseStyle, background: "linear-gradient(135deg, #059669, #6ee7b7)" },
    testing: { ...baseStyle, background: "linear-gradient(135deg, #ea580c, #fb923c)" },
    state: { ...baseStyle, background: "linear-gradient(135deg, #0f766e, #5eead4)" },
  };

  return colorMap[category] || baseStyle;
};

const initialNodes = [
  // Root
  { id: "core", data: { label: "💻 Tech Stack" }, position: { x: 900, y: 0 }, style: getNodeStyle("core") },

  // Main branches (spread more horizontally)
  { id: "languages", data: { label: "🔤 Languages" }, position: { x: 90, y: 200 }, style: getNodeStyle("language") },
  { id: "frontend", data: { label: "🎨 Frontend" }, position: { x: 600, y: 200 }, style: getNodeStyle("frontend") },
  { id: "backend", data: { label: "🔧 Backend" }, position: { x: 1100, y: 200 }, style: getNodeStyle("backend") },
  { id: "tools", data: { label: "🛠️ Tools" }, position: { x: 1600, y: 200 }, style: getNodeStyle("editor") },

  // Languages
  { id: "cpp", data: { label: "⚡ C++" }, position: { x: -0, y: 400 }, style: getNodeStyle("lowlevel") },
  { id: "ts", data: { label: "🔷 TypeScript" }, position: { x: -80, y: 460 }, style: getNodeStyle("web") },
  { id: "c", data: { label: "🔩 C" }, position: { x: 160, y: 400 }, style: getNodeStyle("lowlevel") },
  { id: "js", data: { label: "🟨 JavaScript" }, position: { x: 340, y: 400 }, style: getNodeStyle("web") },
  { id: "solidity", data: { label: "⛓️ Solidity" }, position: { x: 260, y: 460 }, style: getNodeStyle("blockchain") },

  // Frontend
  { id: "htmlcss", data: { label: "🌐 HTML/CSS" }, position: { x: 500, y: 400 }, style: getNodeStyle("ui") },
  { id: "react", data: { label: "⚛️ React" }, position: { x: 700, y: 400 }, style: getNodeStyle("frontend") },
  { id: "tailwind", data: { label: "🎨 Tailwind" }, position: { x: 600, y: 600 }, style: getNodeStyle("ui") },
  { id: "redux", data: { label: "🌀 Redux" }, position: { x: 760, y: 600 }, style: getNodeStyle("state") },
  { id: "framer", data: { label: "🎬 Framer" }, position: { x: 920, y: 600 }, style: getNodeStyle("animation") },

  // Backend
  { id: "node", data: { label: "🟢 Node.js" }, position: { x: 1000, y: 400 }, style: getNodeStyle("backend") },
  { id: "express", data: { label: "🚀 Express" }, position: { x: 1200, y: 400 }, style: getNodeStyle("backend") },
  { id: "mongo", data: { label: "🍃 MongoDB" }, position: { x: 1340, y: 460 }, style: getNodeStyle("database") },
  { id: "hardhat", data: { label: "👷 Hardhat" }, position: { x: 1080, y: 600 }, style: getNodeStyle("contract") },
  { id: "ethers", data: { label: "💠 Ethers.js" }, position: { x: 1260, y: 600 }, style: getNodeStyle("contract") },

  // Tools
  { id: "vscode", data: { label: "📝 VS Code" }, position: { x: 1450, y: 400 }, style: getNodeStyle("editor") },
  { id: "git", data: { label: "🔧 Git" }, position: { x: 1650, y: 400 }, style: getNodeStyle("vcs") },
  { id: "github", data: { label: "🐙 GitHub" }, position: { x: 1850, y: 400 }, style: getNodeStyle("vcs") },
  { id: "postman", data: { label: "📮 Postman" }, position: { x: 1500, y: 600 }, style: getNodeStyle("testing") },
  { id: "render", data: { label: "☁️ Render" }, position: { x: 1700, y: 600 }, style: getNodeStyle("deployment") },
];

const initialEdges = [
  // Core connections
  { id: "e1", source: "core", target: "languages", animated: true, style: { stroke: "#3b82f6", strokeWidth: 2 } },
  { id: "e2", source: "core", target: "frontend", animated: true, style: { stroke: "#10b981", strokeWidth: 2 } },
  { id: "e3", source: "core", target: "backend", animated: true, style: { stroke: "#8b5cf6", strokeWidth: 2 } },
  { id: "e4", source: "core", target: "tools", animated: true, style: { stroke: "#f59e0b", strokeWidth: 2 } },

  // Languages
  { id: "e5", source: "languages", target: "cpp", animated: true },
  { id: "e6", source: "languages", target: "c", animated: true },
  { id: "e7", source: "languages", target: "js", animated: true },
  { id: "e8", source: "languages", target: "ts", animated: true },
  { id: "e9", source: "languages", target: "solidity", animated: true },

  // Frontend
  { id: "e10", source: "frontend", target: "htmlcss", animated: true },
  { id: "e11", source: "frontend", target: "react", animated: true },
  { id: "e12", source: "frontend", target: "next", animated: true },
  { id: "e13", source: "react", target: "tailwind", animated: true },
  { id: "e14", source: "react", target: "redux", animated: true },
  { id: "e15", source: "react", target: "framer", animated: true },

  // Backend
  { id: "e16", source: "backend", target: "node", animated: true },
  { id: "e17", source: "backend", target: "express", animated: true },
  { id: "e18", source: "backend", target: "mongo", animated: true },
  { id: "e19", source: "node", target: "hardhat", animated: true },
  { id: "e20", source: "hardhat", target: "ethers", animated: true },

  // Tools
  { id: "e21", source: "tools", target: "vscode", animated: true },
  { id: "e22", source: "tools", target: "git", animated: true },
  { id: "e23", source: "tools", target: "github", animated: true },
  { id: "e24", source: "git", target: "postman", animated: true },
  { id: "e25", source: "github", target: "render", animated: true },
];

export default function SkillGraph() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onNodeMouseEnter = useCallback(
    (event, node) => {
      setEdges((eds) =>
        eds.map((edge) =>
          edge.source === node.id || edge.target === node.id
            ? { ...edge, style: { ...edge.style, stroke: "#fbbf24", strokeWidth: 3 } }
            : { ...edge, style: { ...edge.style, stroke: "rgba(255,255,255,0.2)", strokeWidth: 1 } }
        )
      );
    },
    [setEdges]
  );

  const onNodeMouseLeave = useCallback(() => {
    setEdges((eds) =>
      eds.map((edge) => ({
        ...edge,
        style: { stroke: "#94a3b8", strokeWidth: 2 }
      }))
    );
  }, [setEdges]);

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "100vw",
        height: "600px",
        minHeight: "400px",
      }}
    >
      <style>
        {`
          @media (max-width: 600px) {
            .skill-graph-container {
              height: 400px !important;
              min-height: 250px !important;
            }
          }
        `}
      </style>
      <div className="skill-graph-container" style={{ width: "100%", height: "100%" }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeMouseEnter={onNodeMouseEnter}
          onNodeMouseLeave={onNodeMouseLeave}
          fitView
        >
          <Background variant="dots" color="rgba(255,255,255,0.50)" gap={20} size={1.5} />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}
