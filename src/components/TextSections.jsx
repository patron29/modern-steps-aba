// The text sections and questions shared by the city and service pages.
export function TextSections({ sections }) {
  return sections.map((s) => (
    <section key={s.heading} className="row">
      <h2>{s.heading}</h2>
      <div className="space-y-4">
        {s.body && <p>{s.body}</p>}
        {s.bullets && (
          <ul className="bullets">
            {s.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  ));
}

export function CommonQuestions({ faqs }) {
  return (
    <section className="row">
      <h2>Common Questions</h2>
      <div className="space-y-7">
        {faqs.map((f) => (
          <div key={f.q}>
            <h3 className="mb-1">{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
