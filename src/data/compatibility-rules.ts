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

function feedbackFor(outcome: TestOutcome, testIndex: number, tool: ToolId) {
  if (outcome === 'new-tradeoff') return tool === 'bag-zipper' ? 'tradeoff-snag' : 'tradeoff-space';
  if (outcome === 'improved') return testIndex === 0 ? 'improved-shape' : 'improved-grip';
  return testIndex === 0 ? 'solved-stable' : 'solved-grip';
}

export const compatibilityRules: CompatibilityRule[] = matrices.flatMap(
  ({ tool, problems, parts: toolParts, tests, outcomes }) => problems.flatMap(
    (problemId) => toolParts.flatMap((partId, partIndex) => tests.map((testId, testIndex) => {
      const outcome = outcomes[partIndex][testIndex];
      return {
        scenarioId: tool, problemId, partId, testId, outcome,
        feedbackId: feedbackFor(outcome, testIndex, tool),
        ...(outcome === 'new-tradeoff' ? { tradeoffId: tool === 'bag-zipper' ? '걸림' : '공간' } : {}),
      };
    })),
  ),
);
