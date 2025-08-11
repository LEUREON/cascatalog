// src/components/Layout/GradientCanvasBackground.tsx

import React, { useRef, useEffect } from 'react';

// ИЗМЕНЕНИЕ 1: Новый набор более ярких и насыщенных цветов
const colors = [
  [138, 43, 226],   // Яркий фиолетовый (BlueViolet)
  [0, 119, 255],    // Насыщенный синий (DeepSkyBlue)
  [255, 20, 147],   // Яркий розовый (DeepPink)
  [0, 208, 255],    // Бирюзовый (Cyan)
];

class Gradient {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  pixelDensity: number;
  width: number;
  height: number;
  gradient: ImageData;
  x: number;
  y: number;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.pixelDensity = window.devicePixelRatio || 1;
    this.width = canvas.offsetWidth * this.pixelDensity;
    this.height = canvas.offsetHeight * this.pixelDensity;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.gradient = this.ctx.createImageData(this.width, this.height);
    this.x = 0;
    this.y = 0;
    this.update();
  }

  update() {
    const data = this.gradient.data;
    // ИЗМЕНЕНИЕ 2: Увеличили скорость анимации (было /3000)
    const t = Date.now() / 2000; 

    for (let i = 0; i < data.length; i += 4) {
      const x = (i / 4) % this.width;
      const y = Math.floor((i / 4) / this.width);

      const c1 = this.getColor(x, y, t, colors[0], colors[1]);
      const c2 = this.getColor(x, y, t + 1, colors[2], colors[3]);

      data[i] = (c1[0] + c2[0]) / 2;
      data[i + 1] = (c1[1] + c2[1]) / 2;
      data[i + 2] = (c1[2] + c2[2]) / 2;
      data[i + 3] = 255;
    }
    this.ctx.putImageData(this.gradient, 0, 0);
  }

  getColor(x: number, y: number, t: number, c1: number[], c2: number[]) {
    const noise = (Math.sin(x * 0.0015 + t) + Math.cos(y * 0.0015 + t) + Math.sin((x + y) * 0.001 + t)) / 3;
    const p = (noise + 1) / 2;
    return [
      c1[0] * (1 - p) + c2[0] * p,
      c1[1] * (1 - p) + c2[1] * p,
      c1[2] * (1 - p) + c2[2] * p,
    ];
  }

  resize() {
    this.width = this.canvas.offsetWidth * this.pixelDensity;
    this.height = this.canvas.offsetHeight * this.pixelDensity;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.gradient = this.ctx.createImageData(this.width, this.height);
  }
}

export function GradientCanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gradient = new Gradient(canvas);
    let animationFrameId: number;

    const render = () => {
      gradient.update();
      animationFrameId = requestAnimationFrame(render);
    };

    const resizeObserver = new ResizeObserver(() => {
      gradient.resize();
    });
    resizeObserver.observe(canvas);

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      // ИЗМЕНЕНИЕ 3: Сделали фон чуть ярче (было opacity-60)
      className="fixed top-0 left-0 w-full h-full -z-10 bg-background-primary opacity-70 mix-blend-soft-light"
    />
  );
}