import React, { useEffect, useRef } from "react";

const SpaceParticles = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particles
    const particles = [];
    const maxParticles = 90;
    const connectionDist = 110;
    const mouseConnectionDist = 160;

    // Background Starfield (Galaxy Rotation)
    const bgStars = [];
    const maxBgStars = 150;
    let hudAngle = 0;

    // Mouse states
    let mouse = { x: null, y: null, active: false };
    const trail = [];
    const maxTrailLength = 8;
    let lastMouseX = null;
    let lastMouseY = null;
    let mouseSpeed = 0;
    let spotlightRadius = 250;

    let scrollY = 0;
    let warpActive = false;
    let warpSpeed = 1.0;
    let targetWarpSpeed = 1.0;

    const colors = [
      "rgba(6, 182, 212, 0.5)",  // soft cyan
      "rgba(167, 139, 250, 0.5)", // soft purple
      "rgba(244, 114, 182, 0.4)"  // soft pink
    ];

    const codeSnippets = [
      "const future = build();",
      "while(alive){ create(); }",
      "npm run dev",
      "git commit -m 'cosmic'",
      "useState(true)",
      "01011010",
      "npm install",
      "socket.emit('message')",
      "sys.boot()",
      "const [warp, setWarp] = useState();",
      "0100101"
    ];

    // Initialize background stars
    for (let i = 0; i < maxBgStars; i++) {
      bgStars.push({
        radius: Math.random() * Math.min(width, height) * 0.8,
        angle: Math.random() * Math.PI * 2,
        size: Math.random() * 0.8 + 0.3,
        alpha: Math.random() * 0.3 + 0.1,
        color: Math.random() < 0.5 ? "rgba(34, 211, 238, " : "rgba(167, 139, 250, "
      });
    }

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        
        this.baseVx = (Math.random() - 0.5) * 0.35;
        this.baseVy = (Math.random() - 0.5) * 0.35;
        this.vx = this.baseVx;
        this.vy = this.baseVy;
        
        this.warpVx = 0;
        this.warpVy = 0;
        
        this.radius = Math.random() * 2 + 0.8;
        this.color = colors[Math.floor(Math.random() * colors.length)];

        // 8% chance to be floating code
        this.type = Math.random() < 0.08 ? "code" : "dot";
        if (this.type === "code") {
          this.text = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
          this.radius = 0; // Don't draw point circle
        }
      }

      update() {
        // Subtle gravitational pull toward cursor
        if (mouse.active && mouse.x !== null && !warpActive) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 220) {
            const force = (220 - dist) * 0.00015;
            this.x -= dx * force;
            this.y -= dy * force;
          }
        }

        if (warpActive) {
          const dx = this.x - width / 2;
          const dy = this.y - height / 2;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          
          this.warpVx = (dx / dist) * 3.5;
          this.warpVy = (dy / dist) * 3.5;
          
          this.x += this.warpVx * warpSpeed;
          this.y += this.warpVy * warpSpeed;
        } else {
          this.x += this.vx * warpSpeed;
          this.y += this.vy * warpSpeed;
        }

        if (this.x < -150 || this.x > width + 150 || this.y < -50 || this.y > height + 50) {
          if (warpActive) {
            this.x = width / 2 + (Math.random() - 0.5) * 40;
            this.y = height / 2 + (Math.random() - 0.5) * 40;
          } else {
            this.reset();
          }
        }
      }

      draw() {
        const alpha = warpActive ? 0.35 : 0.65;

        ctx.beginPath();
        if (this.type === "code") {
          if (warpActive && warpSpeed > 5) return;
          
          ctx.fillStyle = `rgba(167, 139, 250, ${alpha * 0.12})`; // soft purple code glow
          ctx.font = "8.5px monospace";
          ctx.fillText(this.text, this.x, this.y);
        } else {
          if (warpActive && warpSpeed > 4) {
            const trailX = this.x - this.warpVx * warpSpeed * 0.6;
            const trailY = this.y - this.warpVy * warpSpeed * 0.6;
            
            ctx.strokeStyle = this.color;
            ctx.lineWidth = Math.min(1.8, warpSpeed / 12);
            ctx.moveTo(trailX, trailY);
            ctx.lineTo(this.x, this.y);
            ctx.stroke();
          } else {
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
          }
        }
      }
    }

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }

    // Nebula fog clouds
    const nebulas = [
      { cx: 0.25, cy: 0.3, r: 380, color: "rgba(124, 58, 237, 0.03)", angle: 0, speed: 0.0012 },
      { cx: 0.75, cy: 0.6, r: 420, color: "rgba(6, 182, 212, 0.025)", angle: Math.PI, speed: 0.0008 },
      { cx: 0.5, cy: 0.45, r: 320, color: "rgba(244, 114, 182, 0.018)", angle: Math.PI / 2, speed: 0.001 }
    ];

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      // Mouse Trail History
      trail.push({ x: e.clientX, y: e.clientY });
      if (trail.length > maxTrailLength) trail.shift();

      // Mouse Speed Tracking
      if (lastMouseX !== null && lastMouseY !== null) {
        const dx = e.clientX - lastMouseX;
        const dy = e.clientY - lastMouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        mouseSpeed = Math.min(dist, 90); // cap velocity
      }
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      trail.length = 0;
      lastMouseX = null;
      lastMouseY = null;
      mouseSpeed = 0;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("scroll", handleScroll);

    const startWarp = () => {
      warpActive = true;
      targetWarpSpeed = 22.0;
    };

    const stopWarp = () => {
      warpActive = false;
      targetWarpSpeed = 1.0;
    };

    window.addEventListener("warp-start", startWarp);
    window.addEventListener("warp-end", stopWarp);

    const drawGrid = () => {
      if (warpActive && warpSpeed > 5) return;
      ctx.strokeStyle = "rgba(6, 182, 212, 0.015)";
      ctx.lineWidth = 0.5;
      
      const gridSpacing = 85;
      const offset = (scrollY * 0.08) % gridSpacing;

      // Vertical lines
      for (let x = 0; x < width; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = -offset; y < height; y += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    };

    const drawBgStars = () => {
      if (warpActive && warpSpeed > 5) return;

      const centerX = width / 2;
      const centerY = height / 2;
      
      bgStars.forEach((star) => {
        // Slow circular orbit rotation
        star.angle += 0.00018;

        const x = centerX + star.radius * Math.cos(star.angle);
        const y = centerY + star.radius * Math.sin(star.angle) - scrollY * 0.04;

        if (x > 0 && x < width && y > 0 && y < height) {
          ctx.beginPath();
          ctx.arc(x, y, star.size, 0, Math.PI * 2);
          ctx.fillStyle = `${star.color}${star.alpha})`;
          ctx.fill();
        }
      });
    };

    const drawNebulas = () => {
      if (warpActive && warpSpeed > 5) return;

      nebulas.forEach((neb) => {
        neb.angle += neb.speed;

        const driftX = Math.cos(neb.angle) * 35;
        const driftY = Math.sin(neb.angle) * 35;
        const x = width * neb.cx + driftX;
        const y = height * neb.cy + driftY - scrollY * 0.08;

        const grad = ctx.createRadialGradient(x, y, 0, x, y, neb.r);
        grad.addColorStop(0, neb.color);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.beginPath();
        ctx.arc(x, y, neb.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      });
    };

    const drawHUD = () => {
      if (warpActive && warpSpeed > 5) return;

      const centerX = width / 2;
      const centerY = height / 2 - scrollY * 0.03;

      hudAngle += 0.0006;

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(hudAngle);

      // Radar Dash circle 1
      ctx.strokeStyle = "rgba(167, 139, 250, 0.03)";
      ctx.lineWidth = 0.6;
      ctx.setLineDash([6, 20]);
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(width, height) * 0.4, 0, Math.PI * 2);
      ctx.stroke();

      // Radar Dash circle 2
      ctx.strokeStyle = "rgba(6, 182, 212, 0.02)";
      ctx.setLineDash([40, 60]);
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(width, height) * 0.28, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();
    };

    const drawEnergyTrail = () => {
      if (!mouse.active || trail.length < 2 || warpActive) return;

      ctx.beginPath();
      ctx.moveTo(trail[0].x, trail[0].y);
      for (let i = 1; i < trail.length; i++) {
        ctx.lineTo(trail[i].x, trail[i].y);
      }

      ctx.strokeStyle = "rgba(6, 182, 212, 0.12)";
      ctx.lineWidth = 1.6;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();
    };

    const drawConnections = () => {
      if (warpActive && warpSpeed > 5) return;

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        if (p1.type === "code") continue;

        if (mouse.active && mouse.x !== null) {
          const dx = p1.x - mouse.x;
          const dy = p1.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouseConnectionDist) {
            const alpha = (1 - dist / mouseConnectionDist) * 0.24;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          if (p2.type === "code") continue;

          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.12;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(167, 139, 250, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
    };

    const drawSpotlight = () => {
      if (warpActive && warpSpeed > 5) return;
      if (!mouse.active || mouse.x === null) return;

      // Spotlight size increases with mouse speed/velocity
      const targetRadius = 240 + mouseSpeed * 1.5;
      spotlightRadius += (targetRadius - spotlightRadius) * 0.1;

      const spotlight = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        0,
        mouse.x,
        mouse.y,
        spotlightRadius
      );
      spotlight.addColorStop(0, "rgba(124, 58, 237, 0.085)");
      spotlight.addColorStop(0.5, "rgba(6, 182, 212, 0.035)");
      spotlight.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, spotlightRadius, 0, Math.PI * 2);
      ctx.fillStyle = spotlight;
      ctx.fill();
    };

    const drawPlanets = () => {
      // 1. Purple Gas Giant (Top Right Sector)
      // Removed from background SpaceParticles since we are rendering a dedicated
      // interactive canvas HeroPlanet component directly inside the Hero.jsx layout,
      // avoiding duplicate planets and maintaining proper DOM positioning.
      
      // 2. Cyan Blue Moon (Bottom Left Sector) - preserved for atmospheric depth
      const mxOffset = mouse.active && mouse.x !== null ? (mouse.x - width / 2) * 0.025 : 0;
      const myOffset = mouse.active && mouse.y !== null ? (mouse.y - height / 2) * 0.025 : 0;
      
      const p2X = width * 0.12 + mxOffset * 0.5;
      const p2Y = height * 0.78 - scrollY * 0.05 + myOffset * 0.5;
      const p2Radius = 38;

      if (p2Y > -100 && p2Y < height + 100) {
        const grad2 = ctx.createRadialGradient(
          p2X - p2Radius * 0.25,
          p2Y - p2Radius * 0.25,
          5,
          p2X,
          p2Y,
          p2Radius
        );
        grad2.addColorStop(0, "#22d3ee");
        grad2.addColorStop(0.4, "#0891b2");
        grad2.addColorStop(0.8, "#0f172a");
        grad2.addColorStop(1, "#020617");

        ctx.beginPath();
        ctx.arc(p2X, p2Y, p2Radius, 0, Math.PI * 2);
        ctx.fillStyle = grad2;
        ctx.shadowBlur = 30;
        ctx.shadowColor = "rgba(6, 182, 212, 0.15)";
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    };

    const animate = () => {
      ctx.fillStyle = "rgba(3, 1, 11, 0.38)";
      ctx.fillRect(0, 0, width, height);

      // Decelerate mouse speed
      mouseSpeed *= 0.95;

      warpSpeed += (targetWarpSpeed - warpSpeed) * 0.08;

      drawNebulas();
      drawGrid();
      drawBgStars();
      drawHUD();
      drawPlanets();
      drawEnergyTrail();
      drawSpotlight();

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      drawConnections();

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("warp-start", startWarp);
      window.removeEventListener("warp-end", stopWarp);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ background: "#03010b" }}
    />
  );
};

export default SpaceParticles;
