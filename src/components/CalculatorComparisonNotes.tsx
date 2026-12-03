import notesByCalculator from '@/lib/calculator-comparison-notes.json';

export default function CalculatorComparisonNotes({ id }: { id: string }) {
  const notes = notesByCalculator[id as keyof typeof notesByCalculator];
  if (!notes) return null;

  return (
    <section
      aria-labelledby="calculator-comparison-notes-heading"
      data-calculator-comparison-notes={id}
    >
      <h2 id="calculator-comparison-notes-heading">{notes.heading}</h2>
      {notes.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {notes.sources.map(source => (
        <p key={source.href}><a href={source.href}>{source.label}</a></p>
      ))}
    </section>
  );
}
