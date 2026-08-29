import React, { useEffect, useRef } from 'react';

interface AcidSquaresProps {
  squareSize?: number;
  gridColor?: string;
  glowColor?: string;
}

export const AcidSquaresBackground: React.FC<AcidSquaresProps> = ({
  squareSize = 40,
  gridColor = 'rgba(255, 255, 255, 0.04)',
  glowColor = '#FAA307',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = 0;
    let height = 0;
    let mouse = { x: -1000, y: -1000 };

    const resize = () => {
      if (canvas.parentElement) {
        width = canvas.parentElement.clientWidth;
        height = canvas.parentElement.clientHeight;
        canvas.width = width;
        canvas.height = height;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    resize();

    let step = 0;

    const render = () => {
      step += 0.02;

      // Dark Midnight Base
      ctx.fillStyle = '#03071E';
      ctx.fillRect(0, 0, width, height);

      const cols = Math.ceil(width / squareSize);
      const rows = Math.ceil(height / squareSize);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * squareSize;
          const y = r * squareSize;

          // Proximity to cursor
          const centerX = x + squareSize / 2;
          const centerY = y + squareSize / 2;
          const dx = mouse.x - centerX;
          const dy = mouse.y - centerY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Acid pulse pattern based on grid position and time
          const pulse = Math.sin(c * 0.3 + r * 0.3 + step) * 0.5 + 0.5;

          // Default grid border
          ctx.strokeStyle = gridColor;
          ctx.lineWidth = 1;
          ctx.strokeRect(x, y, squareSize, squareSize);

          // Acid glowing squares on mouse hover or periodic pulse
          if (dist < 140) {
            const intensity = (1 - dist / 140) * 0.45;
            ctx.fillStyle = `rgba(250, 163, 7, ${intensity})`;
            ctx.fillRect(x + 2, y + 2, squareSize - 4, squareSize - 4);

            ctx.strokeStyle = 'rgba(255, 186, 8, 0.6)';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(x, y, squareSize, squareSize);
          } else if ((r + c) % 7 === 0 && pulse > 0.85) {
            const acidAlpha = (pulse - 0.85) * 1.5;
            ctx.fillStyle = `rgba(232, 93, 4, ${acidAlpha * 0.25})`;
            ctx.fillRect(x + 2, y + 2, squareSize - 4, squareSize - 4);
          }
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationId);
    };
  }, [squareSize, gridColor, glowColor]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'auto',
      }}
    />
  );
};
