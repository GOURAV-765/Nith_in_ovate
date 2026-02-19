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
    devops: { ...baseStyle, background: "linear-gradient(135deg, #7c22ce, #a855f7)" },
    ci: { ...baseStyle, background: "linear-gradient(135deg, #ec4899, #f472b6)" },
    cloud: { ...baseStyle, background: "linear-gradient(135deg, #f59e0b, #fbbf24)" },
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
  { id: "frontend", data: { label: "🎨 Frontend" }, position: { x: 400, y: 200 }, style: getNodeStyle("frontend") },
  { id: "backend", data: { label: "🔧 Backend" }, position: { x: 900, y: 200 }, style: getNodeStyle("backend") },
  { id: "devops", data: { label: "⚙️ DevOps" }, position: { x: 1400, y: 200 }, style: getNodeStyle("devops") },
  { id: "tools", data: { label: "🛠️ Tools" }, position: { x: 1800, y: 200 }, style: getNodeStyle("editor") },

  // Languages
  { id: "cpp", data: { label: "⚡ C++" }, position: { x: -0, y: 400 }, style: getNodeStyle("lowlevel") },
  { id: "ts", data: { label: "🔷 TypeScript" }, position: { x: -80, y: 460 }, style: getNodeStyle("web") },
  { id: "c", data: { label: "🔩 C" }, position: { x: 160, y: 400 }, style: getNodeStyle("lowlevel") },
  { id: "js", data: { label: "🟨 JavaScript" }, position: { x: 330, y: 400 }, style: getNodeStyle("web") },
  { id: "solidity", data: { label: "⛓️ Solidity" }, position: { x: 260, y: 460 }, style: getNodeStyle("blockchain") },

  // Frontend
  { id: "htmlcss", data: { label: "🌐 HTML/CSS" }, position: { x: 450, y: 460 }, style: getNodeStyle("ui") },
  { id: "react", data: { label: "⚛️ React" }, position: { x: 480, y: 400 }, style: getNodeStyle("frontend") },
  { id: "tailwind", data: { label: "🎨 Tailwind" }, position: { x: 380, y: 600 }, style: getNodeStyle("ui") },
  { id: "redux", data: { label: "🌀 Redux" }, position: { x: 540, y: 600 }, style: getNodeStyle("state") },
  { id: "framer", data: { label: "🎬 Framer" }, position: { x: 700, y: 600 }, style: getNodeStyle("animation") },

  // Backend
  { id: "node", data: { label: "🟢 Node.js" }, position: { x: 780, y: 400 }, style: getNodeStyle("backend") },
  { id: "express", data: { label: "🚀 Express" }, position: { x: 980, y: 400 }, style: getNodeStyle("backend") },
  { id: "next", data: { label: "▲ Next.js" }, position: { x: 630, y: 700 }, style: getNodeStyle("backend") },
  { id: "typescript", data: { label: "🔷 TypeScript" }, position: { x: 840, y: 700 }, style: getNodeStyle("web") },
  { id: "mongo", data: { label: "🍃 MongoDB" }, position: { x: 1100, y: 460 }, style: getNodeStyle("database") },
  { id: "supabase", data: { label: "🟢 Supabase" }, position: { x: 650, y: 800 }, style: getNodeStyle("database") },
  { id: "firebase", data: { label: "🔥 Firebase" }, position: { x: 820, y: 800 }, style: getNodeStyle("database") },
  { id: "mongoatlas", data: { label: "🍃 MongoDB Atlas" }, position: { x: 1000, y: 800 }, style: getNodeStyle("database") },
  { id: "hardhat", data: { label: "👷 Hardhat" }, position: { x: 900, y: 600 }, style: getNodeStyle("contract") },
  { id: "ethers", data: { label: "💠 Ethers.js" }, position: { x: 1100, y: 600 }, style: getNodeStyle("contract") },

  // DevOps
  { id: "jenkins", data: { label: "🔴 Jenkins" }, position: { x: 1250, y: 400 }, style: getNodeStyle("ci") },
  { id: "github_actions", data: { label: "⚙️ GitHub Actions" }, position: { x: 1400, y: 450 }, style: getNodeStyle("ci") },
  { id: "docker", data: { label: "🐳 Docker" }, position: { x: 1550, y: 400 }, style: getNodeStyle("devops") },
  { id: "kubernetes", data: { label: "☸️ Kubernetes" }, position: { x: 1320, y: 600 }, style: getNodeStyle("devops") },
  { id: "ansible", data: { label: "🤖 Ansible" }, position: { x: 1580, y: 600 }, style: getNodeStyle("devops") },
  { id: "terraform", data: { label: "🌍 Terraform" }, position: { x: 1640, y: 700 }, style: getNodeStyle("cloud") },
  { id: "aws", data: { label: "☁️ AWS" }, position: { x: 1300, y: 800 }, style: getNodeStyle("cloud") },
  { id: "linux", data: { label: "🐧 Linux/VMs" }, position: { x: 1500, y: 800 }, style: getNodeStyle("devops") },
  { id: "gitlab", data: { label: "🦊 GitLab" }, position: { x: 1700, y: 800 }, style: getNodeStyle("vcs") },

  // Tools
  { id: "vscode", data: { label: "📝 VS Code" }, position: { x: 1550, y: 400 }, style: getNodeStyle("editor") },
  { id: "git", data: { label: "🔧 Git" }, position: { x: 1750, y: 400 }, style: getNodeStyle("vcs") },
  { id: "github", data: { label: "🐙 GitHub" }, position: { x: 1950, y: 400 }, style: getNodeStyle("vcs") },
  { id: "postman", data: { label: "📮 Postman" }, position: { x:2000, y: 600 }, style: getNodeStyle("testing") },
  { id: "render", data: { label: "☁️ Render" }, position: { x: 1800, y: 600 }, style: getNodeStyle("deployment") },
];

const initialEdges = [
  // Core connections
  { id: "e1", source: "core", target: "languages", animated: true, style: { stroke: "#3b82f6", strokeWidth: 2 } },
  { id: "e2", source: "core", target: "frontend", animated: true, style: { stroke: "#10b981", strokeWidth: 2 } },
  { id: "e3", source: "core", target: "backend", animated: true, style: { stroke: "#8b5cf6", strokeWidth: 2 } },
  { id: "e3a", source: "core", target: "devops", animated: true, style: { stroke: "#a855f7", strokeWidth: 2 } },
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
  { id: "e13", source: "react", target: "tailwind", animated: true },
  { id: "e14", source: "react", target: "redux", animated: true },
  { id: "e15", source: "react", target: "framer", animated: true },

  // Backend
  { id: "e16", source: "backend", target: "node", animated: true },
  { id: "e17", source: "backend", target: "express", animated: true },
  { id: "e18", source: "backend", target: "mongo", animated: true },
  { id: "e12", source: "backend", target: "next", animated: true },
  { id: "e12a", source: "backend", target: "typescript", animated: true },
  { id: "e12b", source: "backend", target: "supabase", animated: true },
  { id: "e12c", source: "backend", target: "firebase", animated: true },
  { id: "e12d", source: "backend", target: "mongoatlas", animated: true },
  { id: "e19", source: "node", target: "hardhat", animated: true },
  { id: "e20", source: "hardhat", target: "ethers", animated: true },

  // DevOps
  { id: "e26", source: "devops", target: "jenkins", animated: true },
  { id: "e27", source: "devops", target: "github_actions", animated: true },
  { id: "e28", source: "devops", target: "docker", animated: true },
  { id: "e29", source: "docker", target: "kubernetes", animated: true },
  { id: "e30", source: "docker", target: "ansible", animated: true },
  { id: "e31", source: "docker", target: "terraform", animated: true },
  { id: "e32", source: "terraform", target: "aws", animated: true },
  { id: "e33", source: "devops", target: "linux", animated: true },
  { id: "e34", source: "devops", target: "gitlab", animated: true },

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
