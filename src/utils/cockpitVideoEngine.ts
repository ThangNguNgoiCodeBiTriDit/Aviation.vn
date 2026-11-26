import {
  CockpitScenarioCategory,
  CockpitTelemetryKeyframe,
  CockpitVideoChapter,
  CockpitVideoScenario,
  LicenseLevel,
} from '../types/aviation';

export function clampTime(timeSeconds: number, durationSeconds: number): number {
  if (!Number.isFinite(timeSeconds)) return 0;
  return Math.max(0, Math.min(durationSeconds, timeSeconds));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function interpolateTelemetry(
  keyframes: CockpitTelemetryKeyframe[],
  timeSeconds: number
): CockpitTelemetryKeyframe {
  if (keyframes.length === 0) {
    return {
      time: 0,
      airspeedKt: 0,
      altitudeFt: 0,
      vsiFpm: 0,
      pitchDeg: 0,
      rollDeg: 0,
      headingDeg: 360,
      eng1N1: 0,
      eng2N1: 0,
      flapsLabel: 'CLEAN',
      gearDown: false,
      speedbrake: false,
      fmaMode: '',
      alertLevel: 'nominal',
      alertText: '',
      runwayProgress: 0,
      glideslopeDev: 0,
      localizerDev: 0,
      windVectorKt: 0,
    };
  }

  const sorted = [...keyframes].sort((a, b) => a.time - b.time);

  if (timeSeconds <= sorted[0].time) {
    return sorted[0];
  }
  const last = sorted[sorted.length - 1];
  if (timeSeconds >= last.time) {
    return last;
  }

  let prev = sorted[0];
  let next = last;

  for (let i = 0; i < sorted.length - 1; i++) {
    if (timeSeconds >= sorted[i].time && timeSeconds <= sorted[i + 1].time) {
      prev = sorted[i];
      next = sorted[i + 1];
      break;
    }
  }

  const span = Math.max(0.0001, next.time - prev.time);
  const ratio = (timeSeconds - prev.time) / span;

  // Shortest-path heading interpolation across 360/0 boundary
  let headingDiff = next.headingDeg - prev.headingDeg;
  if (headingDiff > 180) headingDiff -= 360;
  if (headingDiff < -180) headingDiff += 360;
  const rawHeading = (prev.headingDeg + headingDiff * ratio + 360) % 360;

  return {
    time: timeSeconds,
    airspeedKt: Math.round(lerp(prev.airspeedKt, next.airspeedKt, ratio)),
    altitudeFt: Math.round(lerp(prev.altitudeFt, next.altitudeFt, ratio)),
    vsiFpm: Math.round(lerp(prev.vsiFpm, next.vsiFpm, ratio)),
    pitchDeg: Number(lerp(prev.pitchDeg, next.pitchDeg, ratio).toFixed(1)),
    rollDeg: Number(lerp(prev.rollDeg, next.rollDeg, ratio).toFixed(1)),
    headingDeg: Math.round(rawHeading === 0 ? 360 : rawHeading),
    eng1N1: Math.round(lerp(prev.eng1N1, next.eng1N1, ratio)),
    eng2N1: Math.round(lerp(prev.eng2N1, next.eng2N1, ratio)),
    flapsLabel: ratio >= 0.65 ? next.flapsLabel : prev.flapsLabel,
    gearDown: ratio >= 0.5 ? next.gearDown : prev.gearDown,
    speedbrake: ratio >= 0.5 ? next.speedbrake : prev.speedbrake,
    fmaMode: ratio >= 0.5 ? next.fmaMode : prev.fmaMode,
    alertLevel: ratio >= 0.35 ? next.alertLevel : prev.alertLevel,
    alertText: ratio >= 0.35 ? next.alertText : prev.alertText,
    runwayProgress: lerp(prev.runwayProgress, next.runwayProgress, ratio),
    glideslopeDev: lerp(prev.glideslopeDev, next.glideslopeDev, ratio),
    localizerDev: lerp(prev.localizerDev, next.localizerDev, ratio),
    windVectorKt: Math.round(lerp(prev.windVectorKt, next.windVectorKt, ratio)),
  };
}

export function getActiveChapter(
  chapters: CockpitVideoChapter[],
  timeSeconds: number
): { chapter: CockpitVideoChapter | null; index: number } {
  if (chapters.length === 0) return { chapter: null, index: -1 };

  for (let i = 0; i < chapters.length; i++) {
    const ch = chapters[i];
    const isLast = i === chapters.length - 1;
    if (
      (timeSeconds >= ch.startTime && timeSeconds < ch.endTime) ||
      (isLast && timeSeconds >= ch.startTime)
    ) {
      return { chapter: ch, index: i };
    }
  }

  return { chapter: chapters[0], index: 0 };
}

export function filterCockpitScenarios(
  scenarios: CockpitVideoScenario[],
  category: CockpitScenarioCategory | 'ALL',
  license: LicenseLevel | 'ALL',
  searchText: string
): CockpitVideoScenario[] {
  const normalizedSearch = searchText.trim().toLowerCase();

  return scenarios.filter((item) => {
    if (category !== 'ALL' && item.category !== category) return false;
    if (license !== 'ALL' && item.license !== license) return false;

    if (normalizedSearch.length > 0) {
      const haystack = `${item.code} ${item.title} ${item.subtitle} ${item.summary} ${item.aircraftType}`.toLowerCase();
      if (!haystack.includes(normalizedSearch)) return false;
    }

    return true;
  });
}

export function formatVideoTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function markVideoWatched(watchedIds: string[], videoId: string): string[] {
  if (watchedIds.includes(videoId)) return watchedIds;
  return [...watchedIds, videoId];
}

export function toggleVideoWatched(watchedIds: string[], videoId: string): string[] {
  if (watchedIds.includes(videoId)) {
    return watchedIds.filter((id) => id !== videoId);
  }
  return [...watchedIds, videoId];
}
