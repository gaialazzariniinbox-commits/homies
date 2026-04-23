import Link from "next/link";

export default function HowItWorksPage() {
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
            marginBottom: "25px",
            textAlign: "center",
            letterSpacing: "1px",
          }}
        >
          How it works
        </h1>

        <div
          style={{
            backgroundColor: "#D8C4AC",
            padding: "30px",
            borderRadius: "20px",
            lineHeight: "1.8",
            fontSize: "18px",
          }}
        >
          <p style={{ marginTop: 0 }}>
            Benvenuto su <b>Homies</b>.
          </p>

          <p>
            Homies è una piattaforma pensata per aiutare gli <b>studenti che
            cercano casa a Venezia</b> a trovare non solo una stanza, ma anche le
            persone giuste con cui condividere la convivenza.
          </p>

          <p>
            Trovare casa spesso significa rispondere a decine di annunci senza
            sapere nulla su chi vivrà già lì o su chi sta cercando la stessa
            stanza. Questo rende tutto più stressante e spesso porta a
            convivenze poco compatibili.
          </p>

          <p>
            Con Homies vogliamo rendere la ricerca più semplice e più umana.
          </p>

          <h2 style={{ marginTop: "30px", fontSize: "26px" }}>🏠 Come funziona</h2>

          <p>
            <b>1.</b> Pubblicheremo annunci di stanze e appartamenti disponibili
            a Venezia. Ogni annuncio contiene informazioni utili come zona,
            prezzo, caratteristiche della casa e preferenze richieste.
          </p>

          <p>
            <b>2.</b> Se un annuncio ti interessa, puoi candidarti tramite un
            form. Ti verrà chiesto di inserire alcune informazioni base (età,
            università, budget) e qualche dettaglio sul tuo stile di vita
            (abitudini, livello di socialità, pulizia, orari, interessi, ecc.).
          </p>

          <p>
            <b>3.</b> Noi analizziamo le candidature e facciamo un matching
            manuale. Nella fase iniziale, il matching viene fatto direttamente
            dal nostro team, per individuare persone compatibili e creare gruppi
            equilibrati.
          </p>

          <p>
            <b>4.</b> Se c’è un buon match, mettiamo in contatto gli studenti e
            il proprietario. Una volta trovato un possibile match, ti mettiamo
            in contatto via email con gli altri candidati e successivamente anche
            con il proprietario dell’immobile. Da lì in poi, la scelta finale e
            l’accordo avvengono direttamente tra voi.
          </p>

          <h2 style={{ marginTop: "30px", fontSize: "26px" }}>🤝 Perché Homies?</h2>

          <p>
            Perché trovare casa non è solo trovare un posto dove dormire: è
            trovare un ambiente in cui stare bene.
          </p>

          <p style={{ marginBottom: 0 }}>
            Homies nasce per aiutarti a trovare una stanza a Venezia con persone
            compatibili con te, in modo più veloce, più chiaro e più sicuro.
          </p>
        </div>

        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <Link
            href="/"
            style={{
              backgroundColor: "#4D0E13",
              color: "#EEE4DA",
              padding: "14px 26px",
              borderRadius: "14px",
              textDecoration: "none",
              fontWeight: "bold",
              fontSize: "16px",
              display: "inline-block",
            }}
          >
            Torna alla Home
          </Link>
        </div>
      </div>
    </main>
  );
}