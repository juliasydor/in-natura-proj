type Props = { id: string; message?: string };

export function FieldError({ id, message }: Props) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-label leading-snug font-medium text-[#b3261e]">
      {message}
    </p>
  );
}
