// Small demo-only control for comparing the three Navbar implementations
// side by side. Delete this file (and the switching logic in App.jsx)
// once you've picked one approach to build the rest of the site with.
const options = [
  { id: 'tailwind', label: 'Tailwind CSS' },
  { id: 'cssModules', label: 'CSS Modules' },
  { id: 'styled', label: 'styled-components' },
]

export default function VariantSwitcher({ variant, setVariant }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '0.5rem',
        padding: '0.6rem',
        background: '#1f1330',
        flexWrap: 'wrap',
      }}
    >
      <span style={{ color: '#ffffffaa', fontSize: '0.8rem', alignSelf: 'center', marginRight: '0.25rem' }}>
        Comparing navbar built with:
      </span>
      {options.map((opt) => (
        <button
          key={opt.id}
          onClick={() => setVariant(opt.id)}
          style={{
            border: 'none',
            borderRadius: '999px',
            padding: '0.35rem 0.9rem',
            fontSize: '0.8rem',
            fontWeight: 600,
            cursor: 'pointer',
            background: variant === opt.id ? '#fbbf24' : '#ffffff22',
            color: variant === opt.id ? '#1f1330' : '#fff',
          }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
