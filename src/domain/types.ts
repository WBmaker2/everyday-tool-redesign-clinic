export type ToolId = 'glue-cap' | 'bag-zipper' | 'pencil-cup';
export type PartId =
  | 'hex-cap' | 'small-wing' | 'grip-ridges' | 'large-wing'
  | 'large-loop' | 'textured-tab' | 'short-ribbon' | 'extra-long-ribbon'
  | 'wide-base' | 'weighted-base' | 'non-slip-pad' | 'extra-wide-base';
export type HotspotId =
  | 'cap-shape' | 'cap-surface' | 'zipper-pull-size'
  | 'zipper-pull-surface' | 'cup-base-balance' | 'cup-base-grip';
export type TestId =
  | 'tilted-desk' | 'one-hand-open' | 'bare-hand-grip'
  | 'glove-grip' | 'long-pencil-removal' | 'desk-bump';
export type DesignAxis = 'shape' | 'function' | 'surface-material';
export type TestOutcome = 'solved' | 'improved' | 'new-tradeoff';
export type AppStage = 'start' | 'tool-pick' | 'observe' | 'redesign' | 'test' | 'revise' | 'prescription';

export interface ProblemOption {
  id: string;
  hotspotId: HotspotId;
  primaryTestId: TestId;
  title: string;
  whoPhrase: string;
  whenPhrase: string;
  evidencePhrase: string;
  prescriptionProblemPhrase: string;
}

export interface TestCondition {
  id: TestId;
  label: string;
  instruction: string;
  baselineObservationId: string;
  baselineResult: string;
  constraintIds: string[];
}

export interface ToolScenario {
  id: ToolId;
  title: string;
  emoji: string;
  useScene: string;
  fictionalUserNeed: string;
  problems: ProblemOption[];
  tests: TestCondition[];
  constraints: string[];
}

export interface PartOption {
  id: PartId;
  toolId: ToolId;
  axis: DesignAxis;
  shortLabel: string;
  ariaLabel: string;
  effect: string;
  changePhrase: string;
  testIntro: string;
}

export interface Feedback {
  id: string;
  effect: string;
  remaining: string;
  followUpTestId?: TestId;
}
export interface CompatibilityRule {
  scenarioId: ToolId;
  problemId: string;
  partId: PartId;
  testId: TestId;
  outcome: TestOutcome;
  feedbackId: string;
  tradeoffId?: string;
}
export interface TestResultRecord {
  testId: TestId;
  baselineObservationId: string;
  outcome: TestOutcome;
  feedbackId: string;
  tradeoffId?: string;
}
export interface DesignAttempt {
  problemId: string;
  partId: PartId;
  results: readonly [TestResultRecord, TestResultRecord];
}
export interface DesignState {
  stage: AppStage;
  scenarioId: ToolId | null;
  selectedHotspotId: HotspotId | null;
  problemId: string | null;
  selectedPartId: PartId | null;
  currentTestRuns: Partial<Record<TestId, TestResultRecord>>;
  attempts: readonly DesignAttempt[];
  promiseChecked: boolean;
}
