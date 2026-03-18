// Renders the classified document to a canvas element

export function renderDocument(theory, canvas) {
  const ctx = canvas.getContext('2d');
  const W = 1200;
  const H = 1600;
  canvas.width = W;
  canvas.height = H;

  // Paper background
  ctx.fillStyle = '#f0ebe0';
  ctx.fillRect(0, 0, W, H);

  // Paper texture noise
  for (let i = 0; i < 8000; i++) {
    const x = Math.random() * W;
    const y = Math.random() * H;
    const alpha = Math.random() * 0.04;
    ctx.fillStyle = `rgba(0,0,0,${alpha})`;
    ctx.fillRect(x, y, 1, 1);
  }

  // Subtle aging gradient
  const aging = ctx.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, W * 0.8);
  aging.addColorStop(0, 'rgba(245,240,225,0)');
  aging.addColorStop(1, 'rgba(180,160,120,0.25)');
  ctx.fillStyle = aging;
  ctx.fillRect(0, 0, W, H);

  // Scanlines
  for (let y = 0; y < H; y += 4) {
    ctx.fillStyle = 'rgba(0,0,0,0.015)';
    ctx.fillRect(0, y, W, 2);
  }

  // Red border lines (double)
  ctx.strokeStyle = '#cc0000';
  ctx.lineWidth = 4;
  ctx.strokeRect(30, 30, W - 60, H - 60);
  ctx.strokeStyle = 'rgba(204,0,0,0.3)';
  ctx.lineWidth = 1;
  ctx.strokeRect(38, 38, W - 76, H - 76);

  // ── HEADER SECTION ──
  // Classification top banner
  drawClassificationBanner(ctx, W, theory.classLevel);

  // Agency seal (left)
  drawSeal(ctx, 90, 130, 70);

  // Document header
  ctx.fillStyle = '#1a1a1a';
  ctx.font = 'bold 13px "Share Tech Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('UNITED STATES INTELLIGENCE COMMUNITY', W / 2, 110);
  ctx.fillText('SPECIAL ACCESS PROGRAM — DISSEMINATION CONTROLLED', W / 2, 130);

  ctx.strokeStyle = 'rgba(0,0,0,0.15)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(60, 145);
  ctx.lineTo(W - 60, 145);
  ctx.stroke();

  // Document title
  wrapText(ctx, theory.title, W / 2, 190, W - 160, 32, '#8b0000', 'bold 26px "Oswald", sans-serif', 'center');

  // Case / date info
  ctx.fillStyle = '#333';
  ctx.font = '12px "Share Tech Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`CASE NO: ${theory.caseNumber}`, 70, 260);
  ctx.textAlign = 'right';
  const dateStr = new Date(theory.generatedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  ctx.fillText(`DATE: ${dateStr}`, W - 70, 260);

  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(60, 272);
  ctx.lineTo(W - 60, 272);
  ctx.stroke();

  // ── CLASSIFIED STAMP ──
  drawClassifiedStamp(ctx, W - 230, 160, 180, -8);

  // ── EXECUTIVE SUMMARY ──
  ctx.fillStyle = '#8b0000';
  ctx.font = 'bold 14px "Share Tech Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('EXECUTIVE SUMMARY:', 70, 300);

  // Summary paragraph
  const summaryLines = wrapText(ctx, theory.summary, 70, 322, W - 140, 18, '#1a1a1a', '14px "Special Elite", cursive', 'left');

  let y = 322 + summaryLines * 20 + 20;

  // Divider
  ctx.strokeStyle = '#cc0000';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(70, y);
  ctx.lineTo(W - 70, y);
  ctx.stroke();
  y += 20;

  // ── THEORY POINTS ──
  ctx.fillStyle = '#8b0000';
  ctx.font = 'bold 14px "Share Tech Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('INTELLIGENCE ASSESSMENT — 5 POINTS OF VERIFIED FACT:', 70, y);
  y += 25;

  for (let i = 0; i < theory.theoryPoints.length; i++) {
    const point = theory.theoryPoints[i];
    y = drawTheoryPoint(ctx, i + 1, point, 70, y, W - 140);
    y += 8;
  }

  // Divider
  ctx.strokeStyle = '#cc0000';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(70, y);
  ctx.lineTo(W - 70, y);
  ctx.stroke();
  y += 20;

  // ── EVIDENCE ──
  ctx.fillStyle = '#8b0000';
  ctx.font = 'bold 14px "Share Tech Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('SUPPORTING EVIDENCE — FIELD REPORTS:', 70, y);
  y += 20;

  for (let i = 0; i < theory.evidenceItems.length; i++) {
    y = drawEvidenceBullet(ctx, theory.evidenceItems[i], 70, y, W - 140);
    y += 6;
  }

  y += 10;

  // ── REDACTED IMAGE PLACEHOLDER ──
  drawRedactedPhoto(ctx, 70, y, W / 2 - 90, 140, 'EXHIBIT-A: SURVEILLANCE PHOTO');
  drawRedactedPhoto(ctx, W / 2 + 20, y, W / 2 - 90, 140, 'EXHIBIT-B: SATELLITE IMAGERY');
  y += 160;

  // ── WHISTLEBLOWER QUOTE ──
  ctx.fillStyle = 'rgba(0,0,0,0.08)';
  ctx.fillRect(70, y, W - 140, 80);
  ctx.strokeStyle = '#cc0000';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(70, y);
  ctx.lineTo(70, y + 80);
  ctx.stroke();

  ctx.fillStyle = '#333';
  ctx.font = 'italic 13px "Special Elite", cursive';
  ctx.textAlign = 'left';
  const quoteLines = wrapText(ctx, `"${theory.footerQuote.replace(/"/g, '')}"`, 90, y + 24, W - 200, 18, '#333', 'italic 13px "Special Elite", cursive', 'left');
  ctx.fillStyle = '#666';
  ctx.font = '11px "Share Tech Mono", monospace';
  ctx.fillText(theory.whistleblower, 90, y + 24 + quoteLines * 20 + 10);

  y += 95;

  // ── SECOND CLASSIFIED STAMP (bottom left) ──
  drawClassifiedStamp(ctx, 70, y - 20, 160, 5);

  // ── FOOTER ──
  y = H - 120;
  ctx.strokeStyle = '#cc0000';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(60, y);
  ctx.lineTo(W - 60, y);
  ctx.stroke();

  y += 15;

  // Barcode
  drawBarcode(ctx, 70, y, 200, 40);

  // Footer text
  ctx.fillStyle = '#555';
  ctx.font = '10px "Share Tech Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('UNAUTHORIZED DISCLOSURE SUBJECT TO CRIMINAL PROSECUTION UNDER 18 U.S.C. § 793', W / 2, y + 15);
  ctx.fillText(`DOCUMENT ID: ${theory.caseNumber} | CLASSIFICATION: ${theory.classLevel.split('//')[0].trim()}`, W / 2, y + 30);

  // Watermark
  ctx.save();
  ctx.globalAlpha = 0.06;
  ctx.font = 'bold 90px "Oswald", sans-serif';
  ctx.fillStyle = '#cc0000';
  ctx.textAlign = 'center';
  ctx.translate(W / 2, H / 2);
  ctx.rotate(-30 * Math.PI / 180);
  ctx.fillText('TOP SECRET', 0, 0);
  ctx.restore();

  // Made with watermark
  ctx.fillStyle = 'rgba(100,100,100,0.5)';
  ctx.font = '10px "Share Tech Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText('Made with 🔥 on Theory Craft | theorycraft.app', W - 70, H - 40);
}

function drawClassificationBanner(ctx, W, level) {
  ctx.fillStyle = '#cc0000';
  ctx.fillRect(30, 30, W - 60, 28);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 12px "Share Tech Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(level, W / 2, 49);
}

function drawClassifiedStamp(ctx, x, y, size, angle) {
  ctx.save();
  ctx.translate(x + size / 2, y + size / 3);
  ctx.rotate(angle * Math.PI / 180);
  ctx.globalAlpha = 0.85;

  // Stamp border
  ctx.strokeStyle = '#cc0000';
  ctx.lineWidth = 4;
  ctx.strokeRect(-size / 2, -size / 4, size, size / 2.2);

  ctx.strokeStyle = '#cc0000';
  ctx.lineWidth = 2;
  ctx.strokeRect(-size / 2 + 5, -size / 4 + 4, size - 10, size / 2.2 - 8);

  ctx.fillStyle = '#cc0000';
  ctx.font = `bold ${size * 0.28}px "Oswald", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('CLASSIFIED', 0, 0);

  ctx.restore();
}

function drawSeal(ctx, cx, cy, r) {
  ctx.save();
  ctx.strokeStyle = '#8b0000';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, r - 8, 0, Math.PI * 2);
  ctx.stroke();

  // Star-like points
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const x1 = cx + (r - 4) * Math.cos(angle);
    const y1 = cy + (r - 4) * Math.sin(angle);
    const x2 = cx + (r - 12) * Math.cos(angle);
    const y2 = cy + (r - 12) * Math.sin(angle);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  ctx.fillStyle = '#8b0000';
  ctx.font = `bold 11px "Oswald", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('INTEL', cx, cy - 8);
  ctx.fillText('BRIEF', cx, cy + 8);
  ctx.restore();
}

function drawTheoryPoint(ctx, num, text, x, y, maxWidth) {
  // Number circle
  ctx.fillStyle = '#cc0000';
  ctx.beginPath();
  ctx.arc(x + 14, y + 10, 14, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fff';
  ctx.font = 'bold 13px "Share Tech Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(num, x + 14, y + 10);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  const lines = wrapText(ctx, text, x + 40, y + 14, maxWidth - 50, 20, '#1a1a1a', '14px "Special Elite", cursive', 'left');
  return y + Math.max(lines * 20 + 10, 35);
}

function drawEvidenceBullet(ctx, text, x, y, maxWidth) {
  ctx.fillStyle = '#cc0000';
  ctx.font = 'bold 16px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('▶', x, y + 12);

  const lines = wrapText(ctx, text, x + 25, y + 12, maxWidth - 30, 18, '#333', '13px "Share Tech Mono", monospace', 'left');
  return y + lines * 19 + 10;
}

function drawRedactedPhoto(ctx, x, y, w, h, label) {
  // Photo background
  ctx.fillStyle = '#2a2a2a';
  ctx.fillRect(x, y, w, h);

  // Noise/static
  for (let i = 0; i < 1500; i++) {
    const px = x + Math.random() * w;
    const py = y + Math.random() * h;
    const brightness = Math.random() * 80 + 20;
    ctx.fillStyle = `rgba(${brightness},${brightness},${brightness},${Math.random() * 0.5 + 0.1})`;
    ctx.fillRect(px, py, 2, 2);
  }

  // "REDACTED" bars
  for (let i = 0; i < 4; i++) {
    const by = y + 20 + i * (h / 4.5);
    const bw = w * (0.4 + Math.random() * 0.5);
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(x + 10, by, bw, 12);
  }

  // Red border
  ctx.strokeStyle = '#cc0000';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);

  // Label
  ctx.fillStyle = '#cc0000';
  ctx.font = 'bold 11px "Share Tech Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(label, x + 5, y + h + 14);
}

function drawBarcode(ctx, x, y, w, h) {
  ctx.fillStyle = '#333';
  let bx = x;
  const bars = 50;
  for (let i = 0; i < bars; i++) {
    const bw = Math.random() * 4 + 1;
    if (i % 2 === 0) {
      ctx.fillRect(bx, y, bw, h);
    }
    bx += bw + 1;
  }
  ctx.fillStyle = '#555';
  ctx.font = '9px "Share Tech Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('*T5-C4-R4F7*', x, y + h + 10);
}

// Returns number of lines rendered
function wrapText(ctx, text, x, y, maxWidth, lineHeight, color, font, align) {
  ctx.fillStyle = color;
  ctx.font = font;
  ctx.textAlign = align;

  const words = text.split(' ');
  let line = '';
  let lineCount = 0;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line, x, y + lineCount * lineHeight);
      line = words[n] + ' ';
      lineCount++;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, y + lineCount * lineHeight);
  return lineCount + 1;
}