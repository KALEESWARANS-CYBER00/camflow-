import React, { useEffect, useRef } from 'react';

interface LiquidEtherProps {
  color1?: string;
  color2?: string;
  color3?: string;
  speed?: number;
}

export const LiquidEtherBackground: React.FC<LiquidEtherProps> = ({
  color1 = '#03071E',
  color2 = '#6A040F',
  color3 = '#F48C06',
  speed = 0.008,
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
    let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const resize = () => {
      if (canvas.parentElement) {
        width = canvas.parentElement.clientWidth;
        height = canvas.parentElement.clientHeight;
        canvas.width = width;
        canvas.height = height;
        mouse.x = width / 2;
        mouse.y = height / 2;
        mouse.targetX = width / 2;
        mouse.targetY = height / 2;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
    };

    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', handleMouseMove);
    resize();

    let t = 0;

    const render = () => {
      t += speed;

      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Base Void
      ctx.fillStyle = '#03071E';
      ctx.fillRect(0, 0, width, height);

      // Morphing Liquid Ether Blob 1
      const grad1 = ctx.createRadialGradient(
        width * 0.3 + Math.sin(t * 1.2) * 120 + (mouse.x - width / 2) * 0.1,
        height * 0.4 + Math.cos(t * 0.9) * 100 + (mouse.y - height / 2) * 0.1,
        20,
        width * 0.3,
        height * 0.4,
        Math.max(width, height) * 0.65
      );
      grad1.addColorStop(0, 'rgba(244, 140, 6, 0.35)');
      grad1.addColorStop(0.5, 'rgba(157, 2, 8, 0.2)');
      grad1.addColorStop(1, 'rgba(3, 7, 30, 0)');

      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      // Liquid Morphing Waves Ether 2
      const grad2 = ctx.createRadialGradient(
        width * 0.7 + Math.cos(t * 1.5) * 140 - (mouse.x - width / 2) * 0.15,
        height * 0.6 + Math.sin(t * 1.1) * 110 - (mouse.y - height / 2) * 0.15,
        30,
        width * 0.7,
        height * 0.6,
        Math.max(width, height) * 0.7
      );
      grad2.addColorStop(0, 'rgba(255, 186, 8, 0.28)');
      grad2.addColorStop(0.45, 'rgba(220, 47, 2, 0.15)');
      grad2.addColorStop(1, 'rgba(3, 7, 30, 0)');

      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // Ethereal Interactive Mouse Ripple
      const mouseGrad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 180);
      mouseGrad.addColorStop(0, 'rgba(250, 163, 7, 0.25)');
      mouseGrad.addColorStop(0.6, 'rgba(232, 93, 4, 0.08)');
      mouseGrad.addColorStop(1, 'transparent');

      ctx.fillStyle = mouseGrad;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 180, 0, Math.PI * 2);
      ctx.fill();

      // Liquid Ether Distortion Lines
      ctx.strokeStyle = 'rgba(255, 186, 8, 0.06)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        for (let x = 0; x < width; x += 10) {
          const y =
            height * (0.3 + i * 0.12) +
            Math.sin(x * 0.006 + t * 2 + i) * 35 +
            Math.cos(x * 0.003 - t + i * 0.5) * 20;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, [speed]);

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
