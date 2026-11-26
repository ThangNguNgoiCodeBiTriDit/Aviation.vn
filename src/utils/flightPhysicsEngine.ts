export interface TurnPhysicsResult {
  bankDeg: number;
  loadFactorG: number;
  stallSpeedKt: number;
  stallIncreasePercent: number;
}

export interface DensityTasResult {
  densityAltFt: number;
  densityRatioPercent: number;
  tasKt: number;
  takeoffRunMultiplier: number;
}

export interface DragBreakdownResult {
  iasKt: number;
  inducedSharePercent: number;
  parasiteSharePercent: number;
  isBacksideOfPowerCurve: boolean;
}

export function computeTurnPhysics(bankDeg: number, baseStallKt = 55): TurnPhysicsResult {
  const clampedBank = Math.max(0, Math.min(75, bankDeg));
  const rad = (clampedBank * Math.PI) / 180;
  const loadFactorG = Number((1 / Math.cos(rad)).toFixed(2));
  const stallSpeedKt = Math.round(baseStallKt * Math.sqrt(loadFactorG));
  const stallIncreasePercent = Math.round((Math.sqrt(loadFactorG) - 1) * 100);

  return {
    bankDeg: clampedBank,
    loadFactorG,
    stallSpeedKt,
    stallIncreasePercent,
  };
}

export function computeDensityAndTas(iasKt: number, densityAltFt: number): DensityTasResult {
  const clampedAlt = Math.max(0, Math.min(20000, densityAltFt));
  const clampedIas = Math.max(30, iasKt);
  // Standard ISA tropospheric density ratio sigma = (1 - 6.8756e-6 * h)^4.2561
  const sigma = Math.pow(Math.max(0.2, 1 - 6.8756e-6 * clampedAlt), 4.2561);
  const densityRatioPercent = Math.round(sigma * 100);
  const tasKt = Math.round(clampedIas / Math.sqrt(sigma));
  // Takeoff ground roll scales approximately inversely with sigma^1.3 (higher TAS + less thrust/prop efficiency)
  const takeoffRunMultiplier = Number((1 / Math.pow(sigma, 1.3)).toFixed(2));

  return {
    densityAltFt: clampedAlt,
    densityRatioPercent,
    tasKt,
    takeoffRunMultiplier,
  };
}

export function computeDragBreakdown(iasKt: number, bestGlideKt = 85): DragBreakdownResult {
  const v = Math.max(40, iasKt);
  const vmd = Math.max(50, bestGlideKt);
  // At V_MD (L/D max), Induced Drag = Parasite Drag
  const inducedRel = Math.pow(vmd / v, 2);
  const parasiteRel = Math.pow(v / vmd, 2);
  const totalRel = inducedRel + parasiteRel;

  const inducedSharePercent = Math.round((inducedRel / totalRel) * 100);
  const parasiteSharePercent = 100 - inducedSharePercent;

  return {
    iasKt: v,
    inducedSharePercent,
    parasiteSharePercent,
    isBacksideOfPowerCurve: v < vmd,
  };
}

export function computeKineticEnergyRatio(speedMultiplier: number): number {
  const m = Math.max(0, speedMultiplier);
  return Number((m * m).toFixed(2));
}
