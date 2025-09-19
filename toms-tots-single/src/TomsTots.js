export default function TomsTots() {
  return (
    <main style={{ textAlign: 'center' }}>
      <img
        src="/image0.jpeg"
        alt="Tom's Tots"
        style={{
          maxWidth: '300px',
          borderRadius: '20px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          marginBottom: '20px'
        }}
      />
      <br />
      <a
        href="https://docs.google.com/forms/d/e/1FAIpQLSfnZ4A_76Kxg_C7zEi2sbLqn7_OEiUGKv0-dAlZ7P5em1yKuw/viewform?usp=header"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-block',
          backgroundColor: '#2563eb',
          color: '#fff',
          fontSize: '1.2rem',
          padding: '12px 24px',
          borderRadius: '12px',
          textDecoration: 'none',
          boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
          transition: 'transform 0.2s'
        }}
        onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        Become a Tot – Inspire
      </a>
    </main>
  );
}
