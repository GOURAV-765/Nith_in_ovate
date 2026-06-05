import React, { useCallback, useState, useEffect, useRef } from "react";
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
    margin: "5px",
    color: "#fff",
    fontWeight: "600",
    fontSize: "12px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.7)",
    minWidth: "120px",
    textAlign: "center",
    transition: "border-color 0.3s, box-shadow 0.3s, transform 0.3s"
  };

  const colorMap = {
    core: { ...baseStyle, background: "rgba(18, 8, 43, 0.8)", border: "2px solid #8b5cf6", fontSize: "14.5px", fontWeight: "700" },
    language: { ...baseStyle, background: "rgba(9, 7, 24, 0.75)", border: "1px solid rgba(6, 182, 212, 0.3)" },
    lowlevel: { ...baseStyle, background: "rgba(9, 7, 24, 0.75)", border: "1px solid rgba(59, 130, 246, 0.25)" },
    web: { ...baseStyle, background: "rgba(9, 7, 24, 0.75)", border: "1px solid rgba(6, 182, 212, 0.25)" },
    blockchain: { ...baseStyle, background: "rgba(9, 7, 24, 0.75)", border: "1px solid rgba(139, 92, 246, 0.25)" },
    frontend: { ...baseStyle, background: "rgba(9, 7, 24, 0.75)", border: "1px solid rgba(16, 185, 129, 0.3)" },
    ui: { ...baseStyle, background: "rgba(9, 7, 24, 0.75)", border: "1px solid rgba(22, 163, 74, 0.25)" },
    animation: { ...baseStyle, background: "rgba(9, 7, 24, 0.75)", border: "1px solid rgba(234, 88, 12, 0.25)" },
    backend: { ...baseStyle, background: "rgba(9, 7, 24, 0.75)", border: "1px solid rgba(167, 139, 250, 0.3)" },
    database: { ...baseStyle, background: "rgba(9, 7, 24, 0.75)", border: "1px solid rgba(190, 18, 60, 0.25)" },
    contract: { ...baseStyle, background: "rgba(9, 7, 24, 0.75)", border: "1px solid rgba(67, 56, 202, 0.25)" },
    editor: { ...baseStyle, background: "rgba(9, 7, 24, 0.75)", border: "1px solid rgba(4, 120, 87, 0.25)" },
    vcs: { ...baseStyle, background: "rgba(9, 7, 24, 0.75)", border: "1px solid rgba(180, 83, 9, 0.25)" },
    deployment: { ...baseStyle, background: "rgba(9, 7, 24, 0.75)", border: "1px solid rgba(4, 120, 87, 0.25)" },
    devops: { ...baseStyle, background: "rgba(9, 7, 24, 0.75)", border: "1px solid rgba(236, 72, 153, 0.3)" },
    ci: { ...baseStyle, background: "rgba(9, 7, 24, 0.75)", border: "1px solid rgba(190, 24, 93, 0.25)" },
    cloud: { ...baseStyle, background: "rgba(9, 7, 24, 0.75)", border: "1px solid rgba(180, 83, 9, 0.25)" },
    testing: { ...baseStyle, background: "rgba(9, 7, 24, 0.75)", border: "1px solid rgba(194, 65, 12, 0.25)" },
    state: { ...baseStyle, background: "rgba(9, 7, 24, 0.75)", border: "1px solid rgba(15, 118, 110, 0.25)" },
  };

  return colorMap[category] || baseStyle;
};

const initialNodes = [
  // Root Tech Stack Core (The Sun)
  { id: "core", data: { label: "⚛️ TECH SYSTEM" }, position: { x: 900, y: 180 }, style: getNodeStyle("core"), className: "hologram-node-core" },

  // Category Branches (Planets orbiting Core)
  { id: "languages", data: { label: "🔤 Languages" }, position: { x: 600, y: 180 }, style: getNodeStyle("language"), className: "hologram-node category-languages" },
  { id: "frontend", data: { label: "🎨 Frontend" }, position: { x: 750, y: 350 }, style: getNodeStyle("frontend"), className: "hologram-node category-frontend" },
  { id: "backend", data: { label: "🔧 Backend" }, position: { x: 1050, y: 350 }, style: getNodeStyle("backend"), className: "hologram-node category-backend" },
  { id: "devops", data: { label: "⚙️ DevOps" }, position: { x: 1200, y: 180 }, style: getNodeStyle("devops"), className: "hologram-node category-devops" },
  { id: "tools", data: { label: "🛠️ Tools" }, position: { x: 900, y: 10 }, style: getNodeStyle("editor"), className: "hologram-node category-tools" },

  // Languages Moons
  { id: "cpp", data: { label: "⚡ C++" }, position: { x: 0, y: 0 }, style: getNodeStyle("lowlevel"), className: "hologram-node category-languages" },
  { id: "ts", data: { label: "🔷 TypeScript" }, position: { x: 0, y: 0 }, style: getNodeStyle("web"), className: "hologram-node category-languages" },
  { id: "c", data: { label: "🔩 C" }, position: { x: 0, y: 0 }, style: getNodeStyle("lowlevel"), className: "hologram-node category-languages" },
  { id: "js", data: { label: "🟨 JavaScript" }, position: { x: 0, y: 0 }, style: getNodeStyle("web"), className: "hologram-node category-languages" },
  { id: "solidity", data: { label: "⛓️ Solidity" }, position: { x: 0, y: 0 }, style: getNodeStyle("blockchain"), className: "hologram-node category-languages" },

  // Frontend Moons
  { id: "htmlcss", data: { label: "🌐 HTML/CSS" }, position: { x: 0, y: 0 }, style: getNodeStyle("ui"), className: "hologram-node category-frontend" },
  { id: "react", data: { label: "⚛️ React" }, position: { x: 0, y: 0 }, style: getNodeStyle("frontend"), className: "hologram-node category-frontend" },
  { id: "tailwind", data: { label: "🎨 Tailwind" }, position: { x: 0, y: 0 }, style: getNodeStyle("ui"), className: "hologram-node category-frontend" },
  { id: "redux", data: { label: "🌀 Redux" }, position: { x: 0, y: 0 }, style: getNodeStyle("state"), className: "hologram-node category-frontend" },
  { id: "framer", data: { label: "🎬 Framer" }, position: { x: 0, y: 0 }, style: getNodeStyle("animation"), className: "hologram-node category-frontend" },

  // Backend Moons
  { id: "node", data: { label: "🟢 Node.js" }, position: { x: 0, y: 0 }, style: getNodeStyle("backend"), className: "hologram-node category-backend" },
  { id: "express", data: { label: "🚀 Express" }, position: { x: 0, y: 0 }, style: getNodeStyle("backend"), className: "hologram-node category-backend" },
  { id: "next", data: { label: "▲ Next.js" }, position: { x: 0, y: 0 }, style: getNodeStyle("backend"), className: "hologram-node category-backend" },
  { id: "typescript", data: { label: "🔷 TypeScript" }, position: { x: 0, y: 0 }, style: getNodeStyle("web"), className: "hologram-node category-backend" },
  { id: "mongo", data: { label: "🍃 MongoDB" }, position: { x: 0, y: 0 }, style: getNodeStyle("database"), className: "hologram-node category-backend" },
  { id: "supabase", data: { label: "🟢 Supabase" }, position: { x: 0, y: 0 }, style: getNodeStyle("database"), className: "hologram-node category-backend" },
  { id: "firebase", data: { label: "🔥 Firebase" }, position: { x: 0, y: 0 }, style: getNodeStyle("database"), className: "hologram-node category-backend" },
  { id: "mongoatlas", data: { label: "🍃 MongoDB Atlas" }, position: { x: 0, y: 0 }, style: getNodeStyle("database"), className: "hologram-node category-backend" },
  { id: "hardhat", data: { label: "👷 Hardhat" }, position: { x: 0, y: 0 }, style: getNodeStyle("contract"), className: "hologram-node category-backend" },
  { id: "ethers", data: { label: "💠 Ethers.js" }, position: { x: 0, y: 0 }, style: getNodeStyle("contract"), className: "hologram-node category-backend" },

  // DevOps Moons
  { id: "jenkins", data: { label: "🔴 Jenkins" }, position: { x: 0, y: 0 }, style: getNodeStyle("ci"), className: "hologram-node category-devops" },
  { id: "github_actions", data: { label: "⚙️ GitHub Actions" }, position: { x: 0, y: 0 }, style: getNodeStyle("ci"), className: "hologram-node category-devops" },
  { id: "docker", data: { label: "🐳 Docker" }, position: { x: 0, y: 0 }, style: getNodeStyle("devops"), className: "hologram-node category-devops" },
  { id: "kubernetes", data: { label: "☸️ Kubernetes" }, position: { x: 0, y: 0 }, style: getNodeStyle("devops"), className: "hologram-node category-devops" },
  { id: "ansible", data: { label: "🤖 Ansible" }, position: { x: 0, y: 0 }, style: getNodeStyle("devops"), className: "hologram-node category-devops" },
  { id: "terraform", data: { label: "🌍 Terraform" }, position: { x: 0, y: 0 }, style: getNodeStyle("cloud"), className: "hologram-node category-devops" },
  { id: "aws", data: { label: "☁️ AWS" }, position: { x: 0, y: 0 }, style: getNodeStyle("cloud"), className: "hologram-node category-devops" },
  { id: "linux", data: { label: "🐧 Linux/VMs" }, position: { x: 0, y: 0 }, style: getNodeStyle("devops"), className: "hologram-node category-devops" },
  { id: "gitlab", data: { label: "🦊 GitLab" }, position: { x: 0, y: 0 }, style: getNodeStyle("vcs"), className: "hologram-node category-devops" },

  // Tools Moons
  { id: "vscode", data: { label: "📝 VS Code" }, position: { x: 0, y: 0 }, style: getNodeStyle("editor"), className: "hologram-node category-tools" },
  { id: "git", data: { label: "🔧 Git" }, position: { x: 0, y: 0 }, style: getNodeStyle("vcs"), className: "hologram-node category-tools" },
  { id: "github", data: { label: "🐙 GitHub" }, position: { x: 0, y: 0 }, style: getNodeStyle("vcs"), className: "hologram-node category-tools" },
  { id: "postman", data: { label: "📮 Postman" }, position: { x: 0, y: 0 }, style: getNodeStyle("testing"), className: "hologram-node category-tools" },
  { id: "render", data: { label: "☁️ Render" }, position: { x: 0, y: 0 }, style: getNodeStyle("deployment"), className: "hologram-node category-tools" },
];

const initialEdges = [
  // Core connections
  { id: "e1", source: "core", target: "languages", animated: true, style: { stroke: "#0ea5e9", strokeWidth: 2 } },
  { id: "e2", source: "core", target: "frontend", animated: true, style: { stroke: "#10b981", strokeWidth: 2 } },
  { id: "e3", source: "core", target: "backend", animated: true, style: { stroke: "#a78bfa", strokeWidth: 2 } },
  { id: "e3a", source: "core", target: "devops", animated: true, style: { stroke: "#8b5cf6", strokeWidth: 2 } },
  { id: "e4", source: "core", target: "tools", animated: true, style: { stroke: "#059669", strokeWidth: 2 } },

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
  const [isHovered, setIsHovered] = useState(false);

  const anglesRef = useRef({});

  // Initialize randomized angles for orbits
  useEffect(() => {
    const startAngles = {};
    initialNodes.forEach((node) => {
      startAngles[node.id] = Math.random() * Math.PI * 2;
    });
    anglesRef.current = startAngles;
  }, []);

  // Helper function to extract current center coordinates of a category node
  const getCategoryCenter = (catId) => {
    const node = nodes.find((n) => n.id === catId);
    if (!node) return null;
    return {
      x: node.position.x + 70, // offset half node width (140/2)
      y: node.position.y + 21  // offset half node height (42/2)
    };
  };

  // Animate node positions in orbit around their respective cores
  useEffect(() => {
    if (isHovered) return;

    let frameId;
    const animateOrbits = () => {
      const angles = anglesRef.current;
      
      // Update angles
      Object.keys(angles).forEach((id) => {
        const isCat = id === "languages" || id === "frontend" || id === "backend" || id === "devops" || id === "tools";
        const speed = isCat ? 0.0012 : 0.003;
        angles[id] = (angles[id] + speed) % (Math.PI * 2);
      });

      setNodes((prevNodes) => {
        const posMap = {};
        
        // 1. Core Position
        const coreX = 900;
        const coreY = 150;
        posMap["core"] = { x: coreX, y: coreY };

        // 2. Category Nodes Orbiting Core (Radius increased to 450 for spacing)
        const categories = ["languages", "frontend", "backend", "devops", "tools"];
        const catRadius = 450;
        categories.forEach((id, idx) => {
          const angleOffset = (idx / categories.length) * Math.PI * 2;
          const theta = angles[id] + angleOffset;
          posMap[id] = {
            x: coreX + catRadius * Math.cos(theta),
            y: coreY + catRadius * Math.sin(theta) * 0.72 // elliptic squash for perspective depth
          };
        });

        // 3. Sub-Skills Orbiting Categories (Radius increased to 180 for spacing)
        const parentMap = {
          cpp: "languages", ts: "languages", c: "languages", js: "languages", solidity: "languages",
          htmlcss: "frontend", react: "frontend", tailwind: "frontend", redux: "frontend", framer: "frontend",
          node: "backend", express: "backend", next: "backend", typescript: "backend", mongo: "backend",
          supabase: "backend", firebase: "backend", mongoatlas: "backend", hardhat: "backend", ethers: "backend",
          jenkins: "devops", github_actions: "devops", docker: "devops", kubernetes: "devops", ansible: "devops",
          terraform: "devops", aws: "devops", linux: "devops", gitlab: "devops",
          vscode: "tools", git: "tools", github: "tools", postman: "tools", render: "tools"
        };

        const subRadius = 180;
        Object.keys(parentMap).forEach((id) => {
          const parentId = parentMap[id];
          const parentPos = posMap[parentId];
          if (!parentPos) return;

          const siblings = Object.keys(parentMap).filter((k) => parentMap[k] === parentId);
          const idx = siblings.indexOf(id);
          const angleOffset = (idx / siblings.length) * Math.PI * 2;
          const theta = angles[id] + angleOffset;

          posMap[id] = {
            x: parentPos.x + subRadius * Math.cos(theta),
            y: parentPos.y + subRadius * Math.sin(theta) * 0.75
          };
        });

        return prevNodes.map((node) => {
          if (posMap[node.id]) {
            return {
              ...node,
              position: posMap[node.id]
            };
          }
          return node;
        });
      });

      frameId = requestAnimationFrame(animateOrbits);
    };

    frameId = requestAnimationFrame(animateOrbits);
    return () => cancelAnimationFrame(frameId);
  }, [isHovered, setNodes]);

  const onNodeMouseEnter = useCallback(
    (event, node) => {
      setIsHovered(true); // Freeze orbits immediately on node hover
      setEdges((eds) =>
        eds.map((edge) =>
          edge.source === node.id || edge.target === node.id
            ? { ...edge, style: { ...edge.style, stroke: "#22d3ee", strokeWidth: 3, filter: "drop-shadow(0 0 8px #22d3ee)" } }
            : { ...edge, style: { ...edge.style, stroke: "rgba(6,182,212,0.08)", strokeWidth: 1 } }
        )
      );
    },
    [setEdges]
  );

  const onNodeMouseLeave = useCallback(() => {
    // DO NOT set isHovered to false here! 
    // This allows orbits to stay frozen as long as the mouse is moving inside the graph container boundaries.
    setEdges((eds) =>
      eds.map((edge) => {
        let strokeColor = "#818cf8";
        if (edge.id === "e1") strokeColor = "#0ea5e9";
        if (edge.id === "e2") strokeColor = "#10b981";
        if (edge.id === "e3") strokeColor = "#a78bfa";
        if (edge.id === "e3a") strokeColor = "#8b5cf6";
        if (edge.id === "e4") strokeColor = "#059669";
        
        return {
          ...edge,
          style: { stroke: strokeColor, strokeWidth: 2 }
        };
      })
    );
  }, [setEdges]);

  const categories = ["languages", "frontend", "backend", "devops", "tools"];

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "100vw",
        height: "600px",
        minHeight: "400px",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={() => {
        // Enforce freeze state during active pointer movements inside container
        if (!isHovered) setIsHovered(true);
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
      <div className="skill-graph-container style-graph-viewport relative" style={{ width: "100%", height: "100%" }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeMouseEnter={onNodeMouseEnter}
          onNodeMouseLeave={onNodeMouseLeave}
          proOptions={{ hideAttribution: true }}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
          panOnDrag={false}
          panOnScroll={false}
          fitView
        >
          {/* Faint Concentric Orbit Guides matching math coordinates (Center 970, 171) */}
          <svg className="react-flow__custom-svg absolute pointer-events-none" style={{ width: "2400px", height: "1400px", zIndex: -10, overflow: "visible", transform: "translate(0px, 0px)" }}>
            <defs>
              <radialGradient id="coreRadarGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.16)" />
                <stop offset="60%" stopColor="rgba(34, 211, 238, 0.02)" />
                <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
              </radialGradient>
            </defs>
            
            {/* Ambient core glow area */}
            <circle cx="970" cy="171" r="340" fill="url(#coreRadarGlow)" />

            {/* Central core pulsing rings */}
            <circle cx="970" cy="171" r="95" fill="none" stroke="rgba(167, 139, 250, 0.09)" strokeWidth="0.8" strokeDasharray="3, 5" />
            <circle cx="970" cy="171" r="105" fill="none" stroke="rgba(34, 211, 238, 0.06)" strokeWidth="1" strokeDasharray="10, 15" />
            
            {/* Main Category Orbit Ellipse (rx 450, ry 324) */}
            <ellipse cx="970" cy="171" rx="450" ry="324" fill="none" stroke="rgba(167, 139, 250, 0.1)" strokeWidth="1.2" strokeDasharray="6, 8" />

            {/* Shifting Category sub-orbit guides (rx 180, ry 135) */}
            {categories.map((catId) => {
              const center = getCategoryCenter(catId);
              if (!center) return null;
              return (
                <ellipse
                  key={`ring-${catId}`}
                  cx={center.x}
                  cy={center.y}
                  rx="180"
                  ry="135"
                  fill="none"
                  stroke="rgba(6, 182, 212, 0.06)"
                  strokeWidth="0.8"
                  strokeDasharray="4, 6"
                />
              );
            })}
          </svg>

          <Background variant="grid" color="rgba(6,182,212,0.04)" gap={25} size={1} />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}
