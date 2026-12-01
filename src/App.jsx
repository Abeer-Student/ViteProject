import React from 'react';

function App() {
  return (
    <main style={styles.container}>
      <section style={styles.hero}>
        <h1 style={styles.title}>Welcome to DevPortal</h1>
        <p style={styles.subtitle}>
          Building modern, component-based web applications using React.js and Vite.
        </p>
        <button style={styles.button}>Explore Modules</button>
      </section>

      <section style={styles.grid}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Component Architecture</h3>
          <p style={styles.cardText}>
            Modular and reusable UI blocks structured cleanly inside the src/components directory.
          </p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Fast Vite Bundling</h3>
          <p style={styles.cardText}>
            Instant server start and lightning-fast Hot Module Replacement during development.
          </p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Responsive Layout</h3>
          <p style={styles.cardText}>
            Clean spacing and modern typography designed for seamless desktop and mobile viewing.
          </p>
        </div>
      </section>
    </main>
  );
}

const styles = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '48px 24px',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  hero: {
    textAlign: 'center',
    padding: '48px 24px',
    backgroundColor: '#f1f5f9',
    borderRadius: '12px',
    marginBottom: '40px',
  },
  title: {
    fontSize: '2.5rem',
    color: '#0f172a',
    marginBottom: '12px',
  },
  subtitle: {
    fontSize: '1.1rem',
    color: '#475569',
    maxWidth: '600px',
    margin: '0 auto 24px auto',
    lineHeight: '1.6',
  },
  button: {
    backgroundColor: '#0284c7',
    color: '#ffffff',
    border: 'none',
    padding: '12px 24px',
    fontSize: '1rem',
    fontWeight: '600',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '24px',
  },
  card: {
    padding: '24px',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '10px',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.05)',
  },
  cardTitle: {
    fontSize: '1.2rem',
    color: '#0f172a',
    marginBottom: '8px',
  },
  cardText: {
    fontSize: '0.95rem',
    color: '#64748b',
    lineHeight: '1.5',
    margin: 0,
  },
};

export default App;