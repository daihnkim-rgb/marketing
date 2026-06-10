import Hero from "../components/Hero";
import CaseStudy from "../components/CaseStudy";
import Workflow from "../components/Workflow";
import LiveWorkflow from "../components/LiveWorkflow";

export default function Home() {
  return (
    <main
      style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: "32px 20px 80px",
        display: "flex",
        flexDirection: "column",
        gap: 28,
      }}
    >
      <Hero />
      <CaseStudy />
      <Workflow />
      <LiveWorkflow />
      <footer
        style={{
          textAlign: "center",
          fontSize: 12,
          color: "#9180AC",
          paddingTop: 24,
        }}
      >
        © 2026 daihn.kim · Built with Next.js
      </footer>
    </main>
  );
}
