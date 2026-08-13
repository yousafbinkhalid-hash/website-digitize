// Shared placeholder used by every inner page for now, so the
// navbar links go somewhere real. We'll flesh these out one page
// at a time in later steps.
export default function PagePlaceholder({ title, description }) {
  return (
    <section
      style={{
        maxWidth: '48rem',
        margin: '0 auto',
        padding: '4rem 1.5rem',
        textAlign: 'center',
      }}
    >
      <h1
        style={{
          fontSize: '2.25rem',
          fontWeight: 800,
          margin: '0 0 0.75rem',
          background: 'linear-gradient(90deg, #6d28d9, #c026d3, #f97316)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {title}
      </h1>
      <p style={{ color: '#4b3b63', fontSize: '1.05rem', lineHeight: 1.6 }}>{description}</p>
    </section>
  )
}
