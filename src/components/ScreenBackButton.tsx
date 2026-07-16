interface Props {
  onBack: () => void;
  label?: string;
}

export function ScreenBackButton({ onBack, label = '이전으로' }: Props) {
  return <button type="button" className="screen-back-button" onClick={onBack}><span aria-hidden="true">←</span> {label}</button>;
}
