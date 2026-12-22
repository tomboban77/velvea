import Link from "next/link";

// Root fallback 404 (renders inside the root <html>/<body> layout). Outside the
// locale layout, so no Tailwind component classes: brand plum and the 4px radius by hand.
export default function RootNotFound() {
  return (
    <div style={{ minHeight: "70vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "4rem 1.5rem", fontFamily: "var(--font-manrope), system-ui, sans-serif" }}>
      <p style={{ fontFamily: "var(--font-fraunces), serif", fontSize: "4rem", color: "#4c1169", margin: 0 }}>404</p>
      <h1 style={{ fontFamily: "var(--font-fraunces), serif", fontSize: "1.75rem", marginTop: "0.5rem" }}>Page not found</h1>
      <Link href="/" style={{ marginTop: "1.5rem", background: "#4c1169", color: "#fff", padding: "0.8rem 1.5rem", borderRadius: "4px", textDecoration: "none", fontWeight: 600 }}>
        Go home
      </Link>
    </div>
  );
}
