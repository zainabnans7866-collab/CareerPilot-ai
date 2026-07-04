export default function Stats() {
  return (
    <section id="stats" style={{
      display: "flex",
      justifyContent: "center",
      gap: 20,
      padding: 50,
      flexWrap: "wrap"
    }}>
      {[
        ["10K+", "Students"],
        ["50K+", "Applications"],
        ["95%", "Success"]
      ].map((item, i) => (
        <div key={i} className="card" style={{ width: 200, textAlign: "center" }}>
          <h2 style={{ color: "#6366f1" }}>{item[0]}</h2>
          <p>{item[1]}</p>
        </div>
      ))}
    </section>
  );
}