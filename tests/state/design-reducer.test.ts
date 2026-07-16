import { describe, expect, it } from 'vitest';
import { designReducer, initialState } from '../../src/app/design-reducer';
import { evaluateDesign } from '../../src/domain/test-engine';

const observed = designReducer(designReducer(designReducer(initialState, { type: 'START' }), { type: 'SELECT_TOOL', scenarioId: 'glue-cap' }), { type: 'SELECT_HOTSPOT', hotspotId: 'cap-shape' });
const redesign = designReducer(observed, { type: 'SELECT_PROBLEM', problemId: 'cap-rolls' });

describe('design reducer', () => {
  it('starts without student data or a selected tool', () => expect(initialState.scenarioId).toBeNull());
  it('prevents skipping hotspot evidence and redesign stages', () => expect(designReducer(initialState, { type: 'SELECT_PART', partId: 'hex-cap' })).toBe(initialState));
  it('clears lower selections when the tool hotspot or problem changes', () => expect(designReducer(redesign, { type: 'SELECT_HOTSPOT', hotspotId: 'cap-surface' }).problemId).toBeNull());
  it('requires the promise before tests', () => expect(designReducer(designReducer(redesign, { type: 'SELECT_PART', partId: 'hex-cap' }), { type: 'BEGIN_TESTS' }).stage).toBe('redesign'));
  it('does not duplicate repeated test runs', () => {
    const ready = designReducer(designReducer(designReducer(redesign, { type: 'CHECK_PROMISE', checked: true }), { type: 'SELECT_PART', partId: 'hex-cap' }), { type: 'BEGIN_TESTS' });
    const result = evaluateDesign('glue-cap', 'cap-rolls', 'hex-cap')[0];
    const once = designReducer(ready, { type: 'RUN_TEST', result });
    expect(designReducer(once, { type: 'RUN_TEST', result })).toBe(once);
  });
  it('clears current test runs but keeps completed attempts when the part changes', () => {
    const state = { ...redesign, attempts: [{ problemId: 'cap-rolls', partId: 'hex-cap' as const, results: evaluateDesign('glue-cap', 'cap-rolls', 'hex-cap') }], currentTestRuns: { 'tilted-desk': evaluateDesign('glue-cap', 'cap-rolls', 'hex-cap')[0] } };
    const changed = designReducer(state, { type: 'SELECT_PART', partId: 'small-wing' });
    expect(changed.attempts).toHaveLength(1); expect(changed.currentTestRuns).toEqual({});
  });
  it('resets the full session without browser storage', () => expect(designReducer(redesign, { type: 'RESET' })).toEqual(initialState));
  it('goes back one app step while preserving useful selections', () => {
    const testing = designReducer(designReducer(designReducer(redesign, { type: 'CHECK_PROMISE', checked: true }), { type: 'SELECT_PART', partId: 'hex-cap' }), { type: 'BEGIN_TESTS' });
    const back = designReducer(testing, { type: 'GO_BACK' });
    expect(back.stage).toBe('redesign');
    expect(back.selectedPartId).toBe('hex-cap');
    expect(back.promiseChecked).toBe(true);
  });
  it('does not duplicate a completed attempt when reviewing test results again', () => {
    const results = evaluateDesign('glue-cap', 'cap-rolls', 'hex-cap');
    const completed = {
      ...redesign,
      stage: 'revise' as const,
      selectedPartId: 'hex-cap' as const,
      currentTestRuns: Object.fromEntries(results.map((result) => [result.testId, result])),
      attempts: [{ problemId: 'cap-rolls', partId: 'hex-cap' as const, results }],
    };
    const reviewing = designReducer(completed, { type: 'GO_BACK' });
    expect(reviewing.attempts).toHaveLength(0);
    const confirmed = designReducer(reviewing, { type: 'COMPLETE_ATTEMPT', attempt: completed.attempts[0] });
    expect(confirmed.attempts).toHaveLength(1);
    expect(confirmed.stage).toBe('revise');
  });
});
