import { Button } from "@/components/atoms/Button";

type Props = {
  onBack?: () => void;
  /** Sem `onNext`, o botão envia o formulário em volta. */
  onNext?: () => void;
  disabled?: boolean;
  nextLabel?: string;
};

export function StepActions({ onBack, onNext, disabled, nextLabel = "Continuar" }: Props) {
  return (
    <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
      {onBack ? (
        <Button variant="ghost" onClick={onBack}>
          Voltar
        </Button>
      ) : (
        <span />
      )}
      <Button
        variant="primary"
        size="lg"
        type={onNext ? "button" : "submit"}
        onClick={onNext}
        disabled={disabled}
      >
        {nextLabel}
      </Button>
    </div>
  );
}
