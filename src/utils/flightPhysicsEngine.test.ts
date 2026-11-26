import test from 'node:test';
import assert from 'node:assert/strict';
import { COCKPIT_VIDEO_SCENARIOS } from '../data/cockpitVideos';
import { FLIGHT_PHYSICS_TOPICS } from '../data/flightPhysics';
import { AVIATION_QUESTIONS } from '../data/questions';
import {
  computeDensityAndTas,
  computeDragBreakdown,
  computeKineticEnergyRatio,
  computeTurnPhysics,
} from './flightPhysicsEngine';

test('computeTurnPhysics calculates load factor G and accelerated stall speed accurately', () => {
  const level = computeTurnPhysics(0, 55);
  assert.equal(level.loadFactorG, 1);
  assert.equal(level.stallSpeedKt, 55);
  assert.equal(level.stallIncreasePercent, 0);

  const bank60 = computeTurnPhysics(60, 55);
  assert.equal(bank60.loadFactorG, 2);
  assert.equal(bank60.stallSpeedKt, 78); // 55 * sqrt(2) = 77.78 -> 78
  assert.equal(bank60.stallIncreasePercent, 41);
});

test('computeDensityAndTas reflects thinner air at higher density altitude', () => {
  const seaLevel = computeDensityAndTas(100, 0);
  assert.equal(seaLevel.densityRatioPercent, 100);
  assert.equal(seaLevel.tasKt, 100);
  assert.equal(seaLevel.takeoffRunMultiplier, 1);

  const highDa = computeDensityAndTas(100, 10000);
  assert.ok(highDa.densityRatioPercent < 80);
  assert.ok(highDa.tasKt > 110);
  assert.ok(highDa.takeoffRunMultiplier > 1.4);
});

test('computeDragBreakdown identifies L/D max split and backside of power curve', () => {
  const bestGlide = computeDragBreakdown(85, 85);
  assert.equal(bestGlide.inducedSharePercent, 50);
  assert.equal(bestGlide.parasiteSharePercent, 50);
  assert.equal(bestGlide.isBacksideOfPowerCurve, false);

  const slowFlight = computeDragBreakdown(65, 85);
  assert.equal(slowFlight.isBacksideOfPowerCurve, true);
  assert.ok(slowFlight.inducedSharePercent > slowFlight.parasiteSharePercent);

  const cruise = computeDragBreakdown(120, 85);
  assert.equal(cruise.isBacksideOfPowerCurve, false);
  assert.ok(cruise.parasiteSharePercent > cruise.inducedSharePercent);
});

test('computeKineticEnergyRatio scales with speed squared', () => {
  assert.equal(computeKineticEnergyRatio(1), 1);
  assert.equal(computeKineticEnergyRatio(1.1), 1.21);
  assert.equal(computeKineticEnergyRatio(1.2), 1.44);
});

test('FLIGHT_PHYSICS_TOPICS integrity: 6 modules with valid question and cockpit video links', () => {
  assert.equal(FLIGHT_PHYSICS_TOPICS.length, 6);

  const questionIds = new Set(AVIATION_QUESTIONS.map((q) => q.id));
  const videoIds = new Set(COCKPIT_VIDEO_SCENARIOS.map((v) => v.id));

  for (const topic of FLIGHT_PHYSICS_TOPICS) {
    assert.ok(topic.formula.length > 5);
    assert.ok(topic.cockpitApplicationVi.length >= 3);
    assert.ok(topic.linkedQuestionIds.length >= 3);
    for (const qId of topic.linkedQuestionIds) {
      assert.ok(questionIds.has(qId), `Missing linked question ${qId} in ${topic.id}`);
    }
    if (topic.relatedVideoId) {
      assert.ok(videoIds.has(topic.relatedVideoId), `Missing video ${topic.relatedVideoId} in ${topic.id}`);
    }
  }
});
