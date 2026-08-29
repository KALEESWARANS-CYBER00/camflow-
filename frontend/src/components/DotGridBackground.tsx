import React, { useEffect, useRef } from 'react';

interface DotGridProps {
 dotSize?: number;
 gap?: number;
 dotColor?: string;
}

export const DotGridBackground: React.FC<DotGridProps> = ({
 dotSize = 1.5,
 gap = 24,
 dotColor = 'rgba(255, 255, 255, 0.12)',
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
 window.addEventListener('mousemove', handleMouseMove);
 window.addEventListener('mouseleave', handleMouseLeave);
 resize();

 let time = 0;

 const render = () => {
 time += 0.01;
 ctx.fillStyle = '#0D0D0D';
 ctx.fillRect(0, 0, width, height);

 const cols = Math.ceil(width / gap);
 const rows = Math.ceil(height / gap);

 for (let r = 0; r < rows; r++) {
 for (let c = 0; c < cols; c++) {
 const x = c * gap;
 const y = r * gap;

 const dx = mouse.x - x;
 const dy = mouse.y - y;
 const dist = Math.sqrt(dx * dx + dy * dy);

 ctx.beginPath();
 ctx.arc(x, y, dotSize, 0, Math.PI * 2);

 if (dist < 120) {
 const alpha = (1 - dist / 120) * 0.4 + 0.12;
 ctx.fillStyle = `rgba(200, 105, 28, ${alpha})`;
 } else {
 ctx.fillStyle = dotColor;
 }
 ctx.fill();
 }
 }

 animationId = requestAnimationFrame(render);
 };

 render();

 return () => {
 window.removeEventListener('resize', resize);
 window.removeEventListener('mousemove', handleMouseMove);
 window.removeEventListener('mouseleave', handleMouseLeave);
 cancelAnimationFrame(animationId);
 };
 }, [dotSize, gap, dotColor]);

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
 opacity: 0.85,
 }}
 />
 );
};
