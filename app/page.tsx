import Link from "next/link";

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#EEE4DA",
        padding: "60px 20px",
        fontFamily: "Arial, sans-serif",
        color: "#4D0E13",
      }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
        <h1
          style={{
            fontFamily: "Impact, Haettenschweiler, Arial Black, sans-serif",
            fontSize: "80px",
            marginBottom: "10px",
            color: "#4D0E13",
            letterSpacing: "2px",
          }}
        >
          HOMIES
        </h1>

        <p
          style={{
            fontSize: "20px",
            marginBottom: "50px",
            color: "#4D0E13",
          }}
        >
          Trova coinquilini e stanze a Venezia, in modo semplice.
        </p>

        <div style={{ display: "flex", gap: 20, justifyContent: "center" }}>
          <Link
            href="/how-it-works"
            style={{
              backgroundColor: "#C8A49F",
              padding: "16px 28px",
              borderRadius: "14px",
              textDecoration: "none",
              color: "#4D0E13",
              fontWeight: "bold",
              fontSize: "16px",
            }}
          >
            Come funziona
          </Link>

          <Link
            href="/ads"
            style={{
              backgroundColor: "#4D0E13",
              padding: "16px 28px",
              borderRadius: "14px",
              textDecoration: "none",
              color: "#EEE4DA",
              fontWeight: "bold",
              fontSize: "16px",
            }}
          >
            Vedi annunci
          </Link>
        </div>
      </div>
    </main>
  );
}