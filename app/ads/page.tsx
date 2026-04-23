import Link from "next/link";

const ads = [
  {
    title: "Stanza singola luminosa",
    zone: "Dorsoduro",
    price: "€550/mese",
    type: "Singola",
    link: "https://forms.gle/INSERISCIQUIILTUOLINK",
  },
  {
    title: "Camera doppia economica",
    zone: "Cannaregio",
    price: "€350/mese",
    type: "Doppia",
    link: "https://forms.gle/INSERISCIQUIILTUOLINK",
  },
];

export default function AdsPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#EEE4DA",
        padding: "50px 20px",
        fontFamily: "Arial, sans-serif",
        color: "#4D0E13",
      }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <h1
          style={{
            fontFamily: "Impact, Haettenschweiler, Arial Black, sans-serif",
            fontSize: "60px",
            marginBottom: "30px",
          }}
        >
          Annunci
        </h1>

        <div style={{ display: "grid", gap: 20 }}>
          {ads.map((ad, i) => (
            <div
              key={i}
              style={{
                backgroundColor: "#D8C4AC",
                padding: "20px",
                borderRadius: "18px",
              }}
            >
              <h2 style={{ marginBottom: "10px", fontSize: "24px" }}>
                {ad.title}
              </h2>

              <p style={{ margin: 0 }}>
                <b>Zona:</b> {ad.zone}
              </p>
              <p style={{ margin: 0 }}>
                <b>Tipo:</b> {ad.type}
              </p>
              <p style={{ margin: "0 0 15px 0" }}>
                <b>Prezzo:</b> {ad.price}
              </p>

              <a
                href={ad.link}
                target="_blank"
                style={{
                  backgroundColor: "#4D0E13",
                  padding: "12px 18px",
                  borderRadius: "12px",
                  textDecoration: "none",
                  color: "#EEE4DA",
                  fontWeight: "bold",
                  display: "inline-block",
                }}
              >
                Candidati (Google Form)
              </a>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "40px" }}>
          <Link
            href="/"
            style={{
              backgroundColor: "#C8A49F",
              padding: "14px 22px",
              borderRadius: "14px",
              textDecoration: "none",
              color: "#4D0E13",
              fontWeight: "bold",
            }}
          >
            Torna alla home
          </Link>
        </div>
      </div>
    </main>
  );
}