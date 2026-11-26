const CATEGORIAS = {
  protecciones: 'Protecciones eléctricas', cables: 'Cables y conductores', placas: 'Enchufes y placas',
  tableros: 'Tableros y cajas', conexiones: 'Conexión y canalización', luces: 'Iluminación',
  herramientas: 'Herramientas y corte', seguridad: 'Cámaras y alarmas', redes: 'Redes y conectividad', taller: 'Taller y mantenimiento',
};

const PROYECTOS = [
  {title:'Preparar un tablero', text:'Reúne cajas, protecciones y accesorios según el diseño del tablero.', groups:['protecciones','tableros','conexiones'], icon:'panel'},
  {title:'Renovar un punto eléctrico', text:'Encuentra enchufes, placas, conductores y accesorios de montaje.', groups:['placas','cables','conexiones'], icon:'bolt'},
  {title:'Iluminar un acceso', text:'Explora luminarias y revisa las condiciones del espacio antes de elegir.', groups:['luces'], icon:'light'},
];

const ESPACIOS = [
  {title:'Casa', text:'Parte por el portón, la entrada o el patio. Considera cómo se ve el acceso de noche y si quieres revisar la imagen desde el celular.', icon:'house'},
  {title:'Comercio', text:'Define qué necesitas ver en la entrada, la zona de atención y los accesos de servicio. Decide cuánto tiempo necesitas guardar grabaciones.', icon:'shop'},
  {title:'Bodega', text:'Revisa portones, perímetro y zonas de carga. La distancia, altura y señal disponible influyen en el equipo y el montaje.', icon:'panel'},
];

const FICHAS_SEGURIDAD = [
  ['Wi-Fi o cableado','Una cámara Wi-Fi requiere señal estable y alimentación. En puntos distantes o con obstáculos, conviene evaluar una solución cableada compatible.'],
  ['Visión de noche','Evalúa primero la luz que llega al punto. Compara iluminación infrarroja y visión a color según la ficha del modelo.'],
  ['Grabación y acceso remoto','Revisa si el equipo admite tarjeta, grabador o almacenamiento en la nube. Verifica aplicación, capacidad y condiciones del servicio.'],
];

const PREGUNTAS = [
  ['¿Qué debo preparar para cotizar una instalación?', 'Indica comuna, tipo de recinto, lugares que necesitas vigilar y si ya tienes cámaras. Un croquis general o una descripción de los accesos ayuda a estimar el alcance.'],
  ['¿Puedo pedir ayuda si todavía no sé cuántas cámaras necesito?', 'Sí. Parte por la asesoría e indica qué te interesa ver. La altura, distancia, luz y cantidad de accesos ayudan a definir la propuesta.'],
  ['¿Puedo aprovechar cámaras que ya tengo?', 'Depende del modelo, estado de los equipos, grabador y cableado. Ten a mano las referencias para validar compatibilidad antes de cotizar.'],
  ['¿Cuánto cuesta y cuánto tarda una instalación?', 'El presupuesto y el plazo se definen por proyecto. Dependen del número de puntos, las condiciones de montaje, la alimentación, el cableado y la configuración requerida.'],
  ['¿Puedo revisar las cámaras desde el celular?', 'Los equipos compatibles admiten acceso mediante su aplicación y una conexión adecuada. Confirma el modelo y cómo se configurará el acceso al solicitar presupuesto.'],
  ['¿Qué marcas puedo ver en el catálogo?', 'El inventario registra cámaras IMOU, Cisco y UNV. En cada ficha puedes revisar la referencia disponible y lo que falta confirmar para tu instalación.'],
  ['¿Dónde están ubicados?', 'Estamos en Batuco, comuna de Lampa. La dirección exacta, los horarios y el canal directo los confirmaremos en la página de contacto.'],
  ['¿Hay despacho a mi comuna?', 'Puedes elegir retiro en Batuco o despacho indicando tu comuna y región. El costo y el plazo se informan antes de pagar.'],
  ['¿El cable se vende por metro o por rollo?', 'La unidad aparece junto al precio. Cuando la longitud o el formato del listado está pendiente, la ficha ofrece una consulta antes de añadir el producto al carrito.'],
  ['¿Cómo gestiono cambios o garantía?', 'Conserva la boleta o factura, el SKU y los antecedentes de la compra. La página de cambios explica la diferencia entre garantía legal y retracto.'],
];

const POLITICAS = {
  envios: {title:'Envíos y retiro', intro:'Elige la entrega que te convenga. Los detalles dependen de la comuna, las dimensiones del pedido y la disponibilidad.', sections:[
    ['Retiro en Batuco','El retiro se coordinará una vez confirmada la disponibilidad. Antes de pagar se mostrará la dirección, el horario y desde cuándo se podrá retirar el pedido.'],
    ['Despacho a regiones','El pedido se revisa según su destino y características. La operación contempla Blue Express y CorreosChile como integraciones por confirmar. Antes del pago se informará el costo por separado y la fecha o rango estimado.'],
    ['Seguimiento','Cuando se despache una orden real, su confirmación informará el transportista y el dato de seguimiento disponible. La cobertura de instalación de cámaras se cotiza por separado.'],
  ]},
  cambios: {title:'Cambios y devoluciones', intro:'Información de referencia para la futura tienda de Cyber Chile Electric.', sections:[
    ['Garantía legal','Si un producto nuevo presenta una falla cubierta por la garantía legal, puedes ejercer los derechos aplicables de reparación, cambio o devolución en el plazo legal. SERNAC indica un plazo de seis meses para productos nuevos desde su recepción.'],
    ['Derecho a retracto','Para compras a distancia rige el plazo general aplicable de 10 días. Revisa las condiciones del pedido y las exclusiones admitidas por ley, que deberán informarse de forma destacada antes de contratar.'],
    ['Cómo solicitar atención','Guarda el comprobante de compra y el código del producto. El canal, la dirección y el proceso de recepción se incorporarán antes de abrir las ventas.'],
  ], source:['Comercio electrónico y derechos del consumidor · SERNAC','https://www.sernac.cl/portal/618/w3-propertyvalue-20982.html']},
  terminos: {title:'Términos de compra', intro:'Borrador para la tienda online de Cyber Chile Electric.', sections:[
    ['Información antes de comprar','Cada ficha identifica la referencia, presentación y precio en pesos chilenos. La tienda deberá verificar existencia, precio final, impuestos aplicables, entrega y costos de despacho antes de confirmar el pago.'],
    ['Confirmación de una orden','El resumen de una compra real incluirá los productos, cantidades, condiciones de entrega y monto total. Las condiciones de pago y el canal de soporte deberán estar publicados antes de abrir el servicio.'],
    ['Identificación del vendedor','Razón social, RUT, dirección y canal comercial pendientes de confirmación. El carrito del prototipo permite revisar el recorrido con los precios del exporte.'],
  ], source:['Reglamento de Comercio Electrónico · Biblioteca del Congreso Nacional','https://www.bcn.cl/leychile/Navegar/imprimir?idNorma=1165504&idParte=0']},
  privacidad: {title:'Política de privacidad', intro:'Borrador para revisión del responsable de la tienda.', sections:[
    ['Uso de esta vista de prueba','El carrito guarda códigos y cantidades en este navegador. Los formularios presentan un resumen local y sus datos se eliminan al salir de la vista. Esta versión no transmite consultas, órdenes ni datos de pago.'],
    ['Datos de una tienda habilitada','Se solicitarán datos necesarios para responder consultas, cotizar, gestionar compras o coordinar entregas. El uso comercial adicional requerirá una opción separada y voluntaria.'],
    ['Responsable y derechos','Antes de abrir la tienda deberán informarse la identidad y contacto del responsable, destinatarios, conservación, bases de tratamiento y canal para ejercer los derechos aplicables.'],
  ], source:['Normativa de protección de datos · Biblioteca del Congreso Nacional','https://www.bcn.cl/leychile/Navegar/imprimir?idNorma=1209272']},
};
