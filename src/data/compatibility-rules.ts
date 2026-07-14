import type { CompatibilityRule, PartId, TestId, TestOutcome, ToolId } from '../domain/types';

type Pair = readonly [TestOutcome, TestOutcome];
interface RuleMatrix {
  tool: ToolId;
  problems: string[];
  parts: PartId[];
  tests: [TestId, TestId];
  outcomes: Pair[];
}

const matrices: RuleMatrix[] = [
  { tool: 'glue-cap', problems: ['cap-rolls', 'cap-slips'], parts: ['hex-cap', 'small-wing', 'grip-ridges', 'large-wing'], tests: ['tilted-desk', 'one-hand-open'], outcomes: [['solved', 'solved'], ['solved', 'solved'], ['improved', 'solved'], ['solved', 'new-tradeoff']] },
  { tool: 'bag-zipper', problems: ['zip-small', 'zip-slips'], parts: ['large-loop', 'textured-tab', 'short-ribbon', 'extra-long-ribbon'], tests: ['bare-hand-grip', 'glove-grip'], outcomes: [['solved', 'solved'], ['solved', 'solved'], ['solved', 'improved'], ['solved', 'new-tradeoff']] },
  { tool: 'pencil-cup', problems: ['cup-tilts', 'cup-slides'], parts: ['wide-base', 'weighted-base', 'non-slip-pad', 'extra-wide-base'], tests: ['long-pencil-removal', 'desk-bump'], outcomes: [['solved', 'solved'], ['solved', 'solved'], ['improved', 'solved'], ['solved', 'new-tradeoff']] },
];

const feedbackIds: Record<TestId, Partial<Record<TestOutcome, string>>> = {
  'tilted-desk': { solved: 'glue-tilted-solved', improved: 'glue-tilted-improved' },
  'one-hand-open': { solved: 'glue-one-hand-solved', 'new-tradeoff': 'glue-one-hand-tradeoff' },
  'bare-hand-grip': { solved: 'zipper-bare-solved' },
  'glove-grip': { solved: 'zipper-glove-solved', improved: 'zipper-glove-improved', 'new-tradeoff': 'zipper-glove-tradeoff' },
  'long-pencil-removal': { solved: 'cup-pencil-solved', improved: 'cup-pencil-improved' },
  'desk-bump': { solved: 'cup-bump-solved', 'new-tradeoff': 'cup-bump-tradeoff' },
};

function feedbackFor(outcome: TestOutcome, testId: TestId) {
  const feedbackId = feedbackIds[testId][outcome];
  if (!feedbackId) throw new Error(`시험 결과 문구가 없습니다: ${testId}/${outcome}`);
  return feedbackId;
}

export const compatibilityRules: CompatibilityRule[] = matrices.flatMap(
  ({ tool, problems, parts: toolParts, tests, outcomes }) => problems.flatMap(
    (problemId) => toolParts.flatMap((partId, partIndex) => tests.map((testId, testIndex) => {
      const outcome = outcomes[partIndex][testIndex];
      return {
        scenarioId: tool, problemId, partId, testId, outcome,
        feedbackId: feedbackFor(outcome, testId),
        ...(outcome === 'new-tradeoff' ? { tradeoffId: tool === 'bag-zipper' ? '걸림' : '공간' } : {}),
      };
    })),
  ),
);
