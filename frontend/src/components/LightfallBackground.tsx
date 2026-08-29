import React, { useEffect, useRef } from 'react';

interface LightfallStream {
  x: number;
  y: number;
  speed: number;
  length: number;
  width: number;
  alpha: number;
  color: string;
}

export const LightfallBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = 0;
    let height = 0;
    let streams: LightfallStream[] = [];

    const colors = [
      'rgba(250, 163, 7, ',   // CamFlow Orange
      'rgba(244, 140, 6, ',   // Dark Orange
      'rgba(255, 186, 8, ',   // Amber
      'rgba(232, 93, 4, ',    // Autumn Leaf
      'rgba(220, 47, 2, ',    // Ochre
    ];

    const initStreams = () => {
      if (!canvas.parentElement) return;
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      canvas.width = width;
      canvas.height = height;

      const count = Math.floor(width / 22);
      streams = [];

      for (let i = 0; i < count; i++) {
        streams.push({
          x: Math.random() * width,
          y: Math.random() * height * 1.5 - height,
          speed: Math.random() * 2.5 + 1.2,
          length: Math.random() * 140 + 60,
          width: Math.random() * 2 + 1,
          alpha: Math.random() * 0.6 + 0.2,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };

    window.addEventListener('resize', initStreams);
    initStreams();

    const render = () => {
      // Dark Base background
      ctx.fillStyle = '#03071E';
      ctx.fillRect(0, 0, width, height);

      // Render Lightfall Beams
      streams.forEach((stream) => {
        stream.y += stream.speed;

        if (stream.y - stream.length > height) {
          stream.y = -stream.length - Math.random() * 100;
          stream.x = Math.random() * width;
          stream.speed = Math.random() * 2.5 + 1.2;
        }

        const grad = ctx.createLinearGradient(stream.x, stream.y - stream.length, stream.x, stream.y);
        grad.addColorStop(0, `${stream.color}0)`);
        grad.addColorStop(0.75, `${stream.color}${stream.alpha * 0.7})`);
        grad.addColorStop(1, `${stream.color}${stream.alpha})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = stream.width;
        ctx.lineCap = 'round';

        ctx.beginPath();
        ctx.moveTo(stream.x, stream.y - stream.length);
        ctx.lineTo(stream.x, stream.y);
        ctx.stroke();

        // Glowing Head Dot
        ctx.fillStyle = `${stream.color}${Math.min(1, stream.alpha + 0.3)})`;
        ctx.beginPath();
        ctx.arc(stream.x, stream.y, stream.width * 1.2, 0, Math.PI * 2);
        ctx.fill();
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', initStreams);
      cancelAnimationFrame(animationId);
    };
  }, []);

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
        pointerEvents: 'none',
      }}
    />
  );
};
