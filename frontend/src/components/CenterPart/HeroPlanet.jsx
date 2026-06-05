import React, { useEffect, useRef } from "react";

const HeroPlanet = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const size = 260;
    canvas.width = size;
    canvas.height = size;

    const centerX = size / 2;
    const centerY = size / 2;
    const radius = 55;
    const ringAngle = -Math.PI / 10; // Tilted angle of the ring

    let xOffset = 0;
    let shipAngle = 0;
    const shipTrail = [];
    const maxShipTrail = 10;

    // Mouse parallax offsets
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    // Keplerian orbital dust particles around the planet
    const dustParticles = [];
    const maxDust = 16;
    for (let i = 0; i < maxDust; i++) {
      dustParticles.push({
        angle: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.012,
        rx: radius * (1.3 + Math.random() * 0.8),
        ry: radius * (0.22 + Math.random() * 0.18),
        size: Math.random() * 1.5 + 0.5,
        color: Math.random() < 0.6 ? "rgba(167, 139, 250, " : "rgba(34, 211, 238, "
      });
    }

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      
      // Target offsets for subtle parallax
      targetX = x * 0.04;
      targetY = y * 0.04;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const drawSpaceship = (px, py, angle, isBehind) => {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(angle + Math.PI / 2);

      // Spaceship triangle shape
      ctx.beginPath();
      ctx.moveTo(0, -5);
      ctx.lineTo(-4, 4);
      ctx.lineTo(4, 4);
      ctx.closePath();
      ctx.fillStyle = isBehind ? "rgba(34, 211, 238, 0.4)" : "#22d3ee";
      ctx.fill();

      // Thruster engine glow
      ctx.beginPath();
      ctx.arc(0, 5, 2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(244, 114, 182, 0.8)";
      ctx.fill();

      ctx.restore();
    };

    const drawSpaceshipTrail = (isBehind) => {
      if (shipTrail.length < 2) return;

      ctx.beginPath();
      ctx.moveTo(shipTrail[0].x, shipTrail[0].y);
      for (let i = 1; i < shipTrail.length; i++) {
        ctx.lineTo(shipTrail[i].x, shipTrail[i].y);
      }

      ctx.strokeStyle = isBehind ? "rgba(34, 211, 238, 0.12)" : "rgba(34, 211, 238, 0.35)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    };

    const animate = () => {
      ctx.clearRect(0, 0, size, size);

      // Smooth mouse parallax interpolation
      mouseX += (targetX - mouseX) * 0.08;
      mouseY += (targetY - mouseY) * 0.08;

      const pxX = centerX + mouseX;
      const pxY = centerY + mouseY;

      xOffset = (xOffset + 0.22) % size;
      shipAngle = (shipAngle + 0.008) % (Math.PI * 2);

      // Calculate spaceship coordinate positions
      const rawShipX = radius * 2.1 * Math.cos(shipAngle);
      const rawShipY = radius * 0.42 * Math.sin(shipAngle);
      
      // Rotate spaceship coordinates by ring tilt angle
      const shipX = pxX + (rawShipX * Math.cos(ringAngle) - rawShipY * Math.sin(ringAngle));
      const shipY = pxY + (rawShipX * Math.sin(ringAngle) + rawShipY * Math.cos(ringAngle));

      const shipIsBehind = Math.sin(shipAngle) < 0;

      // Update spaceship trail coordinates
      shipTrail.push({ x: shipX, y: shipY });
      if (shipTrail.length > maxShipTrail) shipTrail.shift();

      // ==========================================
      // 1. DRAW BACK HALF (Rings, Dust, Spaceship)
      // ==========================================
      ctx.save();
      ctx.translate(pxX, pxY);
      ctx.rotate(ringAngle);

      // Back half of tilted orbit ring
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.85, radius * 0.35, 0, Math.PI, 2 * Math.PI);
      ctx.strokeStyle = "rgba(167, 139, 250, 0.12)";
      ctx.lineWidth = 12;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.85, radius * 0.35, 0, Math.PI, 2 * Math.PI);
      ctx.strokeStyle = "rgba(244, 114, 182, 0.08)";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Orbiting dust behind planet
      dustParticles.forEach((p) => {
        p.angle += p.speed;
        const isBehind = Math.sin(p.angle) < 0;
        if (isBehind) {
          const dx = p.rx * Math.cos(p.angle);
          const dy = p.ry * Math.sin(p.angle);
          ctx.beginPath();
          ctx.arc(dx, dy, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}0.3)`;
          ctx.fill();
        }
      });

      ctx.restore();

      // Spaceship behind planet
      if (shipIsBehind) {
        drawSpaceshipTrail(true);
        drawSpaceship(shipX, shipY, shipAngle + ringAngle, true);
      }

      // ==========================================
      // 2. DRAW PLANET BODY & ATMOSPHERIC GLOW
      // ==========================================
      
      // Atmospheric outer glow
      const glowGrad = ctx.createRadialGradient(pxX, pxY, radius - 4, pxX, pxY, radius + 25);
      glowGrad.addColorStop(0, "rgba(167, 139, 250, 0.35)");
      glowGrad.addColorStop(0.3, "rgba(139, 92, 246, 0.15)");
      glowGrad.addColorStop(0.7, "rgba(6, 182, 212, 0.04)");
      glowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      
      ctx.beginPath();
      ctx.arc(pxX, pxY, radius + 25, 0, Math.PI * 2);
      ctx.fillStyle = glowGrad;
      ctx.fill();

      // Draw planet surface textures clipped to planet sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(pxX, pxY, radius, 0, Math.PI * 2);
      ctx.clip();

      // Deep space purple base sphere fill
      ctx.fillStyle = "#12082b";
      ctx.fillRect(pxX - radius - 5, pxY - radius - 5, radius * 2 + 10, radius * 2 + 10);

      // Gas giant rotating cloud bands
      const bandColors = ["#8b5cf6", "#7c3aed", "#d946ef", "#6366f1", "#4f46e5", "#c084fc"];
      ctx.globalAlpha = 0.55;

      for (let i = 0; i < 7; i++) {
        const y = pxY - radius + (i * 17);
        const bandHeight = 13;
        const scrollX = (xOffset * (1.1 + (i % 2) * 0.25)) % (radius * 3);

        ctx.fillStyle = bandColors[i % bandColors.length];

        ctx.beginPath();
        for (let x = pxX - radius - 20; x <= pxX + radius + 20; x += 6) {
          const waveY = y + Math.sin((x + scrollX) * 0.04) * 3.5;
          if (x === pxX - radius - 20) {
            ctx.moveTo(x, waveY);
          } else {
            ctx.lineTo(x, waveY);
          }
        }
        ctx.lineTo(pxX + radius + 20, y + bandHeight);
        ctx.lineTo(pxX - radius - 20, y + bandHeight);
        ctx.closePath();
        ctx.fill();
      }

      // White cloud highlights
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = "#ffffff";
      for (let i = 0; i < 3; i++) {
        const y = pxY - radius + 15 + (i * 32);
        const scrollX = (xOffset * 0.7) % (radius * 4);
        ctx.beginPath();
        ctx.arc(pxX - radius * 1.5 + scrollX, y, 10, 0, Math.PI * 2);
        ctx.arc(pxX - radius * 1.5 + scrollX + 12, y, 13, 0, Math.PI * 2);
        ctx.arc(pxX - radius * 1.5 + scrollX + 25, y, 9, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3D Directional crescent lighting/shading overlay
      ctx.globalAlpha = 1.0;
      const shadeGrad = ctx.createRadialGradient(
        pxX - radius * 0.32,
        pxY - radius * 0.32,
        6,
        pxX,
        pxY,
        radius
      );
      shadeGrad.addColorStop(0, "rgba(255, 255, 255, 0.18)");
      shadeGrad.addColorStop(0.4, "rgba(0, 0, 0, 0.0)");
      shadeGrad.addColorStop(0.85, "rgba(0, 0, 0, 0.8)");
      shadeGrad.addColorStop(1, "rgba(0, 0, 0, 0.98)");

      ctx.fillStyle = shadeGrad;
      ctx.beginPath();
      ctx.arc(pxX, pxY, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // ==========================================
      // 3. DRAW FRONT HALF (Rings, Dust, Spaceship)
      // ==========================================

      // Spaceship in front of planet
      if (!shipIsBehind) {
        drawSpaceshipTrail(false);
        drawSpaceship(shipX, shipY, shipAngle + ringAngle, false);
      }

      ctx.save();
      ctx.translate(pxX, pxY);
      ctx.rotate(ringAngle);

      // Front half of tilted orbit ring
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.85, radius * 0.35, 0, 0, Math.PI);
      ctx.strokeStyle = "rgba(167, 139, 250, 0.35)";
      ctx.lineWidth = 12;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.85, radius * 0.35, 0, 0, Math.PI);
      ctx.strokeStyle = "rgba(244, 114, 182, 0.22)";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Orbiting dust in front of planet
      dustParticles.forEach((p) => {
        const isFront = Math.sin(p.angle) >= 0;
        if (isFront) {
          const dx = p.rx * Math.cos(p.angle);
          const dy = p.ry * Math.sin(p.angle);
          ctx.beginPath();
          ctx.arc(dx, dy, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}0.75)`;
          ctx.fill();
        }
      });

      ctx.restore();

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-[260px] h-[260px] cursor-default filter drop-shadow-[0_0_15px_rgba(167,139,250,0.15)]"
    />
  );
};

export default HeroPlanet;
