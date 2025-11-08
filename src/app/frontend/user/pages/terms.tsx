"use client";

export default function TermsPage() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Terms & Conditions</h1>

      <p style={styles.p}>By using CS Leads, you agree to our terms.</p>

      <h3 style={styles.sub}>Usage Rules</h3>
      <p style={styles.p}>
        Do not misuse the platform or attempt unauthorized access.
      </p>

      <h3 style={styles.sub}>Restrictions</h3>
      <p style={styles.p}>
        Reselling or redistributing leads without permission is prohibited.
      </p>
    </div>
  );
}

const styles: any = {
  container: { padding: 20 },
  title: { fontSize: 28, fontWeight: 700 },
  sub: { marginTop: 18, fontSize: 20, fontWeight: 600 },
  p: { marginTop: 10, opacity: 0.85 },
};
