"use client";

import { useEffect, useRef } from "react";

export default function MatrixOverlay({
  active,
  intensity = 1
}: {
  active: boolean;
  intensity?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d")!;
    const chars = "01█▓▒░DENNY";
    const size = 10;

    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;

    canvas.width = width;
    canvas.height = height;

    const cols = Math.floor(width / size);
    const drops = Array(cols).fill(1);

    const interval = setInterval(() => {
      ctx.fillStyle = `rgba(0,0,0,${0.15 / intensity})`;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "#00ff41";
      ctx.font = `${size}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * size, drops[i] * size);

        if (drops[i] * size > height && Math.random() > 0.97) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }, 40);

    return () => clearInterval(interval);
  }, [active, intensity]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 1,
        pointerEvents: "none",
        opacity: 0.35
      }}
    />
  );
}
