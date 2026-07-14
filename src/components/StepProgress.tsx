import type { AppStage } from '../domain/types';

const steps = [
  { label: '살펴보기', stages: ['start', 'tool-pick', 'observe'] },
  { label: '바꾸기', stages: ['redesign'] },
  { label: '시험하기', stages: ['test'] },
  { label: '설명하기', stages: ['revise', 'prescription'] },
];

export function StepProgress({ stage }: { stage: AppStage }) {
  const active = Math.max(0, steps.findIndex((step) => step.stages.includes(stage)));
  return (
    <ol className="steps" aria-label="활동 단계">
      {steps.map((step, index) => (
        <li key={step.label} className={index === active ? 'active' : index < active ? 'done' : ''} aria-current={index === active ? 'step' : undefined}>
          <span>{index < active ? '✓' : index + 1}</span>{step.label}
        </li>
      ))}
    </ol>
  );
}
