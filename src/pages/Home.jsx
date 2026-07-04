import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Features from "../components/Features";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <section style={{ textAlign: "center", padding: 50 }}>
        <h2>Why CareerPilot AI?</h2>
        <p>All-in-one AI platform for students to grow careers faster.</p>
      </section>

      <Stats />

      <section style={{ textAlign: "center", padding: 50 }}>
        <h2>How it works</h2>
        <p>Track → Improve → Apply → Get hired</p>
      </section>

      <Features />
    </>
  );
}