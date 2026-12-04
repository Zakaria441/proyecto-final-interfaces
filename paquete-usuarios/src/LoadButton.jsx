export function LoadButton({ onClick, loading = false }) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      style={{
        background: loading ? '#64748b' : 'linear-gradient(to right, #2563eb, #1d4ed8)',
        color: 'white',
        fontWeight: '600',
        padding: '12px 32px',
        borderRadius: '8px',
        border: 'none',
        cursor: loading ? 'not-allowed' : 'pointer',
        fontSize: '16px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        transition: 'all 0.3s',
        margin: '0 auto',
        display: 'block'
      }}
      onMouseOver={(e) => {
        if (!loading) e.currentTarget.style.transform = 'scale(1.05)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
      }}
    >
      {loading ? 'Cargando...' : (
        <>
          <span aria-hidden="true">👥</span> Mostrar Estudiantes
        </>
      )}
    </button>
  );
}