import React, { useEffect, useRef } from 'react';

export default function KineticGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const spacing = 50; // Distance between points
    let points: Point[] = [];
    let cols = Math.floor(width / spacing) + 2;
    let rows = Math.floor(height / spacing) + 2;

    class Point {
      ox: number;
      oy: number;
      x: number;
      y: number;
      vx: number;
      vy: number;

      constructor(x: number, y: number) {
        this.ox = x;
        this.oy = y;
        this.x = x;
        this.y = y;
        this.vx = 0;
        this.vy = 0;
      }

      update(mouseX: number, mouseY: number) {
        // Calculate distance to mouse
        const dx = mouseX - this.ox;
        const dy = mouseY - this.oy;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Magnetic effect radius
        const radius = 200;
        
        let targetX = this.ox;
        let targetY = this.oy;

        if (dist < radius) {
          // Pull towards mouse (gravity well)
          const force = (radius - dist) / radius; // 0 to 1
          targetX = this.ox + dx * force * 0.4;
          targetY = this.oy + dy * force * 0.4;
        }

        // Spring physics to move to target
        const ax = (targetX - this.x) * 0.15; // Spring stiffness
        const ay = (targetY - this.y) * 0.15;

        this.vx += ax;
        this.vy += ay;

        // Damping (friction)
        this.vx *= 0.8;
        this.vy *= 0.8;

        this.x += this.vx;
        this.y += this.vy;
      }
    }

    const initGrid = () => {
      points = [];
      cols = Math.floor(width / spacing) + 2;
      rows = Math.floor(height / spacing) + 2;
      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          points.push(new Point(j * spacing, i * spacing));
        }
      }
    };

    initGrid();

    let mouseX = -1000;
    let mouseY = -1000;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    const onMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseout', onMouseLeave);

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initGrid();
    };
    window.addEventListener('resize', onResize);

    let animationFrame: number;
    let cachedTheme = '';
    let gridColor = 'rgba(255, 255, 255, 0.05)';
    let dotColor = 'rgba(255, 255, 255, 0.1)';
    let r = '59', g = '130', b = '246';

    const render = () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      if (currentTheme !== cachedTheme) {
         const style = getComputedStyle(document.documentElement);
         gridColor = style.getPropertyValue('--kinetic-grid-color').trim() || gridColor;
         dotColor = style.getPropertyValue('--kinetic-dot-color').trim() || dotColor;
         r = style.getPropertyValue('--kinetic-glow-r').trim() || r;
         g = style.getPropertyValue('--kinetic-glow-g').trim() || g;
         b = style.getPropertyValue('--kinetic-glow-b').trim() || b;
         cachedTheme = currentTheme;
      }

      ctx.clearRect(0, 0, width, height);

      // Update points
      for (const p of points) {
        p.update(mouseX, mouseY);
      }

      // Draw grid lines
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;

      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          const index = i * cols + j;
          const p = points[index];

          // Draw right connection
          if (j < cols - 1) {
            const right = points[index + 1];
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(right.x, right.y);
            ctx.stroke();
          }

          // Draw bottom connection
          if (i < rows - 1) {
            const bottom = points[index + cols];
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(bottom.x, bottom.y);
            ctx.stroke();
          }
        }
      }

      // Draw glowing dots at intersections near mouse
      for (const p of points) {
        const dist = Math.sqrt((mouseX - p.x)**2 + (mouseY - p.y)**2);
        if (dist < 200) {
          const alpha = 1 - dist / 200;
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
            ctx.fillStyle = dotColor;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 1, 0, Math.PI * 2);
            ctx.fill();
        }
      }

      animationFrame = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseout', onMouseLeave);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-colors duration-300"
      style={{ background: 'transparent' }}
    />
  );
}
