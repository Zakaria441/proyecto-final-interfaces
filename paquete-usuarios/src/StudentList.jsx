export function StudentList({ students = [] }) {
  if (students.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '48px 0', color: '#4b5563' }}>
        <div aria-hidden="true" style={{ fontSize: '64px', marginBottom: '16px', opacity: '0.3' }}>👥</div>
        <p style={{ fontSize: '18px', marginBottom: '8px' }}>No hay estudiantes para mostrar</p>
        <p style={{ fontSize: '14px' }}>Pulsa el botón para cargar la lista</p>
      </div>
    );
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '24px',
      marginTop: '32px'
    }}>
      {students.map(student => (
        <div
          key={student.id}
          style={{
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            overflow: 'hidden',
            border: '1px solid #e5e7eb',
            transition: 'box-shadow 0.3s'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.boxShadow = '0 10px 15px rgba(0,0,0,0.15)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
          }}
        >
          <div style={{
            background: 'linear-gradient(to right, #3b82f6, #9333ea)',
            height: '96px'
          }}></div>
          <div style={{ position: 'relative', padding: '0 24px 24px' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              marginTop: '-48px',
              marginBottom: '16px'
            }}>
              <img
                src={student.urlImagen}
                alt={`Foto de ${student.nombre} ${student.apellidos}`}
                style={{
                  width: '96px',
                  height: '96px',
                  borderRadius: '50%',
                  border: '4px solid white',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  objectFit: 'cover'
                }}
              />
            </div>
            <div style={{ textAlign: 'center' }}>
              <h3 style={{
                fontSize: '20px',
                fontWeight: 'bold',
                color: '#1f2937',
                marginBottom: '4px'
              }}>
                {student.nombre} {student.apellidos}
              </h3>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                color: '#4b5563',
                fontSize: '14px',
                marginTop: '12px'
              }}>
                <span aria-hidden="true">📅</span>
                <span>{student.fechaNacimiento}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}