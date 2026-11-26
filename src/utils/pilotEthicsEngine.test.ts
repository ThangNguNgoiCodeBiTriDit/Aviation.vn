import test from 'node:test';
import assert from 'node:assert/strict';
import { COCKPIT_VIDEO_SCENARIOS } from '../data/cockpitVideos';
import { PILOT_ETHICS_DILEMMAS, PILOT_ETHICS_PRINCIPLES } from '../data/pilotEthics';
import { AVIATION_QUESTIONS } from '../data/questions';
import {
  computeEthicsProgress,
  evaluateEthicsDilemma,
  filterPilotEthicsPrinciples,
} from './pilotEthicsEngine';

test('filterPilotEthicsPrinciples filters by pillar and search query', () => {
  const crmModules = filterPilotEthicsPrinciples(
    PILOT_ETHICS_PRINCIPLES,
    'CRM & Trách nhiệm Đồng đội',
    ''
  );
  assert.equal(crmModules.length, 1);
  assert.equal(crmModules[0].id, 'ETH-05');

  const imsafeSearch = filterPilotEthicsPrinciples(PILOT_ETHICS_PRINCIPLES, 'ALL', 'IMSAFE');
  assert.equal(imsafeSearch.length, 1);
  assert.equal(imsafeSearch[0].id, 'ETH-03');
});

test('evaluateEthicsDilemma distinguishes exemplary choices from safety/ethics violations', () => {
  const sim1 = PILOT_ETHICS_DILEMMAS[0];
  const risky = evaluateEthicsDilemma(sim1, 0);
  assert.equal(risky.isExemplary, false);
  assert.match(risky.verdictLabel, /Rủi ro/i);

  const exemplary = evaluateEthicsDilemma(sim1, 1);
  assert.equal(exemplary.isExemplary, true);
  assert.match(exemplary.verdictLabel, /chuẩn mực/i);
});

test('computeEthicsProgress tracks completed and exemplary dilemmas accurately', () => {
  const empty = computeEthicsProgress(PILOT_ETHICS_DILEMMAS, {});
  assert.equal(empty.totalCount, 4);
  assert.equal(empty.completedCount, 0);
  assert.equal(empty.exemplaryCount, 0);

  const partial = computeEthicsProgress(PILOT_ETHICS_DILEMMAS, {
    'ETH-SIM-01': 1, // exemplary
    'ETH-SIM-02': 1, // non-exemplary
  });
  assert.equal(partial.completedCount, 2);
  assert.equal(partial.exemplaryCount, 1);
});

test('PILOT_ETHICS_PRINCIPLES and PILOT_ETHICS_DILEMMAS integrity check', () => {
  assert.equal(PILOT_ETHICS_PRINCIPLES.length, 6);
  assert.equal(PILOT_ETHICS_DILEMMAS.length, 4);

  const questionIds = new Set(AVIATION_QUESTIONS.map((q) => q.id));
  const videoIds = new Set(COCKPIT_VIDEO_SCENARIOS.map((v) => v.id));

  for (const item of PILOT_ETHICS_PRINCIPLES) {
    assert.ok(item.coreValuesVi.length >= 3);
    assert.ok(item.cockpitPracticeVi.length >= 3);
    assert.ok(item.linkedQuestionIds.length >= 3);
    for (const qId of item.linkedQuestionIds) {
      assert.ok(questionIds.has(qId), `Missing linked question ${qId} in ${item.id}`);
    }
    if (item.relatedVideoId) {
      assert.ok(videoIds.has(item.relatedVideoId), `Missing video ${item.relatedVideoId} in ${item.id}`);
    }
  }

  for (const d of PILOT_ETHICS_DILEMMAS) {
    const exemplaryCount = d.options.filter((o) => o.isExemplary).length;
    assert.equal(exemplaryCount, 1, `Dilemma ${d.id} must have exactly 1 exemplary option`);
  }
});
