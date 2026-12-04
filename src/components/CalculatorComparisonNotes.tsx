import notesByCalculator from '@/lib/calculator-comparison-notes.json';

export default function CalculatorComparisonNotes({ id }: { id: string }) {
  const notes = notesByCalculator[id as keyof typeof notesByCalculator];
  if (!notes) return null;
  const comparison = 'comparison' in notes ? notes.comparison : undefined;

  return (
    <section
      aria-labelledby="calculator-comparison-notes-heading"
      data-calculator-comparison-notes={id}
    >
      <h2 id="calculator-comparison-notes-heading">{notes.heading}</h2>
      {notes.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {comparison && <>
        <p>{comparison.introduction}</p>
        <p>On smaller screens, scroll the table horizontally to compare all columns.</p>
        <div className="table-scroll" style={{ maxHeight: 'none' }} role="region" tabIndex={0} aria-labelledby="calculator-comparison-caption" aria-describedby="calculator-comparison-evidence">
          <table style={{ whiteSpace: 'normal', tableLayout: 'fixed', minWidth: '42rem' }}>
            <caption id="calculator-comparison-caption">{comparison.caption}</caption>
            <thead><tr>{comparison.headers.map(header => <th scope="col" key={header} style={{ textAlign: 'left' }}>{header}</th>)}</tr></thead>
            <tbody>{comparison.rows.map(([feature, ...cells]) => <tr key={feature}>
              <th scope="row" style={{ textAlign: 'left', verticalAlign: 'top' }}>{feature}</th>
              {cells.map((cell, index) => <td key={index} style={{ textAlign: 'left', verticalAlign: 'top' }}>{cell}</td>)}
            </tr>)}</tbody>
          </table>
        </div>
        <p id="calculator-comparison-evidence">{comparison.evidenceNote}</p>
      </>}
      {notes.sources.map(source => (
        <p key={source.href}><a href={source.href}>{source.label}</a></p>
      ))}
      {comparison && <>
        <h3>{comparison.reference.heading}</h3>
        <p><a href={comparison.reference.href}>{comparison.reference.label}</a> {comparison.reference.text}</p>
        {comparison.sections.map(section => <section key={section.heading}>
          <h3>{section.heading}</h3><p>{section.text}</p>
          {'link' in section && section.link && <p><a href={section.link.href}>{section.link.label}</a></p>}
        </section>)}
      </>}
    </section>
  );
}
