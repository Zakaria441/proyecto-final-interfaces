import { useFetchStudents, LoadButton, StudentList } from 'paquete-usuarios';

function App() {
 const { students, loading, error, loadStudents } = useFetchStudents();

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #f9fafb, #e5e7eb)'
    }}>
      {/* Header */}
      <header style={{
        background: 'white',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        borderBottom: '1px solid #e5e7eb'
      }}>
        <div style={{
          maxWidth: '95%',
          width: '1400px',
          margin: '0 auto',
          padding: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <div style={{
            background: '#2563eb',
            padding: '12px',
            borderRadius: '8px',
            fontSize: '32px'
          }}>
            👤
          </div>
          <div>
            <h1 style={{
              fontSize: '30px',
              fontWeight: 'bold',
              color: '#111827',
              margin: 0
            }}>
              Listado de Estudiantes
            </h1>
            <p style={{
              color: '#6b7280',
              fontSize: '14px',
              margin: '4px 0 0 0'
            }}>
              Desarrollo de Interfaces - Curso 2025/2026
            </p>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main style={{
        maxWidth: '95%',
        width: '1400px',
        margin: '0 auto',
        padding: '48px 24px'
      }}>
        {/* Card contenedor */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          padding: '32px'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <p style={{
              color: '#6b7280',
              marginBottom: '24px',
              fontSize: '16px'
            }}>
              Pulsa el botón para cargar la información de todos los estudiantes de la clase
            </p>
            <LoadButton onClick={loadStudents} loading={loading} />
              {error && (
              <p role="alert" style={{ color: '#b91c1c', textAlign: 'center', marginTop: '16px', fontWeight: '600' }}>
               {error}
              </p>
)}
          </div>

          {loading && (
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              padding: '48px 0'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                border: '4px solid #e5e7eb',
                borderTop: '4px solid #2563eb',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }}></div>
            </div>
          )}

          {!loading && <StudentList students={students} />}
        </div>

        {/* Contador */}
        {students.length > 0 && (
          <div style={{
            marginTop: '24px',
            textAlign: 'center',
            color: '#6b7280'
          }}>
            <p style={{ fontWeight: '600' }}>
              Total de estudiantes: <span style={{ color: '#2563eb' }}>{students.length}</span>
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{
        marginTop: '48px',
        paddingBottom: '32px',
        textAlign: 'center',
        color: '#9ca3af',
        fontSize: '14px'
      }}>
        <p>Proyecto Final - Desarrollo de Interfaces</p>
      </footer>

      {/* CSS para animación */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default App;