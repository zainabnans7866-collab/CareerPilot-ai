export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 style={{ color: "#6366f1", fontWeight: 800 }}>
        CareerPilot AI
      </h2>

      <div style={{ display: "flex", gap: 20 }}>
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#stats">Stats</a>
      </div>

      <button className="btn">Get Started</button>
    </nav>
  );
}