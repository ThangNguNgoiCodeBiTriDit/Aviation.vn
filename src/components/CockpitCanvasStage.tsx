import { useEffect, useRef } from 'react';
import { CockpitTelemetryKeyframe, CockpitVideoScenario } from '../types/aviation';
import { interpolateTelemetry } from '../utils/cockpitVideoEngine';

interface CockpitCanvasStageProps {
  scenario: CockpitVideoScenario;
  currentTime: number;
  isPlaying: boolean;
}

const LOGICAL_WIDTH = 960;
const LOGICAL_HEIGHT = 540;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawPfdAttitude(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  telemetry: CockpitTelemetryKeyframe
) {
  const half = size / 2;
  ctx.save();

  // Clip rounded attitude aperture
  drawRoundedRect(ctx, cx - half, cy - half, size, size, 12);
  ctx.clip();

  // Translate to center, rotate by -roll, shift by pitch (5px per degree)
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((-telemetry.rollDeg * Math.PI) / 180);
  const pitchOffset = telemetry.pitchDeg * 5.2;

  // Sky
  ctx.fillStyle = '#0284C7';
  ctx.fillRect(-size, -size * 1.6 + pitchOffset, size * 2, size * 1.6);

  // Ground
  ctx.fillStyle = '#78350F';
  ctx.fillRect(-size, pitchOffset, size * 2, size * 1.6);

  // Horizon line
  ctx.strokeStyle = '#F8FAFC';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-size, pitchOffset);
  ctx.lineTo(size, pitchOffset);
  ctx.stroke();

  // Pitch ladder (-20 to +20 deg)
  ctx.font = '600 10px "IBM Plex Mono", monospace';
  ctx.fillStyle = '#F8FAFC';
  ctx.textBaseline = 'middle';

  for (let deg = -20; deg <= 20; deg += 5) {
    if (deg === 0) continue;
    const py = pitchOffset - deg * 5.2;
    const isMajor = deg % 10 === 0;
    const lineHalf = isMajor ? 34 : 18;

    ctx.strokeStyle = '#F8FAFC';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (deg < 0) ctx.setLineDash([5, 4]);
    else ctx.setLineDash([]);
    ctx.moveTo(-lineHalf, py);
    ctx.lineTo(lineHalf, py);
    ctx.stroke();
    ctx.setLineDash([]);

    if (isMajor) {
      ctx.textAlign = 'right';
      ctx.fillText(`${Math.abs(deg)}`, -lineHalf - 5, py);
      ctx.textAlign = 'left';
      ctx.fillText(`${Math.abs(deg)}`, lineHalf + 5, py);
    }
  }
  ctx.restore();

  // Bank scale arc at top
  ctx.strokeStyle = 'rgba(248, 250, 252, 0.75)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, half - 14, -Math.PI * 0.72, -Math.PI * 0.28);
  ctx.stroke();

  // Fixed yellow aircraft boresight symbol
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx - 44, cy);
  ctx.lineTo(cx - 16, cy);
  ctx.lineTo(cx - 16, cy + 9);
  ctx.moveTo(cx + 44, cy);
  ctx.lineTo(cx + 16, cy);
  ctx.lineTo(cx + 16, cy + 9);
  ctx.stroke();
  ctx.strokeRect(cx - 4, cy - 4, 8, 8);

  // Outer frame
  ctx.restore();
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, cx - half, cy - half, size, size, 12);
  ctx.stroke();

  // ILS Glideslope & Localizer deviation bars when active
  const gsX = cx + half + 12;
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(gsX - 6, cy - 68, 12, 136);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1;
  ctx.strokeRect(gsX - 6, cy - 68, 12, 136);
  for (let d = -2; d <= 2; d++) {
    ctx.fillStyle = d === 0 ? '#FACC15' : '#64748B';
    ctx.beginPath();
    ctx.arc(gsX, cy + d * 24, d === 0 ? 2.5 : 2, 0, Math.PI * 2);
    ctx.fill();
  }
  const gsDiamondY = cy - telemetry.glideslopeDev * 48;
  ctx.fillStyle = '#E879F9';
  ctx.beginPath();
  ctx.moveTo(gsX, gsDiamondY - 5);
  ctx.lineTo(gsX + 5, gsDiamondY);
  ctx.lineTo(gsX, gsDiamondY + 5);
  ctx.lineTo(gsX - 5, gsDiamondY);
  ctx.closePath();
  ctx.fill();

  const locY = cy + half + 12;
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(cx - 68, locY - 6, 136, 12);
  ctx.strokeStyle = '#334155';
  ctx.strokeRect(cx - 68, locY - 6, 136, 12);
  for (let d = -2; d <= 2; d++) {
    ctx.fillStyle = d === 0 ? '#FACC15' : '#64748B';
    ctx.beginPath();
    ctx.arc(cx + d * 24, locY, d === 0 ? 2.5 : 2, 0, Math.PI * 2);
    ctx.fill();
  }
  const locDiamondX = cx + telemetry.localizerDev * 48;
  ctx.fillStyle = '#E879F9';
  ctx.beginPath();
  ctx.moveTo(locDiamondX, locY - 5);
  ctx.lineTo(locDiamondX + 5, locY);
  ctx.lineTo(locDiamondX, locY + 5);
  ctx.lineTo(locDiamondX - 5, locY);
  ctx.closePath();
  ctx.fill();
}

function drawTape(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  value: number,
  step: number,
  pxPerUnit: number,
  align: 'left' | 'right',
  unitLabel: string
) {
  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, 8);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, 8);
  ctx.clip();

  const cy = y + h / 2;
  const minVal = Math.floor((value - h / 2 / pxPerUnit) / step) * step;
  const maxVal = Math.ceil((value + h / 2 / pxPerUnit) / step) * step;

  ctx.font = '500 11px "IBM Plex Mono", monospace';
  ctx.fillStyle = '#CBD5E1';
  ctx.strokeStyle = '#64748B';
  ctx.lineWidth = 1.2;
  ctx.textBaseline = 'middle';

  for (let v = minVal; v <= maxVal; v += step) {
    if (v < 0) continue;
    const ty = cy - (v - value) * pxPerUnit;
    ctx.beginPath();
    if (align === 'left') {
      ctx.moveTo(x + w - 10, ty);
      ctx.lineTo(x + w, ty);
      ctx.textAlign = 'right';
      ctx.fillText(`${v}`, x + w - 14, ty);
    } else {
      ctx.moveTo(x, ty);
      ctx.lineTo(x + 10, ty);
      ctx.textAlign = 'left';
      ctx.fillText(`${v}`, x + 14, ty);
    }
    ctx.stroke();
  }
  ctx.restore();

  // Digital value readout box at center
  const boxH = 30;
  ctx.fillStyle = '#020617';
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, x - 2, cy - boxH / 2, w + 4, boxH, 5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#38BDF8';
  ctx.font = '700 15px "IBM Plex Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${value}`, x + w / 2, cy);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(unitLabel, x + w / 2, y - 10);

  ctx.restore();
}

function drawEngineBar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  n1: number
) {
  const isLowFail = n1 < 15;
  const isHigh = n1 > 98;

  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 11px "IBM Plex Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(label, x, y - 6);

  ctx.fillStyle = isLowFail ? '#F87171' : isHigh ? '#FBBF24' : '#34D399';
  ctx.font = '700 13px "IBM Plex Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText(`${n1}%`, x + w, y - 6);

  drawRoundedRect(ctx, x, y, w, h, 4);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1;
  ctx.stroke();

  const fillW = Math.max(0, Math.min(1, n1 / 105)) * (w - 4);
  if (fillW > 0) {
    drawRoundedRect(ctx, x + 2, y + 2, fillW, h - 4, 3);
    ctx.fillStyle = isLowFail ? '#EF4444' : isHigh ? '#F59E0B' : '#10B981';
    ctx.fill();
  }
}

function drawFlightProfilePanel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  scenario: CockpitVideoScenario,
  telemetry: CockpitTelemetryKeyframe
) {
  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, 10);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.clip();

  const highAltBand: Record<string, { min: number; max: number; refAlt?: number }> = {
    'VID-07': { min: 7000, max: 9000, refAlt: 8000 },
    'VID-08': { min: 6500, max: 12000, refAlt: 8000 },
    'VID-09': { min: 23500, max: 25000, refAlt: 24000 },
    'VID-10': { min: 8000, max: 10000, refAlt: 9000 },
  };
  const band = highAltBand[scenario.id];

  // Header label
  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    band ? 'MÔ PHỎNG QUỸ ĐẠO TRÊN KHÔNG (ALT BAND)' : 'MÔ PHỎNG QUỸ ĐẠO & ĐƯỜNG BĂNG',
    x + 12,
    y + 18
  );

  const groundY = y + h - 26;

  // Ground strip or high-altitude reference baseline
  if (band) {
    ctx.fillStyle = '#0B1324';
    ctx.fillRect(x, groundY, w, 26);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x + 14, groundY);
    ctx.lineTo(x + w - 14, groundY);
    ctx.stroke();

    ctx.fillStyle = '#64748B';
    ctx.font = '600 10px "IBM Plex Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`BASE ${band.min.toLocaleString('en-US')} FT`, x + 16, groundY + 14);
    ctx.textAlign = 'right';
    ctx.fillText(`TOP ${band.max.toLocaleString('en-US')} FT`, x + w - 16, groundY + 14);
  } else {
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(x, groundY, w, 26);
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 14, groundY);
    ctx.lineTo(x + w - 14, groundY);
    ctx.stroke();

    // Runway centerline dashes
    ctx.strokeStyle = '#F8FAFC';
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.moveTo(x + 24, groundY + 13);
    ctx.lineTo(x + w - 24, groundY + 13);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Compute aircraft position on profile based on altitude & progress
  const p = Math.max(0.05, Math.min(0.95, telemetry.runwayProgress));
  const acX = x + 36 + p * (w - 72);
  let altRatio = 0;
  if (band) {
    altRatio = Math.max(0, Math.min(1, (telemetry.altitudeFt - band.min) / (band.max - band.min)));
  } else {
    const maxAltVisual = scenario.id === 'VID-05' ? 37000 : 2000;
    altRatio = Math.max(0, Math.min(1, telemetry.altitudeFt / maxAltVisual));
  }
  const acY = groundY - 12 - altRatio * (h - 68);

  // Dotted trajectory reference line
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  if (band && band.refAlt !== undefined) {
    const refRatio = Math.max(0, Math.min(1, (band.refAlt - band.min) / (band.max - band.min)));
    const refY = groundY - 12 - refRatio * (h - 68);
    ctx.moveTo(x + 24, refY);
    ctx.lineTo(x + w - 24, refY);
  } else if (scenario.id === 'VID-03' || scenario.id === 'VID-04' || scenario.id === 'VID-06') {
    ctx.moveTo(x + 30, y + 38);
    ctx.lineTo(x + w - 40, groundY);
  } else if (scenario.id === 'VID-05') {
    ctx.moveTo(x + 30, y + 40);
    ctx.lineTo(x + w - 30, groundY - 38);
  } else {
    ctx.moveTo(x + 30, groundY - 6);
    ctx.lineTo(x + w - 30, y + 44);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  // Conflicting traffic marker for TCAS RA scenario (VID-09)
  if (scenario.id === 'VID-09') {
    const refRatio = (24000 - 23500) / (25000 - 23500);
    const intruderY = groundY - 12 - refRatio * (h - 68);
    const intruderX = x + w - 36 - p * (w - 72);
    ctx.fillStyle = telemetry.alertLevel === 'warning' ? '#EF4444' : '#F59E0B';
    ctx.beginPath();
    ctx.moveTo(intruderX, intruderY - 7);
    ctx.lineTo(intruderX + 7, intruderY);
    ctx.lineTo(intruderX, intruderY + 7);
    ctx.lineTo(intruderX - 7, intruderY);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#FCA5A5';
    ctx.font = '600 9.5px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('TFC FL240', intruderX, intruderY - 11);
  }

  // Wind/Microburst indicator if windVectorKt magnitude >= 15
  if (Math.abs(telemetry.windVectorKt) >= 15) {
    const isHeadOrCross = telemetry.windVectorKt > 0;
    ctx.strokeStyle = telemetry.windVectorKt < 0 ? '#EF4444' : '#F59E0B';
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const wx = acX - 40 + i * 32;
      const wy = y + 36;
      ctx.beginPath();
      if (telemetry.windVectorKt < 0) {
        // Downdraft shear arrow
        ctx.moveTo(wx, wy);
        ctx.lineTo(wx, wy + 24);
        ctx.lineTo(wx - 4, wy + 18);
        ctx.moveTo(wx, wy + 24);
        ctx.lineTo(wx + 4, wy + 18);
      } else {
        // Strong crosswind / headwind arrow
        const dir = isHeadOrCross ? -1 : 1;
        ctx.moveTo(wx - 12 * dir, wy + 10);
        ctx.lineTo(wx + 12 * dir, wy + 10);
        ctx.lineTo(wx + 6 * dir, wy + 6);
        ctx.moveTo(wx + 12 * dir, wy + 10);
        ctx.lineTo(wx + 6 * dir, wy + 14);
      }
      ctx.stroke();
    }
    ctx.fillStyle = telemetry.windVectorKt < 0 ? '#FCA5A5' : '#FDE68A';
    ctx.font = '600 10px "IBM Plex Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(
      `WIND ${telemetry.windVectorKt > 0 ? '+' : ''}${telemetry.windVectorKt} KT`,
      x + w - 12,
      y + 18
    );
  }

  // Aircraft silhouette
  ctx.save();
  ctx.translate(acX, acY);
  ctx.rotate((-telemetry.pitchDeg * Math.PI) / 180);
  ctx.fillStyle = '#38BDF8';
  ctx.beginPath();
  ctx.moveTo(18, 0);
  ctx.lineTo(-14, -5);
  ctx.lineTo(-18, -12);
  ctx.lineTo(-22, -12);
  ctx.lineTo(-18, -2);
  ctx.lineTo(-20, 3);
  ctx.lineTo(10, 4);
  ctx.closePath();
  ctx.fill();

  if (telemetry.gearDown) {
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(8, 4);
    ctx.lineTo(8, 9);
    ctx.moveTo(-4, 4);
    ctx.lineTo(-4, 9);
    ctx.stroke();
  }
  ctx.restore();

  ctx.restore();
}

export function CockpitCanvasStage({
  scenario,
  currentTime,
  isPlaying,
}: CockpitCanvasStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== LOGICAL_WIDTH * dpr || canvas.height !== LOGICAL_HEIGHT * dpr) {
      canvas.width = LOGICAL_WIDTH * dpr;
      canvas.height = LOGICAL_HEIGHT * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    const telemetry = interpolateTelemetry(scenario.keyframes, currentTime);

    // Outer cockpit display background
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    // Subtle bezel divider lines
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(12, 12, LOGICAL_WIDTH - 24, LOGICAL_HEIGHT - 24);

    // Top Header Bar inside Cockpit Display (FMA + Master Annunciator)
    drawRoundedRect(ctx, 24, 22, 470, 38, 6);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.stroke();

    ctx.fillStyle = '#34D399';
    ctx.font = '700 13px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(telemetry.fmaMode, 259, 41);

    // Alert Banner Top Right
    const alertBg =
      telemetry.alertLevel === 'warning'
        ? '#7F1D1D'
        : telemetry.alertLevel === 'caution'
          ? '#78350F'
          : '#064E3B';
    const alertStroke =
      telemetry.alertLevel === 'warning'
        ? '#EF4444'
        : telemetry.alertLevel === 'caution'
          ? '#F59E0B'
          : '#10B981';
    const alertLabelColor =
      telemetry.alertLevel === 'warning'
        ? '#FEE2E2'
        : telemetry.alertLevel === 'caution'
          ? '#FEF3C7'
          : '#D1FAE5';

    drawRoundedRect(ctx, 510, 22, 426, 38, 6);
    ctx.fillStyle = alertBg;
    ctx.fill();
    ctx.strokeStyle = alertStroke;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = alertLabelColor;
    ctx.font = '700 11.5px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    const prefix =
      telemetry.alertLevel === 'warning'
        ? 'CẢNH BÁO · '
        : telemetry.alertLevel === 'caution'
          ? 'CHÚ Ý · '
          : 'TRẠNG THÁI · ';
    ctx.fillText(`${prefix}${telemetry.alertText}`, 524, 41, 398);

    // Left Zone: PFD (Airspeed Tape + Attitude + Altitude Tape + VSI + Heading)
    drawTape(ctx, 28, 96, 70, 340, telemetry.airspeedKt, 20, 2.2, 'left', 'IAS (KT)');
    drawPfdAttitude(ctx, 240, 266, 246, telemetry);
    drawTape(ctx, 384, 96, 82, 340, telemetry.altitudeFt, 200, 0.3, 'right', 'ALT (FT)');

    // VSI Digital Readout box under Altitude
    drawRoundedRect(ctx, 384, 452, 82, 46, 6);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.stroke();
    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('VSI (FPM)', 425, 466);
    ctx.fillStyle = telemetry.vsiFpm < -1200 ? '#F87171' : '#F8FAFC';
    ctx.font = '700 14px "IBM Plex Mono", monospace';
    ctx.fillText(`${telemetry.vsiFpm > 0 ? '+' : ''}${telemetry.vsiFpm}`, 425, 485);

    // Heading Tape under Attitude
    drawRoundedRect(ctx, 117, 456, 246, 40, 6);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.stroke();
    ctx.fillStyle = '#38BDF8';
    ctx.font = '700 15px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`HDG ${String(telemetry.headingDeg).padStart(3, '0')}°`, 240, 476);

    // Right Upper Panel: Engines & Aircraft Config
    drawRoundedRect(ctx, 510, 78, 426, 166, 10);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.stroke();

    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`ĐỘNG CƠ & CẤU HÌNH (${scenario.aircraftType})`, 526, 98);

    drawEngineBar(ctx, 526, 130, 184, 16, 'ENG 1 N1', telemetry.eng1N1);
    drawEngineBar(ctx, 736, 130, 184, 16, 'ENG 2 N1', telemetry.eng2N1);

    // Config tiles (Flaps / Gear / Speedbrake)
    const configItems = [
      { label: 'FLAPS', value: telemetry.flapsLabel, active: telemetry.flapsLabel !== 'CLEAN' },
      {
        label: 'GEAR',
        value: telemetry.gearDown ? 'DOWN (3 GRN)' : 'UP & LOCKED',
        active: telemetry.gearDown,
      },
      {
        label: 'SPD BRK',
        value: telemetry.speedbrake ? 'EXTENDED' : 'RETRACTED',
        active: telemetry.speedbrake,
      },
    ];

    configItems.forEach((cfg, idx) => {
      const bx = 526 + idx * 134;
      drawRoundedRect(ctx, bx, 168, 124, 56, 6);
      ctx.fillStyle = '#020617';
      ctx.fill();
      ctx.strokeStyle = cfg.active ? '#38BDF8' : '#1E293B';
      ctx.stroke();
      ctx.fillStyle = '#94A3B8';
      ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(cfg.label, bx + 10, 187);
      ctx.fillStyle = cfg.active ? '#38BDF8' : '#CBD5E1';
      ctx.font = '700 12.5px "IBM Plex Mono", monospace';
      ctx.fillText(cfg.value, bx + 10, 207);
    });

    // Right Middle Panel: Flight Path & Runway Profile
    drawFlightProfilePanel(ctx, 510, 260, 426, 250, scenario, telemetry);

    ctx.restore();
  }, [scenario, currentTime, isPlaying]);

  return (
    <canvas
      ref={canvasRef}
      width={LOGICAL_WIDTH}
      height={LOGICAL_HEIGHT}
      aria-label={`Mô phỏng buồng lái cho bài học ${scenario.title}`}
      className="block aspect-video w-full bg-slate-950"
    />
  );
}
