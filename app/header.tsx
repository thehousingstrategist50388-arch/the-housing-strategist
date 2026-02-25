import Link from "next/link";

export default function Header() {
  return (
    <header style={{ borderBottom: "1px solid #eee", padding: "16px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between" }}>
        <a href="/" style={{ fontWeight: 600 }}>The Housing Strategist</a>
        <nav style={{ display: "flex", gap: 16 }}>
          <a href="/resources">Resources</a>
          <a href="/newsletter">Newsletter</a>
        </nav>
      </div>
    </header>
  );
}