"use client";

export default function PrivacyPolicyPage() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Privacy Policy</h1>

      <p style={styles.p}>
        Your privacy is extremely important to us. We collect minimum data for
        functionality and security.
      </p>

      <h3 style={styles.sub}>Data We Collect</h3>
      <p style={styles.p}>Basic user info, browsing behavior, and login details.</p>

      <h3 style={styles.sub}>How We Use Data</h3>
      <p style={styles.p}>To improve user experience, security and performance.</p>
    </div>
  );
}

const styles: any = {
  container: { padding: 20 },
  title: { fontSize: 28, fontWeight: 700 },
  sub: { marginTop: 20, fontSize: 20, fontWeight: 600 },
  p: { marginTop: 10, opacity: 0.85, lineHeight: "1.5" },
};
