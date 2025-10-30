import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Crosshair, Zap, Target } from 'lucide-react';

const GameCanvas = ({ onScoreUpdate, onGameOver, level, onLevelComplete }) => {
  const canvasRef = useRef(null);
  const [gameState, setGameState] = useState('aiming');
  const [score, setScore] = useState(0);
  const [shotsRemaining, setShotsRemaining] = useState(10);
  const [islands, setIslands] = useState([]);
  const [projectiles, setProjectiles] = useState([]);
  const [cannon, setCannon] = useState({ x: 100, y: 400, angle: -45 });
  const [dragStart, setDragStart] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [combo, setCombo] = useState(0);
  const [particles, setParticles] = useState([]);
  const animationFrameRef = useRef(null);

  // Initialize islands for the level
  useEffect(() => {
    const islandCount = 5 + level * 2;
    const newIslands = [];
    for (let i = 0; i < islandCount; i++) {
      newIslands.push({
        id: i,
        x: 300 + Math.random() * 600,
        y: 250 + Math.random() * 250,
        radius: 20 + Math.random() * 20,
        points: Math.floor(10 + Math.random() * 40),
        speedX: (Math.random() - 0.5) * (1 + level * 0.3),
        speedY: (Math.random() - 0.5) * 0.5,
        hit: false,
        color: `hsl(${Math.random() * 60 + 150}, 70%, 50%)`
      });
    }
    setIslands(newIslands);
    setScore(0);
    setShotsRemaining(10);
    setGameState('aiming');
  }, [level]);

  // Game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    const animate = () => {
      // Clear canvas
      ctx.fillStyle = '#0d9488';
      ctx.fillRect(0, 0, width, height);

      // Draw ocean waves
      const time = Date.now() / 1000;
      ctx.fillStyle = '#14b8a6';
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 10) {
        const y = height - 100 + Math.sin(x * 0.02 + time * 2) * 10;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.fill();

      // Draw islands
      islands.forEach((island) => {
        if (island.hit) return;

        // Update island position
        island.x += island.speedX;
        island.y += island.speedY;

        // Bounce off edges
        if (island.x < 200 || island.x > width - 50) island.speedX *= -1;
        if (island.y < 200 || island.y > height - 150) island.speedY *= -1;

        // Draw island
        ctx.fillStyle = island.color;
        ctx.beginPath();
        ctx.arc(island.x, island.y, island.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#065f46';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Draw points text
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(island.points, island.x, island.y + 5);
      });

      // Draw cannon
      ctx.save();
      ctx.translate(cannon.x, cannon.y);
      ctx.rotate((cannon.angle * Math.PI) / 180);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(0, -10, 50, 20);
      ctx.fillStyle = '#92400e';
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Draw trajectory line when aiming
      if (gameState === 'aiming' && dragStart) {
        ctx.strokeStyle = 'rgba(249, 115, 22, 0.5)';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(cannon.x, cannon.y);
        const dx = mousePos.x - cannon.x;
        const dy = mousePos.y - cannon.y;
        const length = Math.sqrt(dx * dx + dy * dy);
        const steps = 20;
        for (let i = 1; i <= steps; i++) {
          const t = (i / steps) * 2;
          const x = cannon.x + (dx / length) * 200 * t;
          const y = cannon.y + (dy / length) * 200 * t + 0.5 * 300 * t * t;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Update and draw projectiles
      projectiles.forEach((proj, index) => {
        proj.vx += 0;
        proj.vy += 0.5; // gravity
        proj.x += proj.vx;
        proj.y += proj.vy;
        proj.life--;

        // Draw projectile
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ea580c';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Check collisions
        islands.forEach((island) => {
          if (island.hit) return;
          const dist = Math.sqrt(
            (proj.x - island.x) ** 2 + (proj.y - island.y) ** 2
          );
          if (dist < island.radius + 8) {
            island.hit = true;
            const newScore = score + island.points * (combo + 1);
            setScore(newScore);
            onScoreUpdate(newScore);
            setCombo(prev => prev + 1);

            // Create explosion particles
            const newParticles = [];
            for (let i = 0; i < 15; i++) {
              newParticles.push({
                x: island.x,
                y: island.y,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10,
                life: 30,
                color: island.color
              });
            }
            setParticles(prev => [...prev, ...newParticles]);
            proj.life = 0;
          }
        });

        // Remove dead projectiles
        if (proj.life <= 0 || proj.y > height) {
          projectiles.splice(index, 1);
          if (projectiles.length === 0) {
            setGameState('aiming');
            setCombo(0);
          }
        }
      });

      // Update and draw particles
      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.3;
        particle.life--;

        ctx.fillStyle = particle.color;
        ctx.globalAlpha = particle.life / 30;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        if (particle.life <= 0) {
          particles.splice(index, 1);
        }
      });

      // Check level completion
      const activeIslands = islands.filter(i => !i.hit).length;
      if (islands.length > 0 && activeIslands === 0 && projectiles.length === 0 && gameState === 'aiming') {
        onLevelComplete(score);
        return;
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [islands, projectiles, particles, cannon, gameState, dragStart, mousePos, score, combo, level, onScoreUpdate, onLevelComplete]);

  const handleMouseDown = useCallback((e) => {
    if (gameState !== 'aiming' || shotsRemaining <= 0) return;
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    setDragStart({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, [gameState, shotsRemaining]);

  const handleMouseMove = useCallback((e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });

    if (dragStart) {
      const dx = x - cannon.x;
      const dy = y - cannon.y;
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      setCannon(prev => ({ ...prev, angle }));
    }
  }, [dragStart, cannon.x, cannon.y]);

  const handleMouseUp = useCallback((e) => {
    if (!dragStart || gameState !== 'aiming') return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const dx = x - cannon.x;
    const dy = y - cannon.y;
    const power = Math.min(Math.sqrt(dx * dx + dy * dy) / 10, 20);

    const newProjectile = {
      x: cannon.x,
      y: cannon.y,
      vx: (dx / Math.sqrt(dx * dx + dy * dy)) * power,
      vy: (dy / Math.sqrt(dx * dx + dy * dy)) * power,
      life: 200
    };

    setProjectiles([newProjectile]);
    setGameState('firing');
    setDragStart(null);
    setShotsRemaining(prev => {
      const newShots = prev - 1;
      if (newShots === 0) {
        setTimeout(() => onGameOver(score), 2000);
      }
      return newShots;
    });
  }, [dragStart, cannon, gameState, score, onGameOver]);

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        width={1000}
        height={600}
        className="border-4 border-teal-700 rounded-lg shadow-2xl cursor-crosshair"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      />
      <div className="absolute top-4 left-4 bg-black/70 text-white px-6 py-3 rounded-lg backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-orange-400" />
            <span className="font-bold text-xl">{score}</span>
          </div>
          <div className="flex items-center gap-2">
            <Crosshair className="w-5 h-5 text-blue-400" />
            <span className="font-bold text-xl">{shotsRemaining}</span>
          </div>
          {combo > 0 && (
            <div className="flex items-center gap-2 animate-pulse">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span className="font-bold text-xl text-yellow-400">x{combo + 1}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameCanvas;