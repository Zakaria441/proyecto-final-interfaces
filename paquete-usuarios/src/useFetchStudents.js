import { useState } from 'react';

export function useFetchStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadStudents = () => {
    setLoading(true);
    setError('');
    fetch('http://localhost:3000/api/usuarios')
      .then(res => {
        if (!res.ok) throw new Error('Respuesta incorrecta');
        return res.json();
      })
      .then(data => {
        setStudents(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('No se pudo cargar la lista. ¿Está arrancada la API?');
        setLoading(false);
      });
  };

  return { students, loading, error, loadStudents };
}