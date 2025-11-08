"use client";

export default function BlogPage() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Blog</h1>

      <p style={styles.p}>
        Stay updated with our latest articles, insights, marketing strategies
        and growth hacks.
      </p>

      <div style={{ marginTop: 25 }}>
        <h3 style={styles.sub}>Recent Posts</h3>
        <ul style={styles.list}>
          <li>✅ How to generate leads using automation</li>
          <li>✅ Top 5 digital marketing strategies for 2025</li>
          <li>✅ Building a scalable backend for SaaS</li>
        </ul>
      </div>
    </div>
  );
}

const styles: any = {
  container: { padding: 20 },
  title: { fontSize: 28, fontWeight: 700 },
  sub: { marginTop: 18, fontSize: 20, fontWeight: 600 },
  list: { marginTop: 10, opacity: 0.85, lineHeight: "1.8" },
  p: { marginTop: 10, opacity: 0.85 },
};

