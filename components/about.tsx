export default function About() {
  return (
    <section className="frame profile" id="about">
      <div>
        <h2>About me</h2>
        <p>
          I’m a computer science student at Inderprastha Engineering College,
          graduating in 2027. At AlgoBorne I work on AlgoMS, a platform for
          managing hiring, HR and project delivery.
        </p>
        <p>
          My work spans reusable React components, REST APIs and PostgreSQL
          access rules that keep each company’s data separate.
        </p>
        <div className="jump">
          <a href="#education">Education ↗</a>
          <a href="#achievements">Achievements ↗</a>
          <a href="#certificates">Certificates ↗</a>
        </div>
      </div>
      <dl>
        {[
          ["350+", "LeetCode problems solved"],
          ["15+", "National hackathons"],
          ["2", "Development internships"],
        ].map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
