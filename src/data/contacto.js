// Datos de contacto reales del negocio. Mientras un campo esté vacío, el sitio mantiene el texto
// "por confirmar" y los formularios siguen en modo de prueba (nada se envía).
// Cuando completes whatsapp o correo, los resúmenes de solicitud y de pedido ofrecen un botón para enviarlos.
window.CONTACTO = {
  whatsapp: '',   // Código de país + número, sin + ni espacios. Ej.: '56912345678'
  telefono: '',   // Como se mostrará. Ej.: '+56 9 1234 5678'
  correo: '',     // Ej.: 'ventas@cyberchileelectric.cl'
  direccion: '',  // Ej.: 'Av. Ejemplo 1234, Batuco, Lampa'
  horario: '',    // Ej.: 'Lunes a viernes 9:00 a 18:30 · Sábado 9:00 a 14:00'
  rut: ''         // Identificación fiscal, para términos y pie de página
};
