"use client";

export default function FAQPage() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>FAQs</h1>

      <h3 style={styles.q}>1. CS Leads kya karta hai?</h3>
      <p style={styles.a}>
        Hum businesses ko verified, high-quality, automation-based leads provide
        karte hain.
      </p>

      <h3 style={styles.q}>2. Kaise leads milti hain?</h3>
      <p style={styles.a}>
        Aap multiple categories me leads purchase kar sakte ho ya custom leads
        generate kar sakte ho.
      </p>

      <h3 style={styles.q}>3. Kya leads real hoti hain?</h3>
      <p style={styles.a}>Haan, saari leads manually + automated filter se pass hoti hain.</p>
    </div>
  );
}

const styles: any = {
  container: { padding: 20 },
  title: { fontSize: 28, fontWeight: 700, marginBottom: 15 },
  q: { marginTop: 18, fontSize: 18, fontWeight: 600 },
  a: { opacity: 0.85, marginTop: 6, lineHeight: "1.5" },
};
