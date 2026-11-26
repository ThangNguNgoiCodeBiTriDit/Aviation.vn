import test from 'node:test';
import assert from 'node:assert/strict';
import { AVIATION_LAW_MODULES } from '../data/aviationLaw';
import { COCKPIT_VIDEO_SCENARIOS } from '../data/cockpitVideos';
import { AVIATION_QUESTIONS } from '../data/questions';
import {
  filterAviationLawModules,
  getAirspaceRules,
  RIGHT_OF_WAY_RULES,
} from './aviationLawEngine';

test('getAirspaceRules returns accurate ICAO Annex 11 parameters for A-G classes', () => {
  const classA = getAirspaceRules('A', true);
  assert.match(classA.flightRulesAllowed, /Chỉ cho phép bay bằng thiết bị/i);
  assert.match(classA.vfrVisibilityMin, /cấm VFR/i);

  const classCLow = getAirspaceRules('C', false);
  assert.match(classCLow.vfrVisibilityMin, /5 km/);
  assert.match(classCLow.speedLimitKt, /250 kt/);

  const classCHigh = getAirspaceRules('C', true);
  assert.match(classCHigh.vfrVisibilityMin, /8 km/);

  const classG = getAirspaceRules('G', false);
  assert.match(classG.atcClearanceRequired, /Không yêu cầu huấn lệnh/i);
});

test('RIGHT_OF_WAY_RULES covers all 5 ICAO Annex 2 priority scenarios', () => {
  assert.equal(RIGHT_OF_WAY_RULES.length, 5);
  const headOn = RIGHT_OF_WAY_RULES.find((r) => r.id === 'head-on');
  assert.ok(headOn);
  assert.match(headOn.pilotActionVi, /PHẢI/);
});

test('filterAviationLawModules filters by category and Vietnamese/legal keywords', () => {
  const vnModules = filterAviationLawModules(
    AVIATION_LAW_MODULES,
    'Luật HKDD Việt Nam & CAAV',
    ''
  );
  assert.equal(vnModules.length, 1);
  assert.equal(vnModules[0].id, 'LAW-02');

  const tokyoModules = filterAviationLawModules(AVIATION_LAW_MODULES, 'ALL', 'Tokyo');
  assert.equal(tokyoModules.length, 1);
  assert.equal(tokyoModules[0].id, 'LAW-05');
});

test('AVIATION_LAW_MODULES integrity: 6 modules with valid questions and cockpit videos', () => {
  assert.equal(AVIATION_LAW_MODULES.length, 6);
  const questionIds = new Set(AVIATION_QUESTIONS.map((q) => q.id));
  const videoIds = new Set(COCKPIT_VIDEO_SCENARIOS.map((v) => v.id));

  for (const mod of AVIATION_LAW_MODULES) {
    assert.ok(mod.keyProvisionsVi.length >= 3);
    assert.ok(mod.pilotComplianceVi.length >= 3);
    assert.ok(mod.linkedQuestionIds.length >= 2);
    for (const qId of mod.linkedQuestionIds) {
      assert.ok(questionIds.has(qId), `Missing linked question ${qId} in ${mod.id}`);
    }
    if (mod.relatedVideoId) {
      assert.ok(videoIds.has(mod.relatedVideoId), `Missing video ${mod.relatedVideoId} in ${mod.id}`);
    }
  }
});
