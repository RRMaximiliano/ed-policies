// Names like "PROGRESA/Oportunidades/Prospera" have no spaces. Allow a line
// break after each slash so narrow columns wrap there instead of overflowing.
export function PolicyName({ name }: { name: string }) {
  const parts = name.split('/');
  return (
    <>
      {parts.map((part, idx) => (
        <span key={idx}>
          {part}
          {idx < parts.length - 1 && (
            <>
              /<wbr />
            </>
          )}
        </span>
      ))}
    </>
  );
}
