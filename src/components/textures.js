import * as THREE from 'three';

const cache = {};

export function getOakWoodTexture() {
  if (cache.oak) return cache.oak;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Light natural oak / beige base
  ctx.fillStyle = '#d8c3a5';
  ctx.fillRect(0, 0, 512, 512);

  // Fine wood grain fibers
  for (let i = 0; i < 240; i++) {
    const y = Math.random() * 512;
    const h = 1 + Math.random() * 3;
    const alpha = 0.04 + Math.random() * 0.08;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(165, 132, 95, ${alpha})` : `rgba(235, 220, 198, ${alpha})`;
    ctx.fillRect(0, y, 512, h);
  }

  // Subtle wavy cathedral grain lines
  ctx.strokeStyle = 'rgba(148, 116, 80, 0.14)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 28; i++) {
    ctx.beginPath();
    const baseY = (i / 28) * 512;
    ctx.moveTo(0, baseY);
    for (let x = 0; x <= 512; x += 32) {
      const wave = Math.sin(x * 0.02 + i) * 6;
      ctx.lineTo(x, baseY + wave);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.oak = tex;
  return tex;
}

export function getDarkWalnutTexture() {
  if (cache.walnut) return cache.walnut;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Dark walnut / charcoal-brown base
  ctx.fillStyle = '#332822';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 200; i++) {
    const y = Math.random() * 512;
    const h = 1 + Math.random() * 2.5;
    const alpha = 0.06 + Math.random() * 0.1;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(20, 14, 11, ${alpha})` : `rgba(82, 63, 52, ${alpha})`;
    ctx.fillRect(0, y, 512, h);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.walnut = tex;
  return tex;
}

export function getPolishedTileTexture() {
  if (cache.tile) return cache.tile;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Light warm-grey polished porcelain base
  ctx.fillStyle = '#d5d2cc';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle stone marbling
  for (let i = 0; i < 120; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 15 + Math.random() * 45;
    const grad = ctx.createRadialGradient(x, y, 1, x, y, r);
    grad.addColorStop(0, 'rgba(255,255,255,0.06)');
    grad.addColorStop(1, 'rgba(180,176,170,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Crisp tile joints (2x2 grid per repeat)
  ctx.strokeStyle = '#b4b0a8';
  ctx.lineWidth = 3;
  ctx.strokeRect(0, 0, 512, 512);
  ctx.beginPath();
  ctx.moveTo(256, 0);
  ctx.lineTo(256, 512);
  ctx.moveTo(0, 256);
  ctx.lineTo(512, 256);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.tile = tex;
  return tex;
}

export function getDashboardTexture(variant = 0) {
  const key = `dash-${variant}`;
  if (cache[key]) return cache[key];

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext('2d');

  // Deep command-centre navy background
  const bg = ctx.createLinearGradient(0, 0, 1024, 576);
  bg.addColorStop(0, '#071324');
  bg.addColorStop(1, '#0c223d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 576);

  // Top header bar
  ctx.fillStyle = 'rgba(0, 180, 255, 0.14)';
  ctx.fillRect(0, 0, 1024, 42);
  ctx.fillStyle = '#00e5ff';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('ISI CHENNAI · COMMAND & OPERATIONS', 24, 27);

  // Subtle grid
  ctx.strokeStyle = 'rgba(0, 212, 255, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 1024; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 42);
    ctx.lineTo(x, 576);
    ctx.stroke();
  }
  for (let y = 42; y < 576; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Left panel: CCTV 2x2 Grid
  ctx.strokeStyle = 'rgba(0, 212, 255, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 62, 280, 230);
  ctx.fillStyle = '#7ee8fa';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('CCTV LIVE FEEDS', 34, 82);
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const cx = 34 + c * 134;
      const cy = 94 + r * 94;
      ctx.fillStyle = '#091a2e';
      ctx.fillRect(cx, cy, 124, 84);
      ctx.strokeStyle = 'rgba(0, 180, 255, 0.35)';
      ctx.strokeRect(cx, cy, 124, 84);
      ctx.fillStyle = '#00e5ff';
      ctx.font = '11px monospace';
      ctx.fillText(`CAM-0${r * 2 + c + 1}`, cx + 8, cy + 18);
    }
  }

  // Center panel: World Map / Network Topology
  ctx.strokeStyle = 'rgba(0, 212, 255, 0.5)';
  ctx.strokeRect(324, 62, 410, 290);
  ctx.fillStyle = '#7ee8fa';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('GLOBAL NETWORK & TELEMETRY MAP', 336, 82);

  // Stylized continent blobs
  ctx.fillStyle = 'rgba(0, 170, 255, 0.22)';
  [
    [380, 145, 55, 28],
    [430, 230, 32, 45],
    [520, 135, 70, 35],
    [535, 210, 42, 48],
    [625, 155, 65, 38],
    [655, 260, 38, 25]
  ].forEach(([mx, my, rx, ry]) => {
    ctx.beginPath();
    ctx.ellipse(mx, my, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Glowing network nodes & arcs
  const nodes = [
    [390, 145],
    [530, 145],
    [630, 170],
    [545, 225],
    [660, 260]
  ];
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.65)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < nodes.length - 1; i++) {
    ctx.beginPath();
    ctx.moveTo(nodes[i][0], nodes[i][1]);
    ctx.quadraticCurveTo(520, 110, nodes[i + 1][0], nodes[i + 1][1]);
    ctx.stroke();
  }
  nodes.forEach(([nx, ny]) => {
    ctx.fillStyle = '#00f0ff';
    ctx.beginPath();
    ctx.arc(nx, ny, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Right panel: Analytics & KPIs
  ctx.strokeStyle = 'rgba(0, 212, 255, 0.45)';
  ctx.strokeRect(754, 62, 246, 486);
  ctx.fillStyle = '#7ee8fa';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('SYSTEM ANALYTICS', 766, 82);

  // Bar chart
  for (let i = 0; i < 8; i++) {
    const bh = 35 + ((i * 29 + variant * 17) % 110);
    ctx.fillStyle = i % 2 === 0 ? '#00b4d8' : '#0077b6';
    ctx.fillRect(772 + i * 27, 240 - bh, 18, bh);
  }

  // Bottom waveform chart
  ctx.strokeStyle = 'rgba(0, 212, 255, 0.45)';
  ctx.strokeRect(24, 372, 710, 176);
  ctx.fillStyle = '#7ee8fa';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('REAL-TIME THROUGHPUT & OPERATIONAL METRICS', 36, 392);

  ctx.strokeStyle = '#00e5ff';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let x = 40; x <= 715; x += 15) {
    const y = 475 + Math.sin(x * 0.03 + variant) * 32 + Math.cos(x * 0.07) * 14;
    if (x === 40) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache[key] = tex;
  return tex;
}
