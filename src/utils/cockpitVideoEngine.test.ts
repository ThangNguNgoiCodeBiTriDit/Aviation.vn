import assert from 'node:assert/strict';
import test from 'node:test';
import { COCKPIT_VIDEO_SCENARIOS } from '../data/cockpitVideos';
import { ICAO_CURRICULUM_MODULES, ICAO_ELIBRARY_EXPLORE_URL } from '../data/icaoCurriculum';
import { AVIATION_QUESTIONS } from '../data/questions';
import {
  filterCockpitScenarios,
  formatVideoTime,
  getActiveChapter,
  interpolateTelemetry,
  markVideoWatched,
  toggleVideoWatched,
} from './cockpitVideoEngine';

test('cockpit video scenarios maintain valid durations, chapters, source links, and linked questions', () => {
  assert.equal(COCKPIT_VIDEO_SCENARIOS.length, 10);
  const validQuestionIds = new Set(AVIATION_QUESTIONS.map((q) => q.id));

  for (const scenario of COCKPIT_VIDEO_SCENARIOS) {
    assert.ok(scenario.durationSeconds > 0, `${scenario.id} must have positive duration`);
    assert.ok(scenario.keyframes.length >= 4, `${scenario.id} must have >= 4 keyframes`);
    assert.ok(scenario.chapters.length >= 3, `${scenario.id} must have >= 3 chapters`);
    assert.equal(scenario.icaoSource.url, ICAO_ELIBRARY_EXPLORE_URL);
    assert.ok(
      scenario.youtubeRef.url.startsWith('https://www.youtube.com/results?search_query='),
      `${scenario.id} must have a valid YouTube search URL`
    );

    // Ensure every linked question ID actually exists in the question bank
    for (const qId of scenario.relatedQuestionIds) {
      assert.ok(
        validQuestionIds.has(qId),
        `${scenario.id} references unknown question ID ${qId}`
      );
    }

    // Ensure chapters cover [0, durationSeconds] contiguously
    assert.equal(scenario.chapters[0].startTime, 0);
    assert.equal(
      scenario.chapters[scenario.chapters.length - 1].endTime,
      scenario.durationSeconds
    );
  }
});

test('ICAO eLibrary curriculum modules have valid references, linked questions, and practical scenarios', () => {
  assert.equal(ICAO_CURRICULUM_MODULES.length, 10);
  const validQuestionIds = new Set(AVIATION_QUESTIONS.map((q) => q.id));

  for (const mod of ICAO_CURRICULUM_MODULES) {
    assert.equal(mod.elibraryUrl, ICAO_ELIBRARY_EXPLORE_URL);
    assert.ok(
      mod.youtubeSearchUrl.startsWith('https://www.youtube.com/results?search_query='),
      `${mod.id} must have a valid YouTube search URL`
    );
    assert.ok(mod.keyTheoryPoints.length >= 2, `${mod.id} must include theory points`);
    assert.ok(mod.practicalScenarios.length >= 2, `${mod.id} must include practical scenarios`);
    assert.ok(mod.linkedQuestionIds.length >= 2, `${mod.id} must link questions`);

    for (const qId of mod.linkedQuestionIds) {
      assert.ok(validQuestionIds.has(qId), `${mod.id} references unknown question ID ${qId}`);
    }
  }
});

test('interpolateTelemetry blends continuous PFD metrics and crosses 360/0 heading cleanly', () => {
  const sample = [
    {
      time: 0,
      airspeedKt: 100,
      altitudeFt: 0,
      vsiFpm: 0,
      pitchDeg: 0,
      rollDeg: 0,
      headingDeg: 350,
      eng1N1: 90,
      eng2N1: 90,
      flapsLabel: 'CONF 1',
      gearDown: true,
      speedbrake: false,
      fmaMode: 'MAN TOGA',
      alertLevel: 'nominal' as const,
      alertText: 'OK',
      runwayProgress: 0,
      glideslopeDev: 0,
      localizerDev: 0,
      windVectorKt: 0,
    },
    {
      time: 10,
      airspeedKt: 140,
      altitudeFt: 200,
      vsiFpm: 1000,
      pitchDeg: 10,
      rollDeg: 0,
      headingDeg: 10,
      eng1N1: 90,
      eng2N1: 20,
      flapsLabel: 'CONF 1',
      gearDown: false,
      speedbrake: false,
      fmaMode: 'SRS',
      alertLevel: 'warning' as const,
      alertText: 'ENG 2 FAIL',
      runwayProgress: 1,
      glideslopeDev: 0,
      localizerDev: 0,
      windVectorKt: 10,
    },
  ];

  const mid = interpolateTelemetry(sample, 5);
  assert.equal(mid.airspeedKt, 120);
  assert.equal(mid.altitudeFt, 100);
  assert.equal(mid.eng2N1, 55);
  assert.equal(mid.headingDeg, 360);
  assert.equal(mid.alertLevel, 'warning');
});

test('getActiveChapter, filterCockpitScenarios, formatVideoTime, and watched tracking work accurately', () => {
  const efato = COCKPIT_VIDEO_SCENARIOS[0];
  assert.equal(getActiveChapter(efato.chapters, 0).index, 0);
  assert.equal(getActiveChapter(efato.chapters, 14).index, 1);
  assert.equal(getActiveChapter(efato.chapters, efato.durationSeconds).index, 3);

  const weatherOnly = filterCockpitScenarios(
    COCKPIT_VIDEO_SCENARIOS,
    'Thời tiết & Khí động',
    'ALL',
    ''
  );
  assert.equal(weatherOnly.length, 3);
  assert.equal(weatherOnly[0].id, 'VID-03');

  const searchRto = filterCockpitScenarios(COCKPIT_VIDEO_SCENARIOS, 'ALL', 'ALL', 'RTO');
  assert.equal(searchRto.length, 1);
  assert.equal(searchRto[0].id, 'VID-02');

  assert.equal(formatVideoTime(65), '01:05');

  let watched = markVideoWatched([], 'VID-01');
  watched = markVideoWatched(watched, 'VID-01');
  assert.deepEqual(watched, ['VID-01']);

  watched = toggleVideoWatched(watched, 'VID-01');
  assert.deepEqual(watched, []);
});
