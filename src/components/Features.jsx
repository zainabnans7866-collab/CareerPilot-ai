import { useState } from "react";

export default function Features() {
  const [open, setOpen] = useState(null);

  const data = [
    { title: "AI Resume", desc: "Build resume instantly" },
    { title: "Job Tracker", desc: "Track applications easily" },
    { title: "Analytics", desc: "Career insights" },
    { title: "Interview Prep", desc: "Practice questions" }
  ];

  return (
    <section id="features" style={{ textAlign: "center", padding: 50 }}>
      <h2>Features</h2>

      <div className="grid">
        {data.map((item, i) => (
          <div
            key={i}
            className="card"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <h3>{item.title}</h3>

            {open === i && (
              <p style={{ marginTop: 10, color: "#475569" }}>
                {item.desc}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}