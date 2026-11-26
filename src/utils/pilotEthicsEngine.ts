import {
  EthicsDilemmaScenario,
  PilotEthicsPillar,
  PilotEthicsPrinciple,
} from '../types/aviation';

export interface EthicsEvaluationResult {
  isExemplary: boolean;
  verdictLabel: string;
  feedbackVi: string;
  principleRef: string;
}

export interface EthicsDilemmaProgress {
  completedCount: number;
  exemplaryCount: number;
  totalCount: number;
}

export function filterPilotEthicsPrinciples(
  principles: PilotEthicsPrinciple[],
  pillar: PilotEthicsPillar | 'ALL',
  search: string
): PilotEthicsPrinciple[] {
  const q = search.trim().toLowerCase();
  return principles.filter((item) => {
    if (pillar !== 'ALL' && item.pillar !== pillar) return false;
    if (!q) return true;
    const text = [
      item.code,
      item.standardRef,
      item.titleVi,
      item.summaryVi,
      ...item.coreValuesVi,
      ...item.cockpitPracticeVi,
      item.redLineVi,
    ]
      .join(' ')
      .toLowerCase();
    return text.includes(q);
  });
}

export function evaluateEthicsDilemma(
  dilemma: EthicsDilemmaScenario,
  optionIndex: number
): EthicsEvaluationResult {
  const chosen = dilemma.options[optionIndex] ?? dilemma.options[0];
  return {
    isExemplary: chosen.isExemplary,
    verdictLabel: chosen.isExemplary
      ? 'Quyết định chuẩn mực Đạo đức & An toàn'
      : 'Rủi ro vi phạm Đạo đức & An toàn bay',
    feedbackVi: chosen.consequenceVi,
    principleRef: dilemma.principleRef,
  };
}

export function computeEthicsProgress(
  dilemmas: EthicsDilemmaScenario[],
  selections: Record<string, number>
): EthicsDilemmaProgress {
  let completedCount = 0;
  let exemplaryCount = 0;

  for (const d of dilemmas) {
    const idx = selections[d.id];
    if (idx !== undefined && d.options[idx]) {
      completedCount += 1;
      if (d.options[idx].isExemplary) {
        exemplaryCount += 1;
      }
    }
  }

  return {
    completedCount,
    exemplaryCount,
    totalCount: dilemmas.length,
  };
}
