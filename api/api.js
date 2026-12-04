import http from 'http';

// Las imágenes están en proyecto-final1/public/imagenes

const usuarios = [
  { id: 1,  nombre: 'Alin',     apellidos: 'Popescu Ionescu',  urlImagen: '/imagenes/alin.jpg',           fechaNacimiento: '2003-02-14' },
  { id: 2,  nombre: 'Carlos',   apellidos: 'Ruiz Martínez',    urlImagen: '/imagenes/carlos.jpg',         fechaNacimiento: '2002-07-21' },
  { id: 3,  nombre: 'Claudiu',  apellidos: 'Dumitru Stan',     urlImagen: '/imagenes/claudiu.jpg',        fechaNacimiento: '2003-11-05' },
  { id: 4,  nombre: 'Cosmin',   apellidos: 'Radu Marin',       urlImagen: '/imagenes/cosmin.jpg',         fechaNacimiento: '2004-01-30' },
  { id: 5,  nombre: 'Daniel',   apellidos: 'Sánchez López',    urlImagen: '/imagenes/daniel.jpg',         fechaNacimiento: '2002-09-12' },
  { id: 6,  nombre: 'David',    apellidos: 'Casaus Pérez',     urlImagen: '/imagenes/david%20casaus.jpg', fechaNacimiento: '2003-04-18' },
  { id: 7,  nombre: 'David',    apellidos: 'García Torres',    urlImagen: '/imagenes/david%20garcia.jpg', fechaNacimiento: '2003-06-25' },
  { id: 8,  nombre: 'Diego',    apellidos: 'Fernández Gil',    urlImagen: '/imagenes/diego.jpg',          fechaNacimiento: '2002-12-03' },
  { id: 9,  nombre: 'Emmanuel', apellidos: 'Okafor Mensah',    urlImagen: '/imagenes/emmanuel.jpg',       fechaNacimiento: '2001-08-09' },
  { id: 10, nombre: 'Gabriel',  apellidos: 'Moreno Vidal',     urlImagen: '/imagenes/gabriel.jpg',        fechaNacimiento: '2003-03-27' },
  { id: 11, nombre: 'Irene',    apellidos: 'Navarro Blasco',   urlImagen: '/imagenes/irene.jpg',          fechaNacimiento: '2003-10-16' },
  { id: 12, nombre: 'Javier',   apellidos: 'Ortega Lasheras',  urlImagen: '/imagenes/javier.jpg',         fechaNacimiento: '2002-05-08' },
  { id: 13, nombre: 'Jorge',    apellidos: 'Castro Aznar',     urlImagen: '/imagenes/jorge.jpg',          fechaNacimiento: '2002-01-22' },
  { id: 14, nombre: 'José',     apellidos: 'Herrero Campos',   urlImagen: '/imagenes/jose.jpg',           fechaNacimiento: '2001-11-11' },
  { id: 15, nombre: 'Juan',     apellidos: 'Pérez Gómez',      urlImagen: '/imagenes/juan.jpg',           fechaNacimiento: '2003-05-15' },
  { id: 16, nombre: 'Lorenzo',  apellidos: 'Bianchi Rossi',    urlImagen: '/imagenes/lorenzo.jpg',        fechaNacimiento: '2002-08-29' },
  { id: 17, nombre: 'Martín',   apellidos: 'Lacasa Serrano',   urlImagen: '/imagenes/martin.jpg',         fechaNacimiento: '2004-02-07' },
  { id: 18, nombre: 'Max',      apellidos: 'Müller Schmidt',   urlImagen: '/imagenes/max.jpg',            fechaNacimiento: '2003-07-13' },
  { id: 19, nombre: 'Rodrigo',  apellidos: 'Vicente Ibáñez',   urlImagen: '/imagenes/rodrigo.jpg',        fechaNacimiento: '2002-10-04' },
  { id: 20, nombre: 'Sergio',   apellidos: 'Gracia Muñoz',     urlImagen: '/imagenes/sergio.jpg',         fechaNacimiento: '2003-09-01' },
  { id: 21, nombre: 'Zakaria',  apellidos: 'Bourahla', urlImagen: '/imagenes/zakaria.jpg',        fechaNacimiento: '2002-03-19' }
];

const server = http.createServer((req, res) => {
  // CORS: permite peticiones desde el cliente (puerto 5173)
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === 'GET' && req.url === '/api/usuarios') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(usuarios));
  } else {
    res.writeHead(404);
    res.end('No encontrado');
  }
});

server.listen(3000, () => {
  console.log('Servidor API en http://localhost:3000');
});