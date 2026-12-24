window.CONTACTO = {
  whatsapp: '',   // Código de país + número, sin + ni espacios. Ej.: '56912345678'
  telefono: '',   // Como se mostrará. Ej.: '+56 9 1234 5678'
  correo: '',     // Ej.: 'ventas@cyberchileelectric.cl'
  direccion: '',  // Ej.: 'Av. Ejemplo 1234, Batuco, Lampa'
  horario: '',    // Ej.: 'Lunes a viernes 9:00 a 18:30 · Sábado 9:00 a 14:00'
  rut: ''         // Identificación fiscal, para términos y pie de página
};

;
const CATALOGO = [
  {
    "sku": "158344",
    "name": "Reflector solar LED de exterior con panel independiente",
    "group": "luces",
    "price": 24990,
    "stock": 2,
    "unit": "unidad",
    "description": "Para iluminar un acceso o patio donde se pueda ubicar el panel solar independiente. Confirma alcance, autonomía y potencia efectiva antes de elegirlo.",
    "family": "floodlight",
    "source": null,
    "ask": false,
    "needsModel": true
  },
  {
    "sku": "FACEPLATE120",
    "name": "Placa de red ARC 129 de 1 puerto",
    "group": "redes",
    "price": 1490,
    "stock": 15,
    "unit": "unidad",
    "description": "Accesorio o equipo para tu red local. Confirma el formato, el estándar y la compatibilidad con los dispositivos de tu instalación.",
    "family": "wall-network",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "7506181316136",
    "name": "Placa blanca BTicino Màtix de 1 módulo AM503/1BN",
    "group": "placas",
    "price": 2490,
    "stock": 19,
    "unit": "unidad",
    "description": "Placa blanca para terminaciones de la línea Màtix. Deja espacio para un módulo de esa serie.",
    "family": "plate",
    "source": [
      "Ficha BTicino",
      "https://www.bticino.cl/es/productos/placa-1-modulo-color-blanco-matix-bticino-am5031bn"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "7506181316471",
    "name": "Placa blanca BTicino Màtix de 2 módulos AM503/2BN",
    "group": "placas",
    "price": 2990,
    "stock": 13,
    "unit": "unidad",
    "description": "Placa blanca para terminaciones de la línea Màtix. Deja espacio para dos módulos de esa serie.",
    "family": "plate",
    "source": [
      "Ficha BTicino · referencia AM503/2BN",
      "https://www.bticino.cl/es/productos/placa-2-modulos-tecnopolimero-blanco-matix-bticino-am5032bn"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "7807371008054",
    "name": "Barra repartidora tetrapolar de 7 polos 125 A",
    "group": "protecciones",
    "price": 11990,
    "stock": 12,
    "unit": "unidad",
    "description": "Componente para tablero eléctrico. Revisa amperaje, número de polos y la referencia antes de seleccionarlo para un circuito.",
    "family": null,
    "source": [
      "Ficha Lexo · EAN coincidente",
      "https://lexo.cl/products/barra-repartidora-tetrapolar-7-polos-4-barras-125a-jh8407-lexo"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "6976391034020",
    "name": "Cámara exterior Wi-Fi móvil IMOU Full Color",
    "group": "seguridad",
    "price": 29990,
    "stock": 1,
    "unit": "unidad",
    "description": "Para revisar accesos exteriores con una cámara Wi-Fi móvil. Consulta el modelo exacto, la cobertura de red y las opciones de grabación antes de instalar.",
    "family": "camera",
    "source": null,
    "ask": false,
    "needsModel": true
  },
  {
    "sku": "4002632972133",
    "name": "Cuchillo de seguridad MARTOR SECUMAX 150",
    "group": "herramientas",
    "price": 3490,
    "stock": 144,
    "unit": "unidad",
    "description": "Hoja protegida para abrir embalajes, cortar film y trabajar con cartón según los usos del fabricante.",
    "family": null,
    "source": [
      "Catálogo MARTOR · familia SECUMAX 150",
      "https://www.martor.com/fileadmin/user_upload/martor.com/en/documents/Catalogues/MARTOR_Safety_Knives_and_Accessories_2023.pdf"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "7804625188159",
    "name": "Cable flexible Madeco azul 2,5 mm²",
    "group": "cables",
    "price": 29990,
    "stock": 1,
    "unit": "presentación por confirmar",
    "description": "Conductor flexible para instalaciones o reparaciones. Confirma sección, color, aislación y longitud de la presentación antes de elegirlo.",
    "family": "wire",
    "source": null,
    "ask": true,
    "needsModel": false
  },
  {
    "sku": "2043293400",
    "name": "Cable flexible EVA Flex Green blanco 2,5 mm²",
    "group": "cables",
    "price": 29990,
    "stock": 1,
    "unit": "presentación por confirmar",
    "description": "Conductor flexible para instalaciones o reparaciones. Confirma sección, color, aislación y longitud de la presentación antes de elegirlo.",
    "family": "wire",
    "source": null,
    "ask": true,
    "needsModel": false
  },
  {
    "sku": "7808773602888",
    "name": "Cable flexible Madeco verde 2,5 mm²",
    "group": "cables",
    "price": 29990,
    "stock": 1,
    "unit": "presentación por confirmar",
    "description": "Conductor flexible para instalaciones o reparaciones. Confirma sección, color, aislación y longitud de la presentación antes de elegirlo.",
    "family": "wire",
    "source": null,
    "ask": true,
    "needsModel": false
  },
  {
    "sku": "8431044300443",
    "name": "Caja estanca plástica 108 × 108 × 64 mm",
    "group": "tableros",
    "price": 3990,
    "stock": 2,
    "unit": "unidad",
    "description": "Caja o gabinete para alojar componentes de una instalación. Comprueba espacio disponible, tipo de montaje y compatibilidad de los módulos.",
    "family": "junction",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "43BG",
    "name": "Catalizador para esmalte epóxico Renner HS 850BTE",
    "group": "taller",
    "price": 40000,
    "stock": 1,
    "unit": "unidad",
    "description": "Complemento para trabajos de mantenimiento. Confirma la presentación, la superficie o el equipo compatible antes de usarlo.",
    "family": null,
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "7805070026096",
    "name": "Cinta eléctrica 3M Temflex 165 · 19 mm × 18,3 m",
    "group": "conexiones",
    "price": 1990,
    "stock": 18,
    "unit": "rollo",
    "description": "Cinta para aislar, agrupar o identificar conductores. Medida: 19 mm × 18,3 m.",
    "family": "tape",
    "source": [
      "Ficha 3M · familia Temflex 165",
      "https://www.3mchile.cl/3M/es_CL/p/dc/v101204063/"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "3330044",
    "name": "Conector cónico amarillo Lexo E-44 · unidad",
    "group": "conexiones",
    "price": 100,
    "stock": 89,
    "unit": "unidad",
    "description": "Conector cónico para preparar uniones de conductores. Selecciona la presentación y consulta los calibres compatibles de la referencia.",
    "family": "connector",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "7807371009723",
    "name": "Conector cónico amarillo Lexo E-44 · 100 unidades",
    "group": "conexiones",
    "price": 4490,
    "stock": 11,
    "unit": "bolsa de 100",
    "description": "Bolsa de 100 conectores para preparar uniones de conductores. Revisa la capacidad del conector en la ficha del fabricante según el calibre y número de hilos.",
    "family": "connector",
    "source": [
      "Ficha Lexo · EAN coincidente",
      "https://lexo.cl/products/conector-conico-amarillo-e-44-bolsa-100-lexo"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "614Z0506",
    "name": "Conector cónico naranja N.º 33 · 100 unidades",
    "group": "conexiones",
    "price": 3490,
    "stock": 23,
    "unit": "bolsa de 100",
    "description": "Conector cónico para preparar uniones de conductores. Selecciona la presentación y consulta los calibres compatibles de la referencia.",
    "family": "connector",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "7807371009709",
    "name": "Conector cónico amarillo Lexo E-44 · 50 unidades",
    "group": "conexiones",
    "price": 2490,
    "stock": 5,
    "unit": "bolsa de 50",
    "description": "Conector cónico para preparar uniones de conductores. Selecciona la presentación y consulta los calibres compatibles de la referencia.",
    "family": "connector",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "CRAFTSMAN",
    "name": "Cortadora de césped inalámbrica Craftsman 36 V",
    "group": "herramientas",
    "price": 350000,
    "stock": 1,
    "unit": "unidad",
    "description": "Herramienta o accesorio para tareas de taller e instalación. Comprueba las dimensiones y la compatibilidad con el material o equipo de trabajo.",
    "family": null,
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "CODO50",
    "name": "Curva de PVC 50 mm",
    "group": "conexiones",
    "price": 2490,
    "stock": 16,
    "unit": "unidad",
    "description": "Accesorio de unión, aislación o canalización. Revisa medidas, presentación y compatibilidad con las piezas de tu instalación.",
    "family": "conduit",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "745883588428",
    "name": "Cámara IP inalámbrica Cisco WVC80N",
    "group": "seguridad",
    "price": 14490,
    "stock": 7,
    "unit": "unidad",
    "description": "Cámara IP de la familia Cisco WVC80N. Verifica alimentación, compatibilidad y soporte antes de considerarla para una instalación nueva.",
    "family": null,
    "source": null,
    "ask": false,
    "needsModel": true
  },
  {
    "sku": "4059952588438",
    "name": "Disco de corte para metal Bosch Standard",
    "group": "herramientas",
    "price": 2000,
    "stock": 3,
    "unit": "unidad",
    "description": "Accesorio para cortar con una herramienta compatible. Comprueba el diámetro del disco, la velocidad admitida y el material de trabajo.",
    "family": "disc",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "3165140968850",
    "name": "Disco Bosch X521 para metal · 4½″, grano 40",
    "group": "herramientas",
    "price": 1990,
    "stock": 8,
    "unit": "unidad",
    "description": "Accesorio para cortar con una herramienta compatible. Comprueba el diámetro del disco, la velocidad admitida y el material de trabajo.",
    "family": "disc",
    "source": null,
    "ask": false,
    "needsModel": true
  },
  {
    "sku": "EN12413",
    "name": "Disco de corte para metal Aquiles 9″",
    "group": "herramientas",
    "price": 4990,
    "stock": 1,
    "unit": "unidad",
    "description": "Accesorio para cortar con una herramienta compatible. Comprueba el diámetro del disco, la velocidad admitida y el material de trabajo.",
    "family": "disc",
    "source": null,
    "ask": false,
    "needsModel": true
  },
  {
    "sku": "4014855210923",
    "name": "Disco de corte Kronenflex 9″",
    "group": "herramientas",
    "price": 2490,
    "stock": 1,
    "unit": "unidad",
    "description": "Accesorio para cortar con una herramienta compatible. Comprueba el diámetro del disco, la velocidad admitida y el material de trabajo.",
    "family": "disc",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "3165140658263",
    "name": "Disco de corte para metal Bosch Standard 7″",
    "group": "herramientas",
    "price": 2290,
    "stock": 3,
    "unit": "unidad",
    "description": "Accesorio para cortar con una herramienta compatible. Comprueba el diámetro del disco, la velocidad admitida y el material de trabajo.",
    "family": "disc",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "V102626",
    "name": "Disco de desbaste para metal Skilful 4½″",
    "group": "herramientas",
    "price": 1290,
    "stock": 2,
    "unit": "unidad",
    "description": "Accesorio para desbastar con una herramienta compatible. Comprueba el diámetro del disco, la velocidad admitida y el material de trabajo.",
    "family": "disc",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "51125726801",
    "name": "Disco de desbaste 9″",
    "group": "herramientas",
    "price": 7000,
    "stock": 1,
    "unit": "unidad",
    "description": "Accesorio para desbastar con una herramienta compatible. Comprueba el diámetro del disco, la velocidad admitida y el material de trabajo.",
    "family": "disc",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "51125726788",
    "name": "Disco de desbaste 3M 7″",
    "group": "herramientas",
    "price": 1790,
    "stock": 4,
    "unit": "unidad",
    "description": "Accesorio para desbastar con una herramienta compatible. Comprueba el diámetro del disco, la velocidad admitida y el material de trabajo.",
    "family": "disc",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "2507BY",
    "name": "Disolvente epóxico Renner LCDD-2507-BY",
    "group": "taller",
    "price": 20000,
    "stock": 3,
    "unit": "unidad",
    "description": "Disolvente para sistemas epóxicos Renner. Verifica la referencia exacta indicada por el sistema antes de elegirlo.",
    "family": null,
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "PA500A",
    "name": "Equipo de elevación con cable Alpina PA500A",
    "group": "herramientas",
    "price": 179990,
    "stock": 1,
    "unit": "unidad",
    "description": "Herramienta o accesorio para tareas de taller e instalación. Comprueba las dimensiones y la compatibilidad con el material o equipo de trabajo.",
    "family": null,
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "2507BN",
    "name": "Disolvente epóxico Renner LCDD-2507-BN",
    "group": "taller",
    "price": 20000,
    "stock": 9,
    "unit": "unidad",
    "description": "Disolvente para sistemas epóxicos Renner. Verifica la referencia exacta indicada por el sistema antes de elegirlo.",
    "family": null,
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "4417",
    "name": "Electrobomba periférica BTPm37.CE · 220 V, 370 W",
    "group": "taller",
    "price": 35000,
    "stock": 2,
    "unit": "unidad",
    "description": "Electrobomba destinada a mover agua. Confirma curva de caudal, altura y condiciones de instalación para el uso previsto.",
    "family": "pump",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "8012199665399",
    "name": "Enchufe BTicino Màtix AM5180 10 A",
    "group": "placas",
    "price": 7990,
    "stock": 69,
    "unit": "unidad",
    "description": "Componente para completar, renovar o terminar un punto eléctrico. Comprueba la línea, el formato y el número de módulos antes de elegir.",
    "family": null,
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "8012199665443",
    "name": "Enchufe BTicino Màtix AM5113 10 A",
    "group": "placas",
    "price": 3990,
    "stock": 136,
    "unit": "unidad",
    "description": "Componente para completar, renovar o terminar un punto eléctrico. Comprueba la línea, el formato y el número de módulos antes de elegir.",
    "family": null,
    "source": [
      "Ficha BTicino · modelo AM5113, EAN distinto",
      "https://www.bticino.cl/es/catalogo/productos/toma-2pt-10a-250-vac-blanco-matix-bticino-am5113"
    ],
    "ask": false,
    "needsModel": true
  },
  {
    "sku": "7807354000815",
    "name": "Enchufe volante hembra negro MEC5H2P · 2P+T, 10/16 A",
    "group": "placas",
    "price": 1490,
    "stock": 10,
    "unit": "unidad",
    "description": "Componente para completar, renovar o terminar un punto eléctrico. Comprueba la línea, el formato y el número de módulos antes de elegir.",
    "family": null,
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "ENCHUFES INDUSTRIAL",
    "name": "Enchufes industriales móviles hembra · pack",
    "group": "placas",
    "price": 10490,
    "stock": 6,
    "unit": "pack · cantidad por confirmar",
    "description": "Componente para completar, renovar o terminar un punto eléctrico. Comprueba la línea, el formato y el número de módulos antes de elegir.",
    "family": null,
    "source": null,
    "ask": true,
    "needsModel": false
  },
  {
    "sku": "3020BG",
    "name": "Esmalte epóxico Renner Epomar HB rojo R-3020",
    "group": "taller",
    "price": 49990,
    "stock": 3,
    "unit": "unidad",
    "description": "Recubrimiento epóxico para mantenimiento en color rojo. Revisa la ficha para conocer preparación, mezcla y superficies admitidas.",
    "family": "paint",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "6918BG",
    "name": "Esmalte epóxico Renner Epomar HB verde",
    "group": "taller",
    "price": 49990,
    "stock": 5,
    "unit": "unidad",
    "description": "Recubrimiento epóxico para mantenimiento en color verde. Revisa la ficha para conocer preparación, mezcla y superficies admitidas.",
    "family": "paint",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "8424902348183",
    "name": "Flexible Mateu DN8 · 30 cm, 3/8″ × 3/8″ · pack de 2",
    "group": "taller",
    "price": 1000,
    "stock": 39,
    "unit": "pack de 2",
    "description": "Complemento para trabajos de mantenimiento. Confirma la presentación, la superficie o el equipo compatible antes de usarlo.",
    "family": "hose",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "61591",
    "name": "Guantes Grip Nitr 3501-B · talla 9/L",
    "group": "taller",
    "price": 2000,
    "stock": 24,
    "unit": "unidad",
    "description": "Guantes de trabajo talla 9/L para manipulación general. Confirma el material y la protección necesaria según el tipo de tarea.",
    "family": "gloves",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "25877",
    "name": "Guantes de cabritilla · talla 9/L",
    "group": "taller",
    "price": 2000,
    "stock": 24,
    "unit": "unidad",
    "description": "Guantes de trabajo talla 9/L para manipulación general. Confirma el material y la protección necesaria según el tipo de tarea.",
    "family": "gloves",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "4002632921162",
    "name": "Hoja industrial MARTOR SECUMAX 3550",
    "group": "herramientas",
    "price": 9990,
    "stock": 3,
    "unit": "presentación por confirmar",
    "description": "Herramienta o accesorio para tareas de taller e instalación. Comprueba las dimensiones y la compatibilidad con el material o equipo de trabajo.",
    "family": null,
    "source": [
      "Ficha MARTOR · GTIN coincidente",
      "https://martor.com/es-ES/p/hoja-secumax-no-3550"
    ],
    "ask": true,
    "needsModel": false
  },
  {
    "sku": "8431044300498",
    "name": "Calota sobrepuesta blanca IDE BT4/GOB · 2 a 4 módulos",
    "group": "tableros",
    "price": 3490,
    "stock": 1,
    "unit": "unidad",
    "description": "Caja o gabinete para alojar componentes de una instalación. Comprueba espacio disponible, tipo de montaje y compatibilidad de los módulos.",
    "family": "small-panel",
    "source": [
      "Catálogo IDE · familia BT2–BT4",
      "https://ide.es/esp/productos/cajas-de-distribucion/pequena-electrificacion"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "8431044300481",
    "name": "Cofret IDE Electric BT2/GOB · 2 módulos, IP20",
    "group": "tableros",
    "price": 2490,
    "stock": 4,
    "unit": "unidad",
    "description": "Caja o gabinete para alojar componentes de una instalación. Comprueba espacio disponible, tipo de montaje y compatibilidad de los módulos.",
    "family": "small-panel",
    "source": [
      "Catálogo IDE · familia BT2–BT4",
      "https://ide.es/esp/productos/cajas-de-distribucion/pequena-electrificacion"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "6901800710608",
    "name": "Interruptor termomagnético CHINT NXB-63H · 1P C16",
    "group": "protecciones",
    "price": 4490,
    "stock": 8,
    "unit": "unidad",
    "description": "Protección para tablero en la referencia 1P C16. Verifica capacidad de corte y coordinación con el circuito antes de elegir.",
    "family": "breaker",
    "source": [
      "Ficha CHINT · familia NXB-63H",
      "https://www.chintglobal.com/pe/es/products/low-voltage/iec/final-power-distribution/nxb-63h.html"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "3245064092548",
    "name": "Interruptor automático Legrand DX³ · 3P C16",
    "group": "protecciones",
    "price": 99500,
    "stock": 1,
    "unit": "unidad",
    "description": "Protección para tablero en la referencia 3P C16. Verifica capacidad de corte y coordinación con el circuito antes de elegir.",
    "family": "breaker",
    "source": null,
    "ask": false,
    "needsModel": true
  },
  {
    "sku": "3606480587689",
    "name": "Interruptor automático Schneider Electric Easy9 EZ9F56140 · 1P C40",
    "group": "protecciones",
    "price": 2790,
    "stock": 4,
    "unit": "unidad",
    "description": "Automático Easy9 de un polo, 40 A y curva C. Verifica la capacidad de corte y la norma que figuran en la unidad para tu tablero.",
    "family": "breaker",
    "source": [
      "Ficha Schneider Electric · norma IEC/EN 60898-1",
      "https://www.se.com/vn/en/product/EZ9F56140/miniature-circuit-breaker-mcb-easy9-1p-40a-c-curve-6000a-iec-en-608981/"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "3245064035774",
    "name": "Interruptor automático Legrand TX³ · 1P C20",
    "group": "protecciones",
    "price": 5990,
    "stock": 7,
    "unit": "unidad",
    "description": "Protección para tablero en la referencia 1P C20. Verifica capacidad de corte y coordinación con el circuito antes de elegir.",
    "family": "breaker",
    "source": [
      "Ficha Legrand Chile · EAN coincidente",
      "https://www.legrand.cl/es/productos/interruptor-magnetotermico-tx3-6000-1p-400-vac-20-curva-barras-colectoras-por-cabezal-paleta-cruz-403577"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "3245064076746",
    "name": "Interruptor automático · 1P C40",
    "group": "protecciones",
    "price": 12990,
    "stock": 10,
    "unit": "unidad",
    "description": "Protección para tablero en la referencia 1P C40. Verifica capacidad de corte y coordinación con el circuito antes de elegir.",
    "family": "breaker",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "3245060068646",
    "name": "Interruptor automático Legrand · C40",
    "group": "protecciones",
    "price": 9990,
    "stock": 5,
    "unit": "unidad",
    "description": "Protección para tablero en la referencia C40. Verifica capacidad de corte y coordinación con el circuito antes de elegir.",
    "family": "breaker",
    "source": null,
    "ask": false,
    "needsModel": true
  },
  {
    "sku": "3414970687166",
    "name": "Interruptor automático DX³ · 1P C20",
    "group": "protecciones",
    "price": 29990,
    "stock": 3,
    "unit": "unidad",
    "description": "Protección para tablero en la referencia 1P C20. Verifica capacidad de corte y coordinación con el circuito antes de elegir.",
    "family": "breaker",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "17211477",
    "name": "Interruptor automático Legrand DX³ · 1P C25",
    "group": "protecciones",
    "price": 29990,
    "stock": 10,
    "unit": "unidad",
    "description": "Protección para tablero en la referencia 1P C25. Verifica capacidad de corte y coordinación con el circuito antes de elegir.",
    "family": "breaker",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "3245064076722",
    "name": "Interruptor automático Legrand DX³ · C25",
    "group": "protecciones",
    "price": 12990,
    "stock": 18,
    "unit": "unidad",
    "description": "Protección para tablero en la referencia C25. Verifica capacidad de corte y coordinación con el circuito antes de elegir.",
    "family": "breaker",
    "source": null,
    "ask": false,
    "needsModel": true
  },
  {
    "sku": "6901800711049",
    "name": "Interruptor termomagnético CHINT NXB-63H · 2P C50",
    "group": "protecciones",
    "price": 9490,
    "stock": 1,
    "unit": "unidad",
    "description": "Protección para tablero en la referencia 2P C50. Verifica capacidad de corte y coordinación con el circuito antes de elegir.",
    "family": "breaker",
    "source": [
      "Ficha CHINT · familia NXB-63H",
      "https://www.chintglobal.com/pe/es/products/low-voltage/iec/final-power-distribution/nxb-63h.html"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "6901800711018",
    "name": "Interruptor termomagnético CHINT NXB-63H · 2P C25",
    "group": "protecciones",
    "price": 9490,
    "stock": 3,
    "unit": "unidad",
    "description": "Protección para tablero en la referencia 2P C25. Verifica capacidad de corte y coordinación con el circuito antes de elegir.",
    "family": "breaker",
    "source": [
      "Ficha CHINT · familia NXB-63H",
      "https://www.chintglobal.com/pe/es/products/low-voltage/iec/final-power-distribution/nxb-63h.html"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "6901800711025",
    "name": "Interruptor termomagnético CHINT NXB-63H · 2P C32",
    "group": "protecciones",
    "price": 9490,
    "stock": 4,
    "unit": "unidad",
    "description": "Protección para tablero en la referencia 2P C32. Verifica capacidad de corte y coordinación con el circuito antes de elegir.",
    "family": "breaker",
    "source": [
      "Ficha CHINT · familia NXB-63H",
      "https://www.chintglobal.com/pe/es/products/low-voltage/iec/final-power-distribution/nxb-63h.html"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "6901800711056",
    "name": "Interruptor termomagnético CHINT NXB-63H · 2P C63",
    "group": "protecciones",
    "price": 10490,
    "stock": 2,
    "unit": "unidad",
    "description": "Protección para tablero en la referencia 2P C63. Verifica capacidad de corte y coordinación con el circuito antes de elegir.",
    "family": "breaker",
    "source": [
      "Ficha CHINT · familia NXB-63H",
      "https://www.chintglobal.com/pe/es/products/low-voltage/iec/final-power-distribution/nxb-63h.html"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "6901800711032",
    "name": "Interruptor termomagnético CHINT NXB-63H · 2P C40",
    "group": "protecciones",
    "price": 8490,
    "stock": 7,
    "unit": "unidad",
    "description": "Protección para tablero en la referencia 2P C40. Verifica capacidad de corte y coordinación con el circuito antes de elegir.",
    "family": "breaker",
    "source": [
      "Ficha CHINT · familia NXB-63H",
      "https://www.chintglobal.com/pe/es/products/low-voltage/iec/final-power-distribution/nxb-63h.html"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "6901800710585",
    "name": "Interruptor termomagnético CHINT NXB-63H · 1P C6",
    "group": "protecciones",
    "price": 4490,
    "stock": 9,
    "unit": "unidad",
    "description": "Protección para tablero en la referencia 1P C6. Verifica capacidad de corte y coordinación con el circuito antes de elegir.",
    "family": "breaker",
    "source": [
      "Ficha CHINT · familia NXB-63H",
      "https://www.chintglobal.com/pe/es/products/low-voltage/iec/final-power-distribution/nxb-63h.html"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "6901800710592",
    "name": "Interruptor termomagnético CHINT NXB-63H · 1P C10",
    "group": "protecciones",
    "price": 4490,
    "stock": 9,
    "unit": "unidad",
    "description": "Protección para tablero en la referencia 1P C10. Verifica capacidad de corte y coordinación con el circuito antes de elegir.",
    "family": "breaker",
    "source": [
      "Ficha CHINT · familia NXB-63H",
      "https://www.chintglobal.com/pe/es/products/low-voltage/iec/final-power-distribution/nxb-63h.html"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "3245064115049",
    "name": "Interruptor diferencial · 2P 25 A",
    "group": "protecciones",
    "price": 19990,
    "stock": 6,
    "unit": "unidad",
    "description": "Dispositivo diferencial para tablero. Antes de elegirlo, confirma sensibilidad, tipo y coordinación con la protección del circuito.",
    "family": null,
    "source": null,
    "ask": false,
    "needsModel": true
  },
  {
    "sku": "4014855202164",
    "name": "Disco flap Klingspor SMT 324 Extra · 115 mm, grano 40",
    "group": "herramientas",
    "price": 1990,
    "stock": 10,
    "unit": "unidad",
    "description": "Accesorio para desbastar con una herramienta compatible. Comprueba el diámetro del disco, la velocidad admitida y el material de trabajo.",
    "family": "disc",
    "source": [
      "Ficha Klingspor · familia SMT 324 Extra",
      "https://www.klingspor.cl/productos/discos-abrasivos-de-laminas/smt-324-extra"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "133220 SOLAR",
    "name": "Luminaria solar LED vial con control remoto",
    "group": "luces",
    "price": 19990,
    "stock": 2,
    "unit": "unidad",
    "description": "Para iluminar el espacio según el tipo de luminaria y su montaje. Revisa las dimensiones y condiciones de uso para elegir la referencia adecuada.",
    "family": null,
    "source": null,
    "ask": false,
    "needsModel": true
  },
  {
    "sku": "7807332028459",
    "name": "Luminaria Apolo II blanca · LED 36 W, 3000 K",
    "group": "luces",
    "price": 80990,
    "stock": 2,
    "unit": "unidad",
    "description": "Para iluminar el espacio según el tipo de luminaria y su montaje. Revisa las dimensiones y condiciones de uso para elegir la referencia adecuada.",
    "family": "luminaire",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "6951455212118",
    "name": "Luminaria LED solar de exterior · IP65",
    "group": "luces",
    "price": 24990,
    "stock": 2,
    "unit": "unidad",
    "description": "Para iluminar el espacio según el tipo de luminaria y su montaje. Revisa las dimensiones y condiciones de uso para elegir la referencia adecuada.",
    "family": null,
    "source": null,
    "ask": false,
    "needsModel": true
  },
  {
    "sku": "FERR00352",
    "name": "Malla autoadhesiva URO para juntas de volcanita",
    "group": "taller",
    "price": 1490,
    "stock": 40,
    "unit": "unidad",
    "description": "Complemento para trabajos de mantenimiento. Confirma la presentación, la superficie o el equipo compatible antes de usarlo.",
    "family": null,
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "7506181300593",
    "name": "Módulo interruptor BTicino Màtix AM5001 · 16 A",
    "group": "placas",
    "price": 4990,
    "stock": 50,
    "unit": "unidad",
    "description": "Componente para completar, renovar o terminar un punto eléctrico. Comprueba la línea, el formato y el número de módulos antes de elegir.",
    "family": null,
    "source": [
      "Ficha BTicino · modelo AM5001, EAN distinto",
      "https://www.bticino.cl/es/productos/interruptor-912-16a-250-vac-blanco-matix-bticino-am5001"
    ],
    "ask": false,
    "needsModel": true
  },
  {
    "sku": "7807355878178",
    "name": "Módulo tomacorriente Schneider Electric Génesis · 10 A, 2P+T",
    "group": "placas",
    "price": 8990,
    "stock": 18,
    "unit": "unidad",
    "description": "Componente para completar, renovar o terminar un punto eléctrico. Comprueba la línea, el formato y el número de módulos antes de elegir.",
    "family": null,
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "10307180162A15577801",
    "name": "Repetidor Wi-Fi 6 Movistar",
    "group": "redes",
    "price": 27990,
    "stock": 7,
    "unit": "unidad",
    "description": "Accesorio o equipo para tu red local. Confirma el formato, el estándar y la compatibilidad con los dispositivos de tu instalación.",
    "family": "extender",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "85277",
    "name": "Rollo de cable eléctrico flexible",
    "group": "cables",
    "price": 22490,
    "stock": 8,
    "unit": "rollo · longitud por confirmar",
    "description": "Conductor flexible para instalaciones o reparaciones. Confirma sección, color, aislación y longitud de la presentación antes de elegirlo.",
    "family": "wire",
    "source": null,
    "ask": true,
    "needsModel": true
  },
  {
    "sku": "7808773602833",
    "name": "Rollo de cable flexible Madeco verde 1,5 mm²",
    "group": "cables",
    "price": 24990,
    "stock": 1,
    "unit": "rollo · longitud por confirmar",
    "description": "Conductor flexible para instalaciones o reparaciones. Confirma sección, color, aislación y longitud de la presentación antes de elegirlo.",
    "family": "wire",
    "source": null,
    "ask": true,
    "needsModel": false
  },
  {
    "sku": "ROLLO DE FILM",
    "name": "Rollo de film",
    "group": "taller",
    "price": 5000,
    "stock": 12,
    "unit": "rollo",
    "description": "Complemento para trabajos de mantenimiento. Confirma la presentación, la superficie o el equipo compatible antes de usarlo.",
    "family": null,
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "7891265566157",
    "name": "Soporte Starrett A10 con broca piloto para sierras copa de 32 a 210 mm",
    "group": "herramientas",
    "price": 17990,
    "stock": 12,
    "unit": "unidad",
    "description": "Herramienta o accesorio para tareas de taller e instalación. Comprueba las dimensiones y la compatibilidad con el material o equipo de trabajo.",
    "family": null,
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "49659551440",
    "name": "Soporte Starrett A4 con broca piloto para sierras copa de 14 a 30 mm",
    "group": "herramientas",
    "price": 11990,
    "stock": 12,
    "unit": "unidad",
    "description": "Herramienta o accesorio para tareas de taller e instalación. Comprueba las dimensiones y la compatibilidad con el material o equipo de trabajo.",
    "family": null,
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "7891265005069",
    "name": "Sierra copa Starrett Fast Cut 54 mm",
    "group": "herramientas",
    "price": 14990,
    "stock": 1,
    "unit": "unidad",
    "description": "Accesorio de perforación de 54 mm. Comprueba el soporte y el material a perforar para seleccionar la copa correcta.",
    "family": "holesaw",
    "source": [
      "Ficha Starrett · familia Fast Cut 54 mm",
      "https://www.starrett.com/products/power-tool-accessories-and-hand-tools/hole-saws/fast-cut-bi-metal-hole-saws/FCH0218-G"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "7891265005120",
    "name": "Sierra copa Starrett Fast Cut 25 mm",
    "group": "herramientas",
    "price": 9990,
    "stock": 2,
    "unit": "unidad",
    "description": "Accesorio de perforación de 25 mm. Comprueba el soporte y el material a perforar para seleccionar la copa correcta.",
    "family": "holesaw",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "7891265004826",
    "name": "Sierra copa Starrett Fast Cut Extra Cobalt 19 mm",
    "group": "herramientas",
    "price": 9990,
    "stock": 1,
    "unit": "unidad",
    "description": "Accesorio de perforación de 19 mm. Comprueba el soporte y el material a perforar para seleccionar la copa correcta.",
    "family": "holesaw",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "4213",
    "name": "Salida de caja conduit PVC 50 × 50 mm",
    "group": "conexiones",
    "price": 990,
    "stock": 11,
    "unit": "unidad",
    "description": "Accesorio de unión, aislación o canalización. Revisa medidas, presentación y compatibilidad con las piezas de tu instalación.",
    "family": "box-adapter",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "2211",
    "name": "Salida de caja conduit PVC 32 × 32 mm",
    "group": "conexiones",
    "price": 490,
    "stock": 2,
    "unit": "unidad",
    "description": "Accesorio de unión, aislación o canalización. Revisa medidas, presentación y compatibilidad con las piezas de tu instalación.",
    "family": "box-adapter",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "969377",
    "name": "Separador plástico modular para cañería",
    "group": "conexiones",
    "price": 10000,
    "stock": 70,
    "unit": "presentación por confirmar",
    "description": "Accesorio de unión, aislación o canalización. Revisa medidas, presentación y compatibilidad con las piezas de tu instalación.",
    "family": null,
    "source": null,
    "ask": true,
    "needsModel": false
  },
  {
    "sku": "574",
    "name": "Shampoo para autos JJ · 500 ml",
    "group": "taller",
    "price": 2999,
    "stock": 4,
    "unit": "unidad",
    "description": "Complemento para trabajos de mantenimiento. Confirma la presentación, la superficie o el equipo compatible antes de usarlo.",
    "family": null,
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "741",
    "name": "Silicona en crema JJ · 500 ml",
    "group": "taller",
    "price": 2990,
    "stock": 2,
    "unit": "unidad",
    "description": "Complemento para trabajos de mantenimiento. Confirma la presentación, la superficie o el equipo compatible antes de usarlo.",
    "family": null,
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "290",
    "name": "Silicona neutra universal Seal Bond negra",
    "group": "taller",
    "price": 2490,
    "stock": 15,
    "unit": "unidad",
    "description": "Complemento para trabajos de mantenimiento. Confirma la presentación, la superficie o el equipo compatible antes de usarlo.",
    "family": "sealant",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "2901",
    "name": "Silicona neutra universal Seal Bond blanca",
    "group": "taller",
    "price": 2490,
    "stock": 9,
    "unit": "unidad",
    "description": "Complemento para trabajos de mantenimiento. Confirma la presentación, la superficie o el equipo compatible antes de usarlo.",
    "family": "sealant",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "SIRENA ALARMA",
    "name": "Sirena de alarma comunitaria inalámbrica con control remoto",
    "group": "seguridad",
    "price": 29990,
    "stock": 2,
    "unit": "unidad",
    "description": "Sirena para señalización sonora con control remoto. Incluye respaldo por batería y cargador. Consulta alcance y montaje.",
    "family": "siren",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "452",
    "name": "Soporte modular plástico BTicino Màtix para interruptor o enchufe",
    "group": "placas",
    "price": 2000,
    "stock": 5,
    "unit": "unidad",
    "description": "Componente para completar, renovar o terminar un punto eléctrico. Comprueba la línea, el formato y el número de módulos antes de elegir.",
    "family": "plate",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "JACK180",
    "name": "Conector Keystone Sup-Link UTP Cat 6 · 180°",
    "group": "redes",
    "price": 1490,
    "stock": 23,
    "unit": "unidad",
    "description": "Accesorio o equipo para tu red local. Confirma el formato, el estándar y la compatibilidad con los dispositivos de tu instalación.",
    "family": "keystone",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "882658298851",
    "name": "Switch Cisco Small Business SF100D-08",
    "group": "redes",
    "price": 140000,
    "stock": 1,
    "unit": "unidad",
    "description": "Accesorio o equipo para tu red local. Confirma el formato, el estándar y la compatibilidad con los dispositivos de tu instalación.",
    "family": "switch",
    "source": [
      "Catálogo Cisco · incluye SF100D-08",
      "https://www.cisco.com/c/dam/en/us/products/collateral/switches/small-business-smart-switches/prod_ov_C22-587115.pdf"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "7807371007941",
    "name": "Tablero de empotrar Lexo LWDF-8 · 8 polos",
    "group": "tableros",
    "price": 8990,
    "stock": 19,
    "unit": "unidad",
    "description": "Gabinete empotrable para organizar hasta ocho polos. Comprueba ocupación y profundidad según tus módulos.",
    "family": "small-panel",
    "source": [
      "Ficha Lexo · EAN coincidente",
      "https://lexo.cl/products/tablero-embutido-8-polos-tapa-color-blanco-lh-ip41-lexo"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "608624",
    "name": "Tablero de empotrar Ekoline T-4 · puerta transparente",
    "group": "tableros",
    "price": 6990,
    "stock": 7,
    "unit": "unidad",
    "description": "Gabinete de empotrar para organizar componentes eléctricos. Comprueba la cantidad de módulos y el espacio disponible para cableado.",
    "family": "panel",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "285707",
    "name": "Tablero de empotrar Ekoline T-16 · puerta transparente",
    "group": "tableros",
    "price": 16990,
    "stock": 3,
    "unit": "unidad",
    "description": "Gabinete de empotrar para organizar componentes eléctricos. Comprueba la cantidad de módulos y el espacio disponible para cableado.",
    "family": "panel",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "285706",
    "name": "Tablero de empotrar Ekoline T-6 · puerta transparente",
    "group": "tableros",
    "price": 8990,
    "stock": 3,
    "unit": "unidad",
    "description": "Gabinete de empotrar para organizar componentes eléctricos. Comprueba la cantidad de módulos y el espacio disponible para cableado.",
    "family": "panel",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "7807354001539",
    "name": "Tablero sobrepuesto MEC T10 · puerta transparente",
    "group": "tableros",
    "price": 13990,
    "stock": 10,
    "unit": "unidad",
    "description": "Gabinete de montaje sobrepuesto para organizar componentes eléctricos. Comprueba la cantidad de módulos y el espacio disponible para cableado.",
    "family": "panel",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "8011564062207",
    "name": "Tablero sobrepuesto Gewiss GW40104 · 24 módulos",
    "group": "tableros",
    "price": 93990,
    "stock": 4,
    "unit": "unidad",
    "description": "Gabinete de montaje sobrepuesto para organizar componentes eléctricos. Comprueba la cantidad de módulos y el espacio disponible para cableado.",
    "family": "panel",
    "source": [
      "Ficha Gewiss Chile · referencia GW40104",
      "https://www.gewiss.com/cl/es/products/product.1000002.1000085.GW40104"
    ],
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "285709",
    "name": "Tablero sobrepuesto T-8 · puerta transparente",
    "group": "tableros",
    "price": 10990,
    "stock": 6,
    "unit": "unidad",
    "description": "Gabinete de montaje sobrepuesto para organizar componentes eléctricos. Comprueba la cantidad de módulos y el espacio disponible para cableado.",
    "family": "panel",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "CODIGO3TAP01",
    "name": "Tapa ciega Zama",
    "group": "placas",
    "price": 200,
    "stock": 193,
    "unit": "unidad",
    "description": "Componente para completar, renovar o terminar un punto eléctrico. Comprueba la línea, el formato y el número de módulos antes de elegir.",
    "family": "blank-plate",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "6938818301191",
    "name": "Teléfono fijo IP Yealink SIP-T21P E2",
    "group": "redes",
    "price": 29990,
    "stock": 4,
    "unit": "unidad",
    "description": "Teléfono IP de escritorio. Yealink indica fin de soporte del SIP-T21P E2. Antes de considerarlo, verifica compatibilidad y soporte para tu telefonía.",
    "family": "phone",
    "source": [
      "Ficha Yealink · modelo y estado de soporte",
      "https://www.yealink.com/en/product-detail/ip-phone-t21pe2"
    ],
    "ask": false,
    "needsModel": true
  },
  {
    "sku": "E6012JINH",
    "name": "Terminal verde JINH E6012 · bolsa de 100 unidades",
    "group": "conexiones",
    "price": 2490,
    "stock": 10,
    "unit": "bolsa de 100",
    "description": "Accesorio de unión, aislación o canalización. Revisa medidas, presentación y compatibilidad con las piezas de tu instalación.",
    "family": "ferrule",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "7808304326092",
    "name": "Tubo LED bipolar D.R.L. Lighting · 18 W",
    "group": "luces",
    "price": 2000,
    "stock": 25,
    "unit": "unidad",
    "description": "Para iluminar el espacio según el tipo de luminaria y su montaje. Revisa las dimensiones y condiciones de uso para elegir la referencia adecuada.",
    "family": "tube-light",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "210235XQGG3263000005",
    "name": "Cámara analógica UNV · 5 MP, lente 2,8 mm",
    "group": "seguridad",
    "price": 24990,
    "stock": 2,
    "unit": "unidad",
    "description": "Cámara analógica para un sistema con grabador compatible. Lente de 2,8 mm, 5 MP y alimentación de 12 V CC.",
    "family": "bullet-camera",
    "source": null,
    "ask": false,
    "needsModel": true
  },
  {
    "sku": "6977362513797",
    "name": "Switch PoE Wiking by Wi-Tek WK-PS210 · 100 Mb/s",
    "group": "redes",
    "price": 29990,
    "stock": 1,
    "unit": "unidad",
    "description": "Accesorio o equipo para tu red local. Confirma el formato, el estándar y la compatibilidad con los dispositivos de tu instalación.",
    "family": "switch",
    "source": null,
    "ask": false,
    "needsModel": false
  },
  {
    "sku": "3245064078054",
    "name": "Interruptor automático Legrand DX³ · 2P C50",
    "group": "protecciones",
    "price": 299900,
    "stock": 1,
    "unit": "unidad",
    "description": "Protección para tablero en la referencia 2P C50. Verifica capacidad de corte y coordinación con el circuito antes de elegir.",
    "family": "breaker",
    "source": null,
    "ask": false,
    "needsModel": true
  }
];

;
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
  ['¿Qué marcas puedo ver en el catálogo?', 'Trabajamos con cámaras IMOU, Cisco y UNV. En cada ficha puedes revisar el modelo disponible y sus características.'],
  ['¿Dónde están ubicados?', 'Estamos en Batuco, comuna de Lampa. La dirección exacta, los horarios y el canal directo los confirmaremos en la página de contacto.'],
  ['¿Hay despacho a mi comuna?', 'Puedes elegir retiro en Batuco o despacho indicando tu comuna y región. El costo y el plazo se informan antes de pagar.'],
  ['¿El cable se vende por metro o por rollo?', 'La unidad aparece junto al precio. Cuando la longitud o el formato del listado está pendiente, la ficha ofrece una consulta antes de añadir el producto al carrito.'],
  ['¿Cómo gestiono cambios o garantía?', 'Conserva la boleta o factura, el SKU y los antecedentes de la compra. La página de cambios explica la diferencia entre garantía legal y retracto.'],
];

const POLITICAS = {
  envios: {title:'Envíos y retiro', intro:'Elige la entrega que te convenga. Los detalles dependen de la comuna, las dimensiones del pedido y la disponibilidad.', sections:[
    ['Retiro en Batuco','El retiro se coordinará una vez confirmada la disponibilidad. Antes de pagar se mostrará la dirección, el horario y desde cuándo se podrá retirar el pedido.'],
    ['Despacho a regiones','El pedido se revisa según su destino y características. Antes del pago se informará el costo por separado y la fecha o rango estimado.'],
    ['Seguimiento','Cuando tu pedido se despache, te informaremos el transportista y el dato de seguimiento disponible. La cobertura de instalación de cámaras se cotiza por separado.'],
  ]},
  cambios: {title:'Cambios y devoluciones', intro:'Información de referencia para la futura tienda de Cyber Chile Electric.', sections:[
    ['Garantía legal','Si un producto nuevo presenta una falla cubierta por la garantía legal, puedes ejercer los derechos aplicables de reparación, cambio o devolución en el plazo legal. SERNAC indica un plazo de seis meses para productos nuevos desde su recepción.'],
    ['Derecho a retracto','Para compras a distancia rige el plazo general aplicable de 10 días. Revisa las condiciones del pedido y las exclusiones admitidas por ley, que deberán informarse de forma destacada antes de contratar.'],
    ['Cómo solicitar atención','Guarda el comprobante de compra y el código del producto. El canal, la dirección y el proceso de recepción se incorporarán antes de abrir las ventas.'],
  ], source:['Comercio electrónico y derechos del consumidor · SERNAC','https://www.sernac.cl/portal/618/w3-propertyvalue-20982.html']},
  terminos: {title:'Términos de compra', intro:'Borrador para la tienda online de Cyber Chile Electric.', sections:[
    ['Información antes de comprar','Cada ficha identifica la referencia, presentación y precio en pesos chilenos. Los precios son netos y se les suma el IVA. La tienda confirma existencia, entrega y costo de despacho antes del pago.'],
    ['Confirmación de una orden','El resumen de una compra real incluirá los productos, cantidades, condiciones de entrega y monto total. Las condiciones de pago y el canal de soporte deberán estar publicados antes de abrir el servicio.'],
    ['Identificación del vendedor','Razón social, RUT, dirección y canal comercial pendientes de confirmación. El carrito del prototipo permite revisar el recorrido con los precios del exporte.'],
  ], source:['Reglamento de Comercio Electrónico · Biblioteca del Congreso Nacional','https://www.bcn.cl/leychile/Navegar/imprimir?idNorma=1165504&idParte=0']},
  privacidad: {title:'Política de privacidad', intro:'Borrador para revisión del responsable de la tienda.', sections:[
    ['Uso de esta vista de prueba','El carrito guarda códigos y cantidades en este navegador. Los formularios presentan un resumen local y sus datos se eliminan al salir de la vista. Esta versión no transmite consultas, órdenes ni datos de pago.'],
    ['Datos de una tienda habilitada','Se solicitarán datos necesarios para responder consultas, cotizar, gestionar compras o coordinar entregas. El uso comercial adicional requerirá una opción separada y voluntaria.'],
    ['Responsable y derechos','Antes de abrir la tienda deberán informarse la identidad y contacto del responsable, destinatarios, conservación, bases de tratamiento y canal para ejercer los derechos aplicables.'],
  ], source:['Normativa de protección de datos · Biblioteca del Congreso Nacional','https://www.bcn.cl/leychile/Navegar/imprimir?idNorma=1209272']},
};

;
const FOTOS = {
  '7807355878178':'https://www.easy.cl/modulo-tomacorriente-10a-2pt-genesis-blanco-schneider-173681/p',
  '7891265004826':'https://www.easy.cl/sierra-copa-bimetal-19-mm-34-starrett-878021/p',
  '745883588428':'https://www.abt.com/Linksys-Wireless-N-Internet-Home-Monitoring-Camera-WVC80N/p/44410.html',
  '4417':'https://www.easy.cl/bomba-periferica-370w-btpm37-ce-1402786/p',
  '3165140658263':'https://www.easy.cl/disco-de-corte-standard-for-metal-7-x-16mm-bosch-mkzpuhepjk/p',
  '7891265566157':'https://www.easy.cl/toma-soporte-sierra-copa-a10-starrett-mksrqi74bt/p',
  '7808304326092':'https://www.easy.cl/tubo-led-18w-luz-fria-drl-1228127/p',
  '7805070026096':'https://www.easy.cl/cinta-electrica-19-mm-x-183-m-temflex-165-negro-1202700/p',
  '3245064115049':'https://www.cmatic.cl/shop/411504-interruptor-diferencial-dx3-id-2p-25a-30ma-tipo-ac-411504-legrand-6196',
  '3606480587689':'https://eecol.cl/interruptores/9187-interruptor-automatico-1p-40a-c-6ka-easy-9.html',
  '4002632921162':'https://martor.com/es-ES/p/hoja-secumax-no-3550',
  '4002632972133':'https://www.tooler.eu/catalog/product/view/id/610200/',
  '6976391034020':'https://www.compumaxonline.com/product/9494/camara-ip-wifi-pt-full-color-3mp-vision-nocturna-sirena-110db-exterior-interior',
  '7506181316136':'https://eecol.cl/placas-para-armar/253-placa-1-puesto-blanco-tecnopolimero.html',
  '7807371007941':'https://lexo.cl/products/tablero-embutido-8-polos-tapa-color-blanco-lh-ip41-lexo',
  '7807371008054':'https://lexo.cl/products/barra-repartidora-tetrapolar-7-polos-4-barras-125a-jh8407-lexo',
  '7807371009709':'https://lexo.cl/products/conector-conico-amarillo-e-44-bl50',
  '7807371009723':'https://lexo.cl/products/conector-conico-amarillo-e-44-bolsa-100-lexo',
  '7891265005069':'https://www.starrett.com/products/power-tool-accessories-and-hand-tools/hole-saws/fast-cut-bi-metal-hole-saws/FCH0218-G',
  '8011564062207':'https://www.gewiss.com/cl/es/products/product.1000002.1000085.GW40104',
  '8012199665399':'https://www.bticino.com/products/bt-am5180',
  '3245064076722':'https://www.legrand.cl/es/productos/dx3-interruptor-magnetotermico-dx3-6000-10ka-1-polo-230400v-25a-curva-407672',
  '7891265005120':'https://starrett.com.br/serra-copo-25mm',
};

const FOTOS_SERIE = {
  '285706':'tablero de empotrar de 6 módulos (Sassin)',
  '3165140968850':'disco de corte 4½″ (DeWalt)',
  '51125726788':'disco de desbaste 7″ (DeWalt)',
  '7506181316471':'placa Matix de 2 módulos blanca',
  'ROLLO DE FILM':'film stretch transparente',
  'V102626':'disco de desbaste 4½″ (Atlas)',
  '2901':'silicona neutra universal blanca (Ceys)',
  '25877':'guante de cabritilla',
  '608624':'tablero de empotrar de 4 módulos',
  '133220 SOLAR':'luminaria solar LED con panel',
  '6951455212118':'luminaria solar LED con panel',
  '210235XQGG3263000005':'cámara análoga bala 5 MP',
  'EN12413':'disco de corte 9″ Atlas',
  '4014855210923':'disco de corte metal 9″',
  'CODIGO3TAP01':'tapa ciega plástica',
  'SIRENA ALARMA':'sirena de alarma comunitaria',
  '4059952588438':'disco Bosch Standard para metal 115 mm',
  '7807354000815':'enchufe volante 2P+T negro (Rosi)',
  '61591':'guante de nylon con palma de nitrilo',
  '51125726801':'disco de desbaste 9″ (Dewalt)',
  '158344':'foco solar LED con panel',
  '3245064035774':'Legrand 1P 20 A',
  '17211477':'Legrand DX³ de 1 polo',
  '3414970687166':'Legrand DX³ de 1 polo',
  '614Z0506':'conector cónico N.º 33',
  '3330044':'conector cónico Lexo E-44',
  '6901800710585':'CHINT NXB-63H de 1 polo',
  '6901800710592':'CHINT NXB-63H de 1 polo',
  '6901800710608':'CHINT NXB-63H de 1 polo',
  '6901800711018':'CHINT NXB-63H de 2 polos',
  '6901800711025':'CHINT NXB-63H de 2 polos',
  '6901800711032':'CHINT NXB-63H de 2 polos',
  '6901800711049':'CHINT NXB-63H de 2 polos',
  '6901800711056':'CHINT NXB-63H de 2 polos',
  '7506181300593':'BTicino Màtix AM5001',
  '8012199665443':'BTicino Màtix AM5113'
};

const COPY_PRODUCTO = {
 "158344": "Luz solar para patios y accesos sin tirar cables a la red: el panel va aparte, donde reciba más sol, y la luz se maneja con control remoto.",
 "FACEPLATE120": "Placa de red de un puerto para dejar el punto de internet ordenado en la pared.",
 "7506181316136": "Placa blanca Màtix para un módulo: la terminación limpia para enchufes o interruptores de la misma línea.",
 "7506181316471": "Placa blanca Màtix para dos módulos: combina interruptor y enchufe de la misma línea en un solo punto.",
 "7807371008054": "Barra Lexo tetrapolar de 7 polos y 125 A para repartir la alimentación dentro del tablero de forma ordenada.",
 "6976391034020": "Cámara IMOU Wi-Fi para exterior, móvil y con imagen a color: pensada para vigilar patios, portones y entradas.",
 "4002632972133": "Cuchillo MARTOR con hoja protegida: abre cajas y corta film cuidando tus manos y lo que viene dentro.",
 "7804625188159": "Cable flexible Madeco azul de 2,5 mm², fácil de pasar por ductos y cajas.",
 "2043293400": "Cable flexible EVA Flex Green blanco de 2,5 mm² para instalaciones y reparaciones.",
 "7808773602888": "Cable flexible Madeco verde de 2,5 mm², el color habitual para la tierra de protección.",
 "8431044300443": "Caja estanca de 108 × 108 × 64 mm para proteger uniones en patios, bodegas o zonas con polvo y humedad.",
 "43BG": "Catalizador Renner para preparar esmalte epóxico. Úsalo con el sistema y la proporción que indica la ficha.",
 "7805070026096": "Cinta aislante 3M Temflex 165 de 19 mm × 18,3 m: la de siempre para aislar, amarrar e identificar cables.",
 "3330044": "Conector cónico amarillo para unir conductores a rosca, sin soldar. Se vende por unidad.",
 "7807371009723": "Bolsa de 100 conectores cónicos Lexo E-44: stock para varias obras sin quedarte corto.",
 "614Z0506": "Bolsa de 100 conectores cónicos naranjos N.º 33 para uniones rápidas y ordenadas.",
 "7807371009709": "Bolsa de 50 conectores cónicos Lexo E-44: la cantidad justa para una remodelación.",
 "CRAFTSMAN": "Cortadora de césped Craftsman de 36 V sin cable: corta el pasto sin extensiones ni bencina.",
 "CODO50": "Curva de PVC de 50 mm para cambiar de dirección una canalización sin forzar los cables.",
 "745883588428": "Cámara IP inalámbrica Cisco WVC80N. Es un modelo antiguo: confirma con la tienda que sirva para tu equipo y celular.",
 "4059952588438": "Disco Bosch Standard para cortes en metal con esmeril angular. Revisa que el diámetro coincida con tu herramienta.",
 "3165140968850": "Disco Bosch X521 de 4½″ y grano 40 para trabajo en metal con esmeril angular.",
 "EN12413": "Disco Aquiles de 9″ para cortes en metal con esmeril grande.",
 "4014855210923": "Disco de corte Kronenflex de 9″ para piezas grandes con esmeril de la misma medida.",
 "3165140658263": "Disco Bosch Standard de 7″ para cortar metal con esmeril angular.",
 "V102626": "Disco de desbaste Skilful de 4½″ para rebajar soldaduras y rebabas.",
 "51125726801": "Disco de desbaste de 9″ para rebajar metal en trabajos pesados.",
 "51125726788": "Disco de desbaste 3M de 7″ para soldaduras y terminaciones en metal.",
 "2507BY": "Disolvente Renner para sistemas epóxicos. Usa la referencia que pide la ficha de tu esmalte.",
 "PA500A": "Equipo de elevación con cable Alpina PA500A para subir carga en el taller sin esfuerzo. Confirma la capacidad antes de usarlo.",
 "2507BN": "Disolvente Renner para sistemas epóxicos. Usa la referencia que pide la ficha de tu esmalte.",
 "4417": "Electrobomba periférica de 370 W a 220 V para mover agua en casa o taller.",
 "8012199665399": "Enchufe BTicino Màtix de 10 A: reemplaza o suma puntos de corriente con la línea Màtix.",
 "8012199665443": "Enchufe BTicino Màtix AM5113 de 10 A, el módulo económico para completar tus puntos.",
 "7807354000815": "Enchufe hembra volante 2P+T de 10/16 A para armar o reparar extensiones.",
 "ENCHUFES INDUSTRIAL": "Enchufes industriales hembra para conexiones de trabajo exigentes. Consulta la cantidad por pack.",
 "3020BG": "Esmalte epóxico Renner Epomar HB rojo: acabado resistente para pisos, estructuras y maquinaria.",
 "6918BG": "Esmalte epóxico Renner Epomar HB verde: protege y marca zonas de trabajo con un acabado resistente.",
 "8424902348183": "Pack de 2 flexibles Mateu de 30 cm, 3/8″ × 3/8″, para conectar llaves y artefactos.",
 "61591": "Guantes de nitrilo talla 9/L para buen agarre y manos protegidas en el trabajo diario.",
 "25877": "Guantes de cabritilla talla 9/L: flexibles y resistentes para manipular materiales.",
 "4002632921162": "Repuesto industrial MARTOR SECUMAX 3550 para seguir cortando con seguridad.",
 "8431044300498": "Calota IDE blanca de sobreponer para 2 a 4 módulos: ideal cuando no quieres picar el muro.",
 "8431044300481": "Cofret IDE para 2 módulos, IP20: un mini tablero para interiores.",
 "6901800710608": "Automático CHINT de 1 polo, 16 A curva C, muy usado en circuitos de enchufes. Antes de comprar, confirma que el calibre y la capacidad de corte correspondan a tu circuito.",
 "3245064092548": "Automático Legrand DX³ de 3 polos y 16 A para circuitos trifásicos. Antes de comprar, confirma que el calibre y la capacidad de corte correspondan a tu circuito.",
 "3606480587689": "Automático Schneider Easy9 de 1 polo, 40 A curva C. Antes de comprar, confirma que el calibre y la capacidad de corte correspondan a tu circuito.",
 "3245064035774": "Automático Legrand TX³ de 1 polo y 20 A. Antes de comprar, confirma que el calibre y la capacidad de corte correspondan a tu circuito.",
 "3245064076746": "Automático de 1 polo y 40 A para tablero. Antes de comprar, confirma que el calibre y la capacidad de corte correspondan a tu circuito.",
 "3245060068646": "Automático Legrand C40 para tablero. Antes de comprar, confirma que el calibre y la capacidad de corte correspondan a tu circuito.",
 "3414970687166": "Automático Legrand DX³ de 1 polo y 20 A. Antes de comprar, confirma que el calibre y la capacidad de corte correspondan a tu circuito.",
 "17211477": "Automático Legrand DX³ de 1 polo y 25 A. Antes de comprar, confirma que el calibre y la capacidad de corte correspondan a tu circuito.",
 "3245064076722": "Automático Legrand DX³ C25. Antes de comprar, confirma que el calibre y la capacidad de corte correspondan a tu circuito.",
 "6901800711049": "Automático CHINT de 2 polos y 50 A: corta fase y neutro a la vez. Antes de comprar, confirma que el calibre y la capacidad de corte correspondan a tu circuito.",
 "6901800711018": "Automático CHINT de 2 polos y 25 A: corta fase y neutro a la vez. Antes de comprar, confirma que el calibre y la capacidad de corte correspondan a tu circuito.",
 "6901800711025": "Automático CHINT de 2 polos y 32 A: corta fase y neutro a la vez. Antes de comprar, confirma que el calibre y la capacidad de corte correspondan a tu circuito.",
 "6901800711056": "Automático CHINT de 2 polos y 63 A, habitual como general de tablero. Antes de comprar, confirma que el calibre y la capacidad de corte correspondan a tu circuito.",
 "6901800711032": "Automático CHINT de 2 polos y 40 A: corta fase y neutro a la vez. Antes de comprar, confirma que el calibre y la capacidad de corte correspondan a tu circuito.",
 "6901800710585": "Automático CHINT de 1 polo y 6 A para circuitos de poca carga. Antes de comprar, confirma que el calibre y la capacidad de corte correspondan a tu circuito.",
 "6901800710592": "Automático CHINT de 1 polo y 10 A, habitual en alumbrado. Antes de comprar, confirma que el calibre y la capacidad de corte correspondan a tu circuito.",
 "3245064115049": "Diferencial Legrand DX³-ID de 2 polos, 25 A, 30 mA tipo AC: ayuda a proteger a las personas ante fugas de corriente.",
 "4014855202164": "Disco flap Klingspor de 115 mm y grano 40: desbasta y deja la superficie más pareja.",
 "133220 SOLAR": "Luminaria solar tipo alumbrado público con control remoto, para pasajes, parcelas y estacionamientos.",
 "7807332028459": "Luminaria Apolo II blanca LED de 36 W y luz cálida (3000 K) para interiores.",
 "6951455212118": "Luminaria solar LED para exterior con protección IP65 contra polvo y chorros de agua.",
 "FERR00352": "Malla autoadhesiva URO para reforzar juntas de volcanita antes de pintar y evitar fisuras.",
 "7506181300593": "Módulo interruptor BTicino Màtix de 16 A para encender luces con la línea Màtix.",
 "7807355878178": "Tomacorriente Schneider Génesis de 10 A con tierra (2P+T).",
 "10307180162A15577801": "Repetidor Wi-Fi 6 para llevar la señal a las piezas o rincones donde no llega.",
 "85277": "Rollo de cable eléctrico flexible. Consulta sección y largo antes de comprar.",
 "7808773602833": "Rollo de cable flexible Madeco verde de 1,5 mm².",
 "ROLLO DE FILM": "Film para embalar y proteger muebles, herramientas y materiales del polvo.",
 "7891265566157": "Soporte Starrett A10 con broca piloto para sierras copa de 32 a 210 mm.",
 "49659551440": "Soporte Starrett A4 con broca piloto para sierras copa de 14 a 30 mm.",
 "7891265005069": "Sierra copa Starrett de 54 mm para pasadas de ductos y cerraduras.",
 "7891265005120": "Sierra copa Starrett de 25 mm para pasar cables y cañerías.",
 "7891265004826": "Sierra copa Starrett con cobalto de 19 mm para perforaciones pequeñas y exigentes.",
 "4213": "Salida de caja para conduit de PVC, 50 × 50 mm.",
 "2211": "Salida de caja para conduit de PVC, 32 × 32 mm.",
 "969377": "Separadores plásticos modulares para mantener las cañerías ordenadas y a la misma distancia.",
 "574": "Shampoo para autos JJ de 500 ml: lava y saca la suciedad del día a día.",
 "741": "Silicona en crema JJ de 500 ml para dar brillo y proteger plásticos y gomas.",
 "290": "Silicona neutra negra Seal Bond para sellar juntas y pasadas, sin el olor a vinagre de la acética.",
 "2901": "Silicona neutra blanca Seal Bond para sellar ventanas, artefactos y pasadas de cable.",
 "SIRENA ALARMA": "Sirena comunitaria con control remoto y batería de respaldo: un botón para avisar a tus vecinos.",
 "452": "Soporte BTicino Màtix: la base donde se montan interruptores y enchufes antes de poner la placa.",
 "JACK180": "Conector Keystone UTP Cat 6 para armar puntos de red ordenados.",
 "882658298851": "Switch Cisco de 8 puertos para conectar computadores, cámaras y equipos por cable.",
 "7807371007941": "Tablero de empotrar Lexo para 8 polos: deja las protecciones ordenadas y a ras del muro.",
 "608624": "Tablero de empotrar Ekoline de 4 módulos con puerta transparente.",
 "285707": "Tablero de empotrar Ekoline de 16 módulos: espacio para una casa completa.",
 "285706": "Tablero de empotrar Ekoline de 6 módulos con puerta transparente.",
 "7807354001539": "Tablero de sobreponer MEC de 10 módulos: se instala sin picar el muro.",
 "8011564062207": "Tablero Gewiss de sobreponer para 24 módulos, para instalaciones con varios circuitos.",
 "285709": "Tablero de sobreponer de 8 módulos con puerta transparente.",
 "CODIGO3TAP01": "Tapa ciega para cerrar el módulo que no usas y que la placa quede prolija.",
 "6938818301191": "Teléfono IP Yealink de escritorio. El fabricante ya no le da soporte: confirma que sirva con tu central.",
 "E6012JINH": "Bolsa de 100 terminales verdes E6012 para dejar las puntas de cable firmes en bornes.",
 "7808304326092": "Tubo LED de 18 W para cambiar el fluorescente por luz de menor consumo. Revisa la conexión antes de instalar.",
 "210235XQGG3263000005": "Cámara UNV de 5 MP con lente de 2,8 mm para ver zonas amplias. Funciona con grabador compatible y 12 V.",
 "6977362513797": "Switch PoE Wi-Tek: entrega datos y energía a cámaras IP por el mismo cable de red.",
 "3245064078054": "Automático Legrand DX³ de 2 polos y 50 A. Antes de comprar, confirma que el calibre y la capacidad de corte correspondan a tu circuito."
};

Object.entries({ '3245064076746': '3245064035774', '3245060068646': '3245064035774', '285707': '285706', '49659551440': '7891265566157' })
  .forEach(([sku, de]) => { if (!FOTOS[sku] && !FOTOS_SERIE[sku] && (FOTOS[de] || FOTOS_SERIE[de])) FOTOS_SERIE[sku] = de; });

;
const MARCO_CHILE = {
  "cambios": {
    "title": "Cambios y devoluciones",
    "intro": "Garantía legal, retracto de compras online y cómo solicitar atención.",
    "pdf": "Cambios_y_Devoluciones.pdf",
    "sections": [
      [
        "Garantía legal",
        "Si un producto nuevo presenta una falla o falta de conformidad en los casos previstos por la ley, el consumidor puede optar por reparación gratuita, cambio o devolución de lo pagado. El plazo general de la garantía legal es de seis meses desde que recibe el producto. En solicitudes por falla, conserva el comprobante u otro medio que acredite la compra."
      ],
      [
        "Retracto en compras a distancia",
        "Cuando corresponde, puedes ejercer el retracto dentro de los 10 días siguientes a la recepción del producto. Para un servicio, el plazo se cuenta desde su contratación y se ejerce antes de que se preste. Cuando corresponda el retracto y falte la confirmación escrita exigida por ley, el plazo puede extenderse a 90 días. El retracto puede ejercerse usando el mismo medio utilizado para contratar."
      ],
      [
        "Exclusiones y condiciones",
        "Las exclusiones de retracto se aplican solo en los casos autorizados por la normativa y deben informarse en forma previa, destacada y accesible. En servicios, una exclusión debe informarse expresamente antes de contratar. En bienes hechos según especificaciones del consumidor, revisa las condiciones legales del caso. Una exclusión de retracto no elimina la garantía legal."
      ],
      [
        "Cambios por preferencia",
        "Si un producto está en buen estado y no procede el retracto, un cambio por gusto o error al elegir depende de la política voluntaria que el comercio publique. Las condiciones de una eventual política voluntaria deberán comunicarse antes de comprar."
      ],
      [
        "Cómo gestionar una solicitud",
        "Identifica el pedido, producto y motivo, y conserva la acreditación de la compra. Al habilitar la venta se publicarán el canal operativo, la dirección de recepción y las instrucciones de entrega o retiro. Los derechos legales del consumidor siguen siendo aplicables."
      ]
    ],
    "sources": [
      [
        "SERNAC · Garantía legal",
        "https://www.sernac.cl/portal/618/w3-propertyvalue-8062.html"
      ],
      [
        "SERNAC · Comercio electrónico",
        "https://www.sernac.cl/portal/618/w3-propertyvalue-20982.html"
      ],
      [
        "BCN · Decreto 52 sobre retracto",
        "https://www.bcn.cl/leychile/navegar?idNorma=1206144"
      ]
    ]
  },
  "terminos": {
    "title": "Términos de compra",
    "intro": "Borrador comercial para la futura tienda en línea de Cyber Chile Electric.",
    "pdf": "Terminos_de_Compra.pdf",
    "sections": [
      [
        "Vendedor y contacto",
        "Antes de habilitar la compra se indicarán la razón social, RUT, domicilio y canal de contacto del vendedor. Cyber Chile Electric es el nombre comercial. La ubicación general es Batuco, Lampa."
      ],
      [
        "Oferta y precio",
        "La ficha y el pedido deberán indicar características esenciales, precio en pesos chilenos con los impuestos aplicables, unidad de venta y disponibilidad. Antes de aceptar la compra se mostrará el costo total, con el costo de despacho u otros cargos aplicables desglosados. Si falta información comercial, el sistema permite preparar una consulta."
      ],
      [
        "Revisión y confirmación",
        "El cliente podrá revisar productos, cantidades, condiciones, modalidad de entrega y total antes de aceptar de forma inequívoca. Una compra operativa debe generar una confirmación escrita con copia íntegra, clara y legible del contrato. Esta versión permite revisar un pedido de prueba sin pagos ni creación de una orden."
      ],
      [
        "Despacho o retiro",
        "La tienda informará disponibilidad, fecha o rango de entrega y si son días hábiles o corridos. También indicará restricciones y datos de retiro cuando corresponda. Las tarifas y coberturas del prototipo están pendientes de activación."
      ],
      [
        "Presupuestos de instalación",
        "Una consulta de cámaras no contrata el servicio. Una propuesta comercial deberá describir alcance, equipos, mano de obra, configuración, condiciones y precio antes de la aceptación. La información del formulario de prueba se muestra localmente."
      ],
      [
        "Posventa y derechos",
        "Consulta Cambios y devoluciones para distinguir la garantía legal, el derecho de retracto y una eventual política voluntaria. El documento definitivo deberá incorporar los canales de atención confirmados."
      ]
    ],
    "sources": [
      [
        "BCN · Ley 19.496",
        "https://www.bcn.cl/leychile/navegar?idNorma=61438"
      ],
      [
        "BCN · Reglamento de Comercio Electrónico",
        "https://www.bcn.cl/leychile/navegar?idNorma=1165504"
      ],
      [
        "SERNAC · Comercio electrónico",
        "https://www.sernac.cl/portal/618/w3-propertyvalue-20982.html"
      ]
    ]
  },
  "privacidad": {
    "title": "Política de privacidad",
    "intro": "Qué datos usa esta vista y qué deberá informar la tienda antes de recibir datos reales.",
    "pdf": "Politica_de_Privacidad.pdf",
    "sections": [
      [
        "Uso en el prototipo",
        "Tu navegador guarda el carrito, tus favoritos, los productos vistos, el tema claro u oscuro, el plazo de la oferta y los datos que escribas al preparar un pedido o una consulta, para no pedírtelos de nuevo. Nada de eso se envía solo: tú decides si copias o envías el resumen. No se pide tu ubicación. El enlace externo al mapa se abre cuando el visitante lo elige."
      ],
      [
        "Fines al activar la tienda",
        "La operación podrá necesitar nombre, datos de contacto, datos del pedido y dirección de entrega para atención, cotización, pago y despacho. Los datos para publicidad requieren un tratamiento separado con el fundamento aplicable. No se integra analítica, chat ni pasarela en esta versión de prueba."
      ],
      [
        "Información que debe completar el responsable",
        "Antes de recoger datos se publicarán la identidad y contacto del responsable, las finalidades, bases de tratamiento aplicables, plazos de conservación, destinatarios y, cuando corresponda, transferencias internacionales y garantías. Solo se solicitarán datos necesarios para cada finalidad."
      ],
      [
        "Derechos y vigencia",
        "La Ley 19.628 regula esta materia. La Ley 21.719, que modifica ese régimen, rige desde el 1 de diciembre de 2026 según la BCN. La política definitiva deberá ajustarse a la fecha efectiva de puesta en marcha e informar el canal para ejercer los derechos aplicables, incluidos acceso, rectificación y supresión, según corresponda."
      ],
      [
        "Borrar tus datos de prueba",
        "Para borrar todo lo guardado, elimina los datos de este sitio desde la configuración de tu navegador. En un equipo compartido, hazlo al terminar."
      ]
    ],
    "sources": [
      [
        "BCN · Ley 19.628",
        "https://www.bcn.cl/leychile/Navegar?dt=open&idLey=19628"
      ],
      [
        "BCN · Ley 21.719 y entrada en vigencia",
        "https://www.bcn.cl/leychile/Navegar/imprimir?idNorma=1209272"
      ]
    ]
  }
};

;
const OFERTA = { activa: true, porciento: 5, horas: 1, minimo: 30000, tope: 15000 };

const INSTALACION = [[1, 45000], [2, 75000], [4, 129000], [8, 239000]];

const INCLUYE = ['Montaje firme y ubicación pensada para cubrir cada acceso', 'Cableado ordenado y protegido', 'Configuración para ver las cámaras desde tu celular', 'Pruebas de imagen de día y de noche', 'Te enseñamos a usarlo antes de irnos'];

const PACKS = [
  { id: 'exterior', nombre: 'Exterior con buena señal', texto: 'Cámara Wi-Fi móvil para el patio o la entrada, con repetidor para que la señal llegue.', items: [['6976391034020', 1], ['10307180162A15577801', 1]] },
  { id: 'avisa', nombre: 'Ver y avisar', texto: 'Cámara exterior y sirena comunitaria con control remoto para dar la alerta.', items: [['6976391034020', 1], ['SIRENA ALARMA', 1]] },
  { id: 'interior', nombre: 'Interior doble', texto: 'Dos cámaras IP inalámbricas para local, oficina o bodega.', items: [['745883588428', 2]] },
];

const OPINIONES = [];

(() => {
  const clp = n => '$' + n.toLocaleString('es-CL');
  const inst = PREGUNTAS.find(q => q[0].startsWith('¿Cuánto cuesta y cuánto tarda'));
  if (inst) inst[1] = `La mano de obra parte en ${clp(INSTALACION[0][1])} + IVA por una cámara y en ${clp(INSTALACION[2][1])} + IVA hasta ${INSTALACION[2][0]} cámaras. Equipos y cable van aparte. El valor final y el plazo dependen de alturas, distancias y canalización.`;
  if (!OFERTA.activa) return;
  const cond = `${OFERTA.porciento}% sobre el valor neto de los productos en tu primera compra, desde ${clp(OFERTA.minimo)} netos y con un máximo de ${clp(OFERTA.tope)}. Dura ${OFERTA.horas === 1 ? '1 hora' : OFERTA.horas + ' horas'} desde tu primera visita. No incluye instalación ni despacho, y la tienda lo confirma antes del pago.`;
  PREGUNTAS.push(['¿Cómo funciona el descuento de primera compra?', cond]);
  MARCO_CHILE.terminos.sections.splice(2, 0, ['Descuento de primera compra', cond]);
})();

;
(() => {
  'use strict';
  const SH = (rx = 50, cx = 100) => `<ellipse cx="${cx}" cy="134" rx="${rx}" ry="6" fill="#0A1F3D" opacity=".13"/>`;
  const S = 'stroke="#A9B6C9" stroke-width="1.4"';
  const mods = (x, y, n, w, h, gap, fill) => Array.from({ length: n }, (_, i) => `<rect x="${x + i * (w + gap)}" y="${y}" width="${w}" height="${h}" rx="2" fill="${fill || 'url(#gD)'}"/>`).join('');
  const screw = (cx, cy, r = 4) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#gM)" stroke="#8496AE" stroke-width="1"/><path d="M${cx - r + 1} ${cy}h${2 * r - 2}" stroke="#6B7C95" stroke-width="1"/>`;

  const T = {
    breaker: (n = 1) => { const x0 = 100 - n * 15; let s = SH(34 + n * 14);
      for (let i = 0; i < n; i++) { const x = x0 + i * 30; s += `<rect x="${x}" y="14" width="30" height="104" rx="4" fill="url(#gB)" ${S}/><rect x="${x + 7}" y="21" width="16" height="9" rx="2" fill="#8EA0B8"/><rect x="${x + 7}" y="102" width="16" height="9" rx="2" fill="#8EA0B8"/><rect x="${x + 5}" y="42" width="20" height="13" rx="2" fill="#fff" stroke="#C9D3E1"/><rect x="${x + 8}" y="46" width="14" height="2" fill="#9AA9BF"/><rect x="${x + 8}" y="50" width="9" height="2" fill="#9AA9BF"/>`; }
      s += `<rect x="${x0 + 3}" y="64" width="${n * 30 - 6}" height="30" rx="3" fill="url(#gD)"/>`;
      for (let i = 0; i < n; i++) s += `<rect x="${x0 + i * 30 + 7}" y="68" width="16" height="22" rx="2" fill="#3A4860"/><rect x="${x0 + i * 30 + 7}" y="68" width="16" height="6" rx="2" fill="var(--ac,#FFB81C)"/>`;
      return s; },
    rcd: () => T.breaker(2) + `<rect x="106" y="32" width="20" height="8" rx="2" fill="var(--ac,#2F6FDE)"/>`,
    panel: (cols = 6, rows = 2) => { let s = SH(66) + `<rect x="34" y="14" width="132" height="108" rx="8" fill="url(#gB)" ${S}/><rect x="42" y="22" width="116" height="92" rx="5" fill="url(#gG)" opacity=".75" stroke="#9FB4CE"/>`;
      const rh = 92 / rows; for (let r = 0; r < rows; r++) { const y = 22 + r * rh + rh / 2 - 15; s += `<rect x="46" y="${y + 29}" width="108" height="3" fill="#8EA0B8" opacity=".7"/>`; const w = Math.min(14, 100 / cols); s += mods(50 + (104 - cols * (w + 2)) / 2, y, cols, w, 26, 2, 'url(#gD)'); }
      s += `<rect x="42" y="22" width="116" height="10" rx="3" fill="#fff" opacity=".25"/><circle cx="162" cy="68" r="2.4" fill="#7C8CA5"/>`; return s; },
    encl: () => SH(52) + `<rect x="48" y="26" width="104" height="82" rx="8" fill="url(#gB)" ${S}/><rect x="58" y="36" width="84" height="62" rx="4" fill="url(#gG)" opacity=".7" stroke="#9FB4CE"/>` + mods(76, 48, 4, 10, 30, 3, 'url(#gD)') + screw(54, 32, 2.5) + screw(146, 32, 2.5) + screw(54, 102, 2.5) + screw(146, 102, 2.5),
    junction: () => SH(58) + `<rect x="40" y="34" width="120" height="82" rx="9" fill="url(#gB)" ${S}/><rect x="50" y="44" width="100" height="62" rx="5" fill="#EEF2F8" stroke="#C9D3E1"/>` + screw(56, 50, 3) + screw(144, 50, 3) + screw(56, 100, 3) + screw(144, 100, 3) + `<rect x="58" y="116" width="14" height="10" rx="2" fill="url(#gD)"/><rect x="92" y="116" width="14" height="10" rx="2" fill="url(#gD)"/><rect x="128" y="116" width="14" height="10" rx="2" fill="url(#gD)"/>`,
    conduit: () => SH(46) + `<rect x="54" y="30" width="92" height="84" rx="8" fill="url(#gB)" ${S}/><circle cx="100" cy="72" r="26" fill="#EEF2F8" stroke="#B5C2D5" stroke-width="2"/><circle cx="100" cy="72" r="14" fill="#fff" stroke="#C9D3E1"/>` + screw(66, 42, 3) + screw(134, 42, 3) + screw(66, 102, 3) + screw(134, 102, 3),
    socket: () => SH(50) + `<rect x="50" y="22" width="100" height="100" rx="16" fill="url(#gB)" ${S}/><circle cx="100" cy="72" r="34" fill="#F3F6FA" stroke="#B5C2D5" stroke-width="2"/><circle cx="86" cy="72" r="4.2" fill="#3A4860"/><circle cx="114" cy="72" r="4.2" fill="#3A4860"/><rect x="96" y="90" width="8" height="8" rx="2" fill="#3A4860"/><rect x="96" y="46" width="8" height="8" rx="2" fill="#3A4860"/>` + screw(60, 32, 3) + screw(140, 112, 3),
    plate: (n = 1) => { const w = 46 + n * 30; const x = 100 - w / 2; let s = SH(w / 2 + 8) + `<rect x="${x}" y="20" width="${w}" height="104" rx="9" fill="url(#gB)" ${S}/>`;
      for (let i = 0; i < n; i++) { const cx = x + w / 2 + (i - (n - 1) / 2) * 34; s += `<rect x="${cx - 14}" y="${72 - 20}" width="28" height="40" rx="5" fill="#EEF2F8" stroke="#B5C2D5"/>`; } return s; },
    blank: () => SH(40) + `<rect x="60" y="30" width="80" height="84" rx="12" fill="url(#gB)" ${S}/><rect x="70" y="40" width="60" height="64" rx="8" fill="#F3F6FA" stroke="#D0D9E6"/>` + screw(100, 36, 2.5) + screw(100, 108, 2.5),
    frame: () => SH(44) + `<rect x="56" y="26" width="88" height="88" rx="8" fill="none" stroke="var(--ac,#7C8CA5)" stroke-width="10"/><rect x="74" y="48" width="52" height="44" rx="4" fill="#fff" stroke="#C9D3E1"/><circle cx="64" cy="35" r="3" fill="#8EA0B8"/><circle cx="136" cy="105" r="3" fill="#8EA0B8"/>`,
    faceplate: () => SH(46) + `<rect x="54" y="30" width="92" height="84" rx="8" fill="url(#gB)" ${S}/><rect x="86" y="54" width="28" height="30" rx="3" fill="#EEF2F8" stroke="#B5C2D5"/><rect x="92" y="62" width="16" height="12" rx="1" fill="#3A4860"/>` + screw(66, 42, 2.5) + screw(134, 102, 2.5),
    busbar: () => SH(70) + `<rect x="32" y="62" width="136" height="38" rx="5" fill="url(#gD)"/><rect x="32" y="56" width="136" height="12" rx="3" fill="#E7ECF4" ${S}/>` + Array.from({ length: 7 }, (_, i) => screw(44 + i * 18.6, 62, 4.5)).join('') + Array.from({ length: 7 }, (_, i) => `<rect x="${40 + i * 18.6}" y="100" width="8" height="14" rx="1" fill="url(#gM)"/>`).join(''),
    coil: () => SH(64) + `<ellipse cx="100" cy="74" rx="64" ry="52" fill="var(--ac,#2F6FDE)"/><ellipse cx="100" cy="74" rx="56" ry="45" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/><ellipse cx="100" cy="74" rx="48" ry="38" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/><ellipse cx="100" cy="74" rx="38" ry="29" fill="#EEF2F8" stroke="rgba(0,0,0,.18)"/><ellipse cx="100" cy="74" rx="28" ry="20" fill="#CBD5E3"/><path d="M148 100c14 8 28 8 36 0" fill="none" stroke="var(--ac,#2F6FDE)" stroke-width="6" stroke-linecap="round"/><ellipse cx="72" cy="46" rx="26" ry="8" fill="#fff" opacity=".22" transform="rotate(-24 72 46)"/>`,
    tape: () => SH(46) + `<circle cx="100" cy="72" r="50" fill="var(--ac,#1F2937)"/><circle cx="100" cy="72" r="43" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="2"/><circle cx="100" cy="72" r="24" fill="#EEF2F8" stroke="rgba(0,0,0,.2)"/><circle cx="100" cy="72" r="15" fill="#fff"/><path d="M62 38a50 50 0 0 1 40-14" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="5" stroke-linecap="round"/><path d="M148 96l22 20-34 4z" fill="var(--ac,#1F2937)"/>`,
    connector: (n = 1) => { const one = (x, y, k) => `<path d="M${x - 15 * k} ${y - 38 * k}h${30 * k}l${9 * k} ${70 * k}h${-48 * k}z" fill="var(--ac,#FFC21A)"/><path d="M${x - 15 * k} ${y - 38 * k}h${30 * k}l${2 * k} ${14 * k}h${-34 * k}z" fill="#fff" opacity=".25"/><ellipse cx="${x}" cy="${y + 32 * k}" rx="${24 * k}" ry="${6 * k}" fill="#B88400"/><path d="M${x - 12 * k} ${y + 33 * k}q${6 * k} ${-14 * k} ${12 * k} 0t${12 * k} 0" fill="none" stroke="#C9D3E1" stroke-width="${2 * k}"/>`;
      return SH(60) + (n > 1 ? one(70, 72, .8) + one(130, 72, .8) : '') + one(100, 74, n > 1 ? 1 : 1.12); },
    terminal: () => SH(56) + [60, 100, 140].map((x, i) => `<rect x="${x - 11}" y="${40 + (i % 2) * 8}" width="22" height="46" rx="6" fill="var(--ac,#1FA35A)"/><rect x="${x - 6}" y="${86 + (i % 2) * 8}" width="12" height="26" rx="2" fill="url(#gM)"/><circle cx="${x}" cy="${104 + (i % 2) * 8}" r="3.4" fill="#fff" stroke="#8496AE"/><rect x="${x - 11}" y="${40 + (i % 2) * 8}" width="8" height="46" rx="4" fill="#fff" opacity=".22"/>`).join(''),
    mower: () => SH(66) + `<path d="M40 96c0-18 12-30 32-32h56c18 0 30 10 32 32z" fill="var(--ac,#E8590C)"/><rect x="38" y="94" width="126" height="12" rx="5" fill="url(#gD)"/><circle cx="58" cy="112" r="14" fill="url(#gD)"/><circle cx="58" cy="112" r="5.5" fill="url(#gM)"/><circle cx="146" cy="112" r="14" fill="url(#gD)"/><circle cx="146" cy="112" r="5.5" fill="url(#gM)"/><rect x="92" y="54" width="34" height="18" rx="4" fill="#27334A"/><rect x="98" y="58" width="22" height="3" fill="#7FB2EA"/><path d="M150 70 176 22" stroke="#27334A" stroke-width="5" stroke-linecap="round"/><path d="M166 20h20" stroke="#27334A" stroke-width="8" stroke-linecap="round"/>`,
    elbow: () => SH(50) + `<path d="M62 40h42q40 0 40 40v36" fill="none" stroke="#B9C5D6" stroke-width="34" stroke-linecap="butt"/><path d="M62 40h42q40 0 40 40v36" fill="none" stroke="url(#gB)" stroke-width="26" stroke-linecap="butt"/><rect x="52" y="22" width="12" height="36" rx="3" fill="#CBD5E3" ${S}/><rect x="126" y="112" width="36" height="12" rx="3" fill="#CBD5E3" ${S}/>`,
    cutdisc: () => SH(54) + `<circle cx="100" cy="72" r="54" fill="#2B3850"/><circle cx="100" cy="72" r="46" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="2"/><circle cx="100" cy="72" r="30" fill="var(--ac,#1E6BD6)"/><circle cx="100" cy="72" r="8" fill="#EEF2F8" stroke="#8496AE" stroke-width="2"/><path d="M100 46 106 60 100 56 94 60z" fill="#fff" opacity=".85" transform="translate(0 -2)"/><path d="M60 40a54 54 0 0 1 40-18" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="5" stroke-linecap="round"/>`,
    grinddisc: () => SH(54) + `<circle cx="100" cy="72" r="54" fill="#454F63"/><circle cx="100" cy="72" r="46" fill="#556077"/><circle cx="100" cy="72" r="24" fill="url(#gM)"/><circle cx="100" cy="72" r="9" fill="#EEF2F8" stroke="#6B7C95" stroke-width="2"/><circle cx="100" cy="72" r="34" fill="none" stroke="var(--ac,#FFB81C)" stroke-width="3" stroke-dasharray="6 5"/><path d="M60 40a54 54 0 0 1 40-18" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="5" stroke-linecap="round"/>`,
    flapdisc: () => { let s = SH(54) + `<circle cx="100" cy="72" r="54" fill="#B8732A"/>`; for (let i = 0; i < 30; i++) { const a = i * 12; s += `<path d="M100 72 L100 20 L${100 + 11} 21Z" fill="${i % 2 ? '#E0953A' : '#CC7F22'}" transform="rotate(${a} 100 72)"/>`; } return s + `<circle cx="100" cy="72" r="20" fill="url(#gM)"/><circle cx="100" cy="72" r="8" fill="#EEF2F8" stroke="#6B7C95" stroke-width="2"/>`; },
    can: () => SH(46) + `<rect x="58" y="44" width="84" height="82" rx="6" fill="url(#gM)"/><ellipse cx="100" cy="126" rx="42" ry="6" fill="#8496AE"/><ellipse cx="100" cy="44" rx="42" ry="8" fill="#DCE4EF" stroke="#8496AE"/><ellipse cx="100" cy="44" rx="34" ry="5.5" fill="#B7C3D5"/><path d="M62 44C62 14 138 14 142 44" fill="none" stroke="#6B7C95" stroke-width="3"/><rect x="58" y="62" width="84" height="46" fill="var(--ac,#D6291F)"/><rect x="70" y="72" width="44" height="5" rx="2" fill="#fff" opacity=".9"/><rect x="70" y="82" width="30" height="4" rx="2" fill="#fff" opacity=".7"/><rect x="58" y="44" width="14" height="82" fill="#fff" opacity=".22"/>`,
    hoist: () => SH(56) + `<rect x="46" y="22" width="108" height="56" rx="9" fill="var(--ac,#FFB81C)"/><rect x="58" y="32" width="46" height="36" rx="5" fill="#27334A"/><circle cx="130" cy="50" r="14" fill="url(#gD)"/><circle cx="130" cy="50" r="5" fill="url(#gM)"/><rect x="46" y="22" width="108" height="14" rx="7" fill="#fff" opacity=".22"/><path d="M100 78v26" stroke="#4B5C75" stroke-width="4"/><path d="M100 104a12 12 0 1 0 10 6" fill="none" stroke="#3A4860" stroke-width="6" stroke-linecap="round"/><path d="M76 22v-10h48v10" fill="none" stroke="#6B7C95" stroke-width="5"/>`,
    pump: () => SH(62) + `<rect x="34" y="62" width="82" height="48" rx="12" fill="var(--ac,#1E6BD6)"/><rect x="34" y="62" width="82" height="14" rx="7" fill="#fff" opacity=".2"/><path d="M44 74v26M54 74v26M64 74v26M74 74v26" stroke="#0A1F3D" stroke-opacity=".25" stroke-width="2"/><circle cx="138" cy="86" r="30" fill="url(#gM)" ${S}/><circle cx="138" cy="86" r="14" fill="#8EA0B8"/><rect x="150" y="36" width="16" height="30" rx="3" fill="url(#gM)" ${S}/><rect x="162" y="82" width="26" height="14" rx="3" fill="url(#gM)" ${S}/><rect x="50" y="110" width="16" height="10" fill="#27334A"/><rect x="100" y="110" width="16" height="10" fill="#27334A"/>`,
    plug: () => SH(56) + `<rect x="62" y="40" width="76" height="62" rx="14" fill="var(--ac,#1F2937)"/><rect x="62" y="40" width="76" height="16" rx="8" fill="#fff" opacity=".13"/><circle cx="86" cy="60" r="5" fill="#EEF2F8"/><circle cx="114" cy="60" r="5" fill="#EEF2F8"/><rect x="96" y="76" width="8" height="10" rx="2" fill="#EEF2F8"/><rect x="82" y="26" width="8" height="18" rx="2" fill="url(#gM)"/><rect x="110" y="26" width="8" height="18" rx="2" fill="url(#gM)"/><path d="M100 102c0 22 40 10 56 24" fill="none" stroke="var(--ac,#1F2937)" stroke-width="9" stroke-linecap="round"/>`,
    indplug: () => SH(46) + `<circle cx="100" cy="64" r="40" fill="var(--ac,#1E6BD6)"/><circle cx="100" cy="64" r="30" fill="#EEF2F8" stroke="#8496AE" stroke-width="2"/><circle cx="100" cy="64" r="22" fill="#27334A"/><circle cx="88" cy="58" r="4" fill="url(#gM)"/><circle cx="112" cy="58" r="4" fill="url(#gM)"/><circle cx="100" cy="76" r="4" fill="url(#gM)"/><rect x="82" y="102" width="36" height="24" rx="6" fill="var(--ac,#1E6BD6)"/><rect x="88" y="104" width="10" height="20" fill="#fff" opacity=".2"/>`,
    hose: () => SH(60) + `<path d="M46 98c0-46 108-46 108 0" fill="none" stroke="#9FB0C6" stroke-width="14" stroke-linecap="round"/><path d="M46 98c0-46 108-46 108 0" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="14" stroke-dasharray="2 3" stroke-linecap="round"/><path d="M62 112c0-30 76-30 76 0" fill="none" stroke="#B7C3D5" stroke-width="12" stroke-linecap="round"/><rect x="36" y="94" width="20" height="26" rx="3" fill="url(#gM)" ${S}/><rect x="144" y="94" width="20" height="26" rx="3" fill="url(#gM)" ${S}/>`,
    gloves: () => SH(52) + `<path d="M64 120V74l-8-30a7 7 0 0 1 13-4l8 22V30a7 7 0 0 1 14 0v34V24a7 7 0 0 1 14 0v40V30a7 7 0 0 1 14 0v40l8-16a7 7 0 0 1 13 4l-14 44v34z" fill="var(--ac,#2B3850)"/><path d="M70 100h60" stroke="#fff" stroke-opacity=".25" stroke-width="3"/><rect x="64" y="108" width="72" height="14" rx="3" fill="#fff" opacity=".18"/>`,
    blade: () => SH(48) + `<path d="M52 98 78 36h58l16 62z" fill="url(#gM)" stroke="#8496AE"/><rect x="92" y="62" width="22" height="9" rx="4.5" fill="#fff" stroke="#8496AE"/><path d="M52 98h100" stroke="#6B7C95" stroke-width="3"/><path d="M60 100 90 120" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>`,
    knife: () => SH(62) + `<path d="M26 74c0-14 12-22 24-22h112c8 0 14 6 14 14v14c0 8-6 14-14 14H50c-12 0-24-8-24-20z" fill="#1F2937"/><path d="M26 74c0-14 12-22 24-22h36" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="3"/><path d="M26 74l16-6v12z" fill="#EEF2F8"/><rect x="108" y="64" width="46" height="10" rx="5" fill="#EEF2F8" opacity=".35"/>`,
    floodlight: (solar) => SH(58) + (solar ? `<rect x="70" y="8" width="60" height="32" rx="3" fill="#1E3A8A" stroke="#C9D3E1" stroke-width="2"/><path d="M90 8v32M110 8v32M70 24h60" stroke="#C9D3E1" stroke-width="1.4"/>` : '') + `<rect x="${solar ? 46 : 44}" y="${solar ? 48 : 34}" width="108" height="${solar ? 56 : 68}" rx="9" fill="url(#gD)"/><rect x="54" y="${solar ? 56 : 42}" width="92" height="${solar ? 40 : 52}" rx="5" fill="#F4F7FB"/>` + Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<circle cx="${64 + c * 14.4}" cy="${(solar ? 64 : 52) + r * 9.6}" r="3.4" fill="#FFE08A" stroke="#E0B53A" stroke-width=".8"/>`).join('')).join('') + `<path d="M100 ${solar ? 104 : 102}v14M80 124h40" stroke="#4B5C75" stroke-width="5" stroke-linecap="round"/>`,
    street: () => SH(30, 70) + `<rect x="64" y="40" width="6" height="92" rx="2" fill="url(#gD)"/><path d="M67 44 150 36" stroke="#3A4860" stroke-width="6" stroke-linecap="round"/><rect x="132" y="30" width="46" height="16" rx="8" fill="url(#gD)"/><path d="M140 48h30l8 20h-46z" fill="#FFE08A" opacity=".55"/><rect x="40" y="14" width="56" height="26" rx="3" fill="#1E3A8A" stroke="#C9D3E1" stroke-width="2" transform="rotate(-8 68 27)"/><path d="M40 27 96 20" stroke="#C9D3E1" stroke-width="1.2"/>`,
    luminaire: () => SH(66) + `<ellipse cx="100" cy="74" rx="68" ry="30" fill="url(#gB)" ${S}/><ellipse cx="100" cy="70" rx="58" ry="22" fill="#FFF7D6" stroke="#EAD38A"/><ellipse cx="100" cy="68" rx="42" ry="14" fill="#FFFDF2"/><ellipse cx="100" cy="104" rx="60" ry="8" fill="#FFE9A8" opacity=".5"/>`,
    ledtube: () => SH(76) + `<rect x="22" y="60" width="156" height="26" rx="13" fill="#F4F7FB" stroke="#C9D3E1"/><rect x="22" y="66" width="156" height="8" rx="4" fill="#fff"/><rect x="14" y="62" width="14" height="22" rx="3" fill="url(#gM)"/><rect x="172" y="62" width="14" height="22" rx="3" fill="url(#gM)"/><path d="M40 98v10M70 98v14M100 98v18M130 98v14M160 98v10" stroke="#FFD34D" stroke-width="3" stroke-linecap="round" opacity=".7"/>`,
    mesh: () => SH(56) + `<ellipse cx="100" cy="102" rx="54" ry="14" fill="#CBD5E3"/><rect x="46" y="48" width="108" height="54" fill="#EDF1F7"/><ellipse cx="100" cy="48" rx="54" ry="14" fill="#fff" ${S}/><ellipse cx="100" cy="48" rx="16" ry="4.5" fill="#B7C3D5"/><path d="M60 62h80M60 74h80M60 86h80M74 52v48M92 52v50M110 52v50M128 52v48" stroke="#9FB0C6" stroke-width="1.2" stroke-opacity=".8"/><path d="M148 96c14 6 24 4 34-6" fill="none" stroke="#EDF1F7" stroke-width="10" stroke-linecap="round"/>`,
    film: () => SH(62) + `<rect x="46" y="44" width="108" height="72" fill="#E8F1FA" opacity=".85"/><ellipse cx="46" cy="80" rx="14" ry="36" fill="#F7FAFD" ${S}/><ellipse cx="46" cy="80" rx="5" ry="12" fill="#B7C3D5"/><ellipse cx="154" cy="80" rx="14" ry="36" fill="#DCE8F4" ${S}/><path d="M60 52h86M60 108h86" stroke="#fff" stroke-width="2" opacity=".8"/>`,
    arbor: () => SH(42) + `<rect x="92" y="12" width="16" height="26" rx="2" fill="url(#gM)"/><path d="M92 20h16M92 28h16" stroke="#6B7C95"/><rect x="82" y="38" width="36" height="46" rx="5" fill="var(--ac,#FFB81C)"/><rect x="60" y="82" width="80" height="12" rx="4" fill="url(#gM)" ${S}/><rect x="95" y="94" width="10" height="34" rx="2" fill="url(#gM)"/><path d="M96 98l8 6M96 106l8 6M96 114l8 6" stroke="#6B7C95"/>`,
    bottle: () => SH(36) + `<rect x="88" y="10" width="24" height="18" rx="4" fill="var(--ac,#E8590C)"/><path d="M84 28h32l10 18v72c0 6-4 10-10 10H84c-6 0-10-4-10-10V46z" fill="#F4F7FB" ${S}/><rect x="74" y="58" width="52" height="46" fill="var(--ac,#E8590C)"/><rect x="82" y="68" width="36" height="5" rx="2" fill="#fff" opacity=".9"/><rect x="82" y="78" width="24" height="4" rx="2" fill="#fff" opacity=".7"/><path d="M80 48v66" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>`,
    cartridge: () => SH(66) + `<rect x="34" y="56" width="96" height="42" rx="6" fill="var(--ac,#1F2937)"/><rect x="34" y="56" width="96" height="12" rx="6" fill="#fff" opacity=".18"/><rect x="48" y="72" width="52" height="5" rx="2" fill="#fff" opacity=".85"/><rect x="48" y="82" width="34" height="4" rx="2" fill="#fff" opacity=".6"/><path d="M130 62h14l24 10v12l-24 10h-14z" fill="#DCE4EF" ${S}/><rect x="164" y="70" width="14" height="16" rx="2" fill="#C2CDDC"/><rect x="24" y="52" width="14" height="50" rx="3" fill="url(#gM)"/>`,
    siren: () => SH(50) + `<rect x="62" y="48" width="76" height="62" rx="10" fill="#F4F7FB" ${S}/><path d="M76 60h48v34H76z" fill="url(#gD)"/><circle cx="100" cy="77" r="12" fill="#3A4860" stroke="#6B7C95"/><circle cx="100" cy="77" r="5" fill="#EEF2F8"/><rect x="88" y="30" width="24" height="20" rx="8" fill="var(--ac,#D6291F)"/><path d="M142 60c8 4 8 28 0 32M150 52c14 8 14 40 0 48" fill="none" stroke="#9FB0C6" stroke-width="3" stroke-linecap="round"/>`,
    keystone: () => SH(42) + `<rect x="68" y="26" width="64" height="86" rx="7" fill="url(#gD)"/><rect x="78" y="36" width="44" height="34" rx="3" fill="#EEF2F8"/>` + Array.from({ length: 8 }, (_, i) => `<rect x="${81 + i * 5}" y="52" width="2.4" height="14" fill="#E0B53A"/>`).join('') + `<rect x="88" y="42" width="24" height="6" fill="#C9D3E1"/><rect x="74" y="80" width="52" height="26" rx="4" fill="var(--ac,#2F6FDE)"/><rect x="74" y="80" width="14" height="26" rx="4" fill="#fff" opacity=".2"/>`,
    netswitch: (ports = 8, poe) => { let s = SH(76) + `<rect x="22" y="52" width="156" height="46" rx="8" fill="${poe ? 'url(#gD)' : 'url(#gB)'}" ${S}/>`; const w = Math.min(14, 130 / ports - 3); for (let i = 0; i < ports; i++) s += `<rect x="${(200 - ports * (w + 3)) / 2 + 2 + i * (w + 3)}" y="66" width="${w}" height="14" rx="1.5" fill="${poe ? '#0E1726' : '#3A4860'}"/><circle cx="${(200 - ports * (w + 3)) / 2 + 2 + w / 2 + i * (w + 3)}" cy="87" r="1.6" fill="${i % 3 ? '#27C16A' : '#FFB81C'}"/>`; return s + `<rect x="26" y="56" width="12" height="4" rx="2" fill="var(--ac,#2F6FDE)"/>`; },
    repeater: () => SH(40) + `<rect x="66" y="34" width="68" height="78" rx="16" fill="url(#gB)" ${S}/><circle cx="100" cy="64" r="5" fill="var(--ac,#2F6FDE)"/><rect x="82" y="112" width="8" height="14" rx="2" fill="url(#gM)"/><rect x="110" y="112" width="8" height="14" rx="2" fill="url(#gM)"/><path d="M86 90c8-8 20-8 28 0M80 82c12-12 28-12 40 0" fill="none" stroke="#9FB0C6" stroke-width="3" stroke-linecap="round"/><path d="M82 22c10-8 26-8 36 0M74 14c14-12 38-12 52 0" fill="none" stroke="var(--ac,#2F6FDE)" stroke-width="3.5" stroke-linecap="round" opacity=".8"/>`,
    phone: () => SH(66) + `<path d="M44 124l12-48h88l12 48z" fill="url(#gD)"/><rect x="62" y="82" width="76" height="20" rx="3" fill="#0E1726"/><rect x="66" y="86" width="68" height="12" rx="2" fill="#7FB2EA" opacity=".8"/>` + Array.from({ length: 9 }, (_, i) => `<circle cx="${78 + (i % 3) * 22}" cy="${108 + Math.floor(i / 3) * 0}" r="0"/>`).join('') + `<path d="M40 60c0-14 14-22 30-22h60c16 0 30 8 30 22v8c0 4-4 6-8 6h-16c-4 0-6-3-6-7v-3c0-4-6-6-14-6H88c-8 0-14 2-14 6v3c0 4-2 7-6 7H48c-4 0-8-2-8-6z" fill="#27334A"/><rect x="82" y="108" width="36" height="10" rx="3" fill="#3A4860"/>`,
    ipcam: () => SH(46) + `<rect x="58" y="34" width="84" height="58" rx="12" fill="url(#gB)" ${S}/><circle cx="100" cy="62" r="19" fill="url(#gD)"/><circle cx="100" cy="62" r="11" fill="#0E1726"/><circle cx="96" cy="58" r="3.4" fill="#7FB2EA" opacity=".8"/><rect x="88" y="92" width="24" height="16" fill="url(#gM)"/><rect x="66" y="108" width="68" height="10" rx="5" fill="url(#gD)"/><rect x="146" y="20" width="5" height="34" rx="2.5" fill="#B7C3D5"/>`,
    bullet: () => SH(58) + `<path d="M56 54h66c14 0 24 10 24 22s-10 22-24 22H56z" fill="url(#gB)" ${S}/><ellipse cx="56" cy="76" rx="10" ry="22" fill="url(#gD)"/><ellipse cx="56" cy="76" rx="5.5" ry="13" fill="#0E1726"/><path d="M62 44h74" stroke="#C9D3E1" stroke-width="8" stroke-linecap="round"/><path d="M112 98v12h-20" fill="none" stroke="#6B7C95" stroke-width="6" stroke-linecap="round"/><rect x="148" y="104" width="20" height="14" rx="3" fill="url(#gM)"/>`,
    ptz: () => SH(46) + `<rect x="76" y="14" width="48" height="12" rx="3" fill="url(#gM)"/><rect x="94" y="24" width="12" height="18" fill="url(#gM)"/><circle cx="100" cy="76" r="40" fill="url(#gB)" ${S}/><path d="M60 78a40 40 0 0 0 80 0z" fill="#E4EAF2"/><circle cx="100" cy="82" r="22" fill="url(#gD)"/><circle cx="100" cy="82" r="13" fill="#0E1726"/><circle cx="95" cy="77" r="3.6" fill="#7FB2EA" opacity=".85"/><path d="M68 56a40 40 0 0 1 64 0" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>`
  };

  function svg(inner, ac) {
    return `<svg class="il" viewBox="0 0 200 150" role="img" aria-hidden="true" style="${ac ? '--ac:' + ac : ''}">${inner}</svg>`;
  }
  const rules = [
    [/soporte plastico para interruptores/, () => ['frame', '#7C8CA5']],
    [/tubo led/, () => ['ledtube', '']],
    [/diferencial/, () => ['rcd', '#2F6FDE']],
    [/automatico bipolar|bipolar/, () => ['breaker2', '#FFB81C']],
    [/3p\b/, () => ['breaker3', '#FFB81C']],
    [/interruptor/, () => ['breaker1', '#FFB81C']],
    [/tablero empotrar lexo 8/, () => ['panel8', '#FFB81C']],
    [/t-16|t10|t-10/, () => ['panel12', '']],
    [/t-8/, () => ['panel8', '']],
    [/t-6/, () => ['panel6', '']],
    [/t-4/, () => ['panel4', '']],
    [/tablero/, () => ['panel8', '']],
    [/barra repartidora/, () => ['busbar', '']],
    [/cofret|calota/, () => ['encl', '']],
    [/caja estanca/, () => ['junction', '']],
    [/salida caja/, () => ['conduit', '']],
    [/tapa ciega|placa ciega/, () => ['blank', '']],
    [/placa 2 puestos/, () => ['plate2', '']],
    [/placa 1 puesto/, () => ['plate1', '']],
    [/soporte plastico/, () => ['frame', '#7C8CA5']],
    [/faceplate/, () => ['faceplate', '']],
    [/enchufes industriales/, () => ['indplug', '#1E6BD6']],
    [/enchufe mec|enchufe/, () => ['plug', '#1F2937']],
    [/modulo tomacorriente|modulo interruptor/, () => ['socket', '']],
    [/cable flexible azul/, () => ['coil', '#2F6FDE']],
    [/cable flexible blanco/, () => ['coil', '#EEF2F8']],
    [/cable flexible verde|rollo de cable flexible/, () => ['coil', '#1FA35A']],
    [/rollo de cable/, () => ['coil', '#D6291F']],
    [/dispositivo de elevacion/, () => ['hoist', '#FFB81C']],
    [/cinta electrica/, () => ['tape', '#1F2937']],
    [/conector conico n/, () => ['connector3', '#F28C28']],
    [/conector conico.*(100|50) unidades/, () => ['connector3', '#FFC21A']],
    [/conector conico/, () => ['connector1', '#FFC21A']],
    [/terminal/, () => ['terminal', '#1FA35A']],
    [/cortadora/, () => ['mower', '#E8590C']],
    [/curva pvp/, () => ['elbow', '']],
    [/camara movil/, () => ['ptz', '']],
    [/camara ip/, () => ['ipcam', '#2F6FDE']],
    [/camara analoga|camara/, () => ['bullet', '']],
    [/sirena/, () => ['siren', '#D6291F']],
    [/reflector solar|1000w/, () => ['flood-solar', '']],
    [/lampara de calle|street lamp|solar light/, () => ['street', '']],
    [/luminaria/, () => ['luminaire', '']],
    [/tubo led/, () => ['ledtube', '']],
    [/switch.*poe|poe switch/, () => ['switch10', '#27C16A']],
    [/switch/, () => ['switch8', '#2F6FDE']],
    [/repetidor/, () => ['repeater', '#7C3AED']],
    [/keystone|jack/, () => ['keystone', '#2F6FDE']],
    [/telefono/, () => ['phone', '']],
    [/disco.*(corte|abrasivo)/, () => ['cutdisc', '#1E6BD6']],
    [/disco.*desbaste/, () => ['grinddisc', '#FFB81C']],
    [/klingspor/, () => ['flapdisc', '']],
    [/soporte para sierra/, () => ['arbor', '#FFB81C']],
    [/fast cut/, () => ['arbor', '#FFD21A']],
    [/hoja industrial/, () => ['blade', '']],
    [/cuchillo/, () => ['knife', '']],
    [/guante.*grip|grip nitr/, () => ['gloves', '#2B3850']],
    [/guante/, () => ['gloves', '#C58B4E']],
    [/epomar.*rojo/, () => ['can', '#D6291F']],
    [/epomar/, () => ['can', '#1FA35A']],
    [/catalizador|disolvente|dosolvente/, () => ['can', '#1E3A8A']],
    [/silicona crema/, () => ['bottle', '#2F6FDE']],
    [/shampoo/, () => ['bottle', '#E8590C']],
    [/silicona.*negra/, () => ['cartridge', '#1F2937']],
    [/silicona/, () => ['cartridge', '#C9D3E1']],
    [/malla/, () => ['mesh', '']],
    [/rollo de film/, () => ['film', '']],
    [/electrobomba/, () => ['pump', '#1E6BD6']],
    [/flexible fil/, () => ['hose', '']],
    [/separador/, () => ['spacer', '#FFB81C']]
  ];
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const catFallback = { interruptores: 'breaker1', tableros: 'panel8', enchufes: 'socket', cables: 'coil', iluminacion: 'luminaire', seguridad: 'bullet', redes: 'switch8', herramientas: 'cutdisc', quimicos: 'can', hogar: 'spacer' };

  function build(key, ac) {
    let m;
    if ((m = /^breaker(\d)$/.exec(key))) return T.breaker(+m[1]);
    if (key === 'rcd') return T.rcd();
    if ((m = /^panel(\d+)$/.exec(key))) { const n = +m[1]; return n <= 6 ? T.panel(Math.max(2, n), 1) : T.panel(Math.min(n / 2, 8), n > 6 ? 2 : 1); }
    if ((m = /^connector(\d)$/.exec(key))) return T.connector(+m[1]);
    if (key === 'plate1') return T.plate(1);
    if (key === 'plate2') return T.plate(2);
    if (key === 'flood-solar') return T.floodlight(true);
    if (key === 'switch8') return T.netswitch(8, false);
    if (key === 'switch10') return T.netswitch(10, true);
    return (T[key] || T.can)();
  }
  window.illustration = function (p) {
    const n = norm(p.n + ' ' + p.sku);
    let key = null, ac = '';
    for (const [re, f] of rules) { if (re.test(n)) { [key, ac] = f(); break; } }
    if (!key) key = catFallback[p.c] || 'can';
    return svg(build(key, ac), ac);
  };
  window.illusDefs = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
    '<linearGradient id="gB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#D3DCE9"/></linearGradient>' +
    '<linearGradient id="gD" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5A6A84"/><stop offset="1" stop-color="#27334A"/></linearGradient>' +
    '<linearGradient id="gM" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E9EEF5"/><stop offset=".5" stop-color="#9FB0C6"/><stop offset="1" stop-color="#D6DFEB"/></linearGradient>' +
    '<linearGradient id="gG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E4F0FF"/><stop offset="1" stop-color="#9CC3EE"/></linearGradient>' +
    '</defs></svg>';
})();

;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plain = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const CLP = n => '$' + Math.round(n).toLocaleString('es-CL');
const IVA = n => Math.round(n * 0.19), CON_IVA = n => n + IVA(n);
const unURI = s => { try { return decodeURIComponent(s); } catch { return s; } };
const porUnidad = u => /por confirmar/.test(u || '') ? '' : ` · por ${esc(u || 'unidad')}`;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const CT = Object.assign({ whatsapp: '', telefono: '', correo: '', direccion: '', horario: '', rut: '' }, window.CONTACTO || {});
const asset = p => (window.CC_ASSETS && window.CC_ASSETS[p]) || 'assets/' + p;
const store = {
  get(k, d) { try { const v = localStorage.getItem('cc3:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('cc3:' + k, JSON.stringify(v)); } catch {} },
};

const IC = {
  cam: '<rect x="3" y="6" width="13" height="9" rx="2"/><path d="m16 9 5-2v7l-5-2M8 15v4h7"/>',
  bolt: '<path d="m13 2-7 11h5l-1 9 8-12h-5l1-8z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  cart: '<path d="M3 4h2l2.2 11h11.4l2-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  left: '<path d="m15 5-7 7 7 7"/>', right: '<path d="m9 5 7 7-7 7"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  truck: '<path d="M2 6h11v10H2zM13 10h4l4 3v3h-8"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  tool: '<path d="M14.5 6.5a4 4 0 0 0-5 5L3 18l3 3 6.5-6.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z"/>',
  home: '<path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  shop: '<path d="M4 9V4h16v5M3 9h18l-1 4a2 2 0 0 1-4 0 2 2 0 0 1-4 0 2 2 0 0 1-4 0 2 2 0 0 1-4 0zM5 14v6h14v-6"/>',
  box: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zM3 7.5l9 4.5 9-4.5M12 12v9"/>',
  warn: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17.5v.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  list: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  panel: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h3M13 11h3M8 15h3M13 15h3"/>',
  light: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
  cable: '<path d="M4 8c0-3 3-3 5-3h6c3 0 5 1.500 5 4s-2 4-5 4H9c-3 0-5 1.500-5 4s2 3 5 3h8"/>',
  net: '<rect x="3" y="14" width="18" height="6" rx="1.500"/><path d="M7 17h.01M11 17h.01M12 14V9M12 9a8 8 0 0 1 6 2M12 9a8 8 0 0 0-6 2"/>',
  wrench: '<path d="M21 6.500a5 5 0 0 1-7 5L6 19.500a2 2 0 0 1-3-3l8-8a5 5 0 0 1 5-7l-3 3 1 3 3 1z"/>',
  fix: '<path d="M8 10h7a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zM9 10V6h5v4M14 6h2M7 15h9M19 4h.01M21 7h.01M19 10h.01"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  wa: '<path d="M4 20l1.300-4A8 8 0 1 1 8 18.700z"/><path d="M9 9.500c0 3 2.500 5.500 5.500 5.500l1-1.500-2-1-1 .8a4 4 0 0 1-1.800-1.800l.8-1-1-2z"/>',
  download: '<path d="M12 4v11m-4-4 4 4 4-4M5 20h14"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  night: '<path d="M20 14.500A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500z"/><path d="M16 4v3M14.500 5.500h3"/>',
  play: '<path d="M8 5v14l11-7z"/>',
  heart: '<path d="M12 20s-8-4.6-8-10.6A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.4C20 15.400 12 20 12 20z"/>',
};
const icon = (n, cls = '') => `<svg viewBox="0 0 24 24" ${cls ? `class="${cls}"` : ''} aria-hidden="true">${IC[n] || ''}</svg>`;
const GROUP_ICON = { protecciones: 'bolt', cables: 'cable', placas: 'plug', tableros: 'panel', conexiones: 'box', luces: 'light', herramientas: 'wrench', seguridad: 'cam', redes: 'net', taller: 'fix' };
const GROUP_ILLUS = { protecciones: 'interruptores', cables: 'cables', placas: 'enchufes', tableros: 'tableros', conexiones: 'tableros', luces: 'iluminacion', herramientas: 'herramientas', seguridad: 'seguridad', redes: 'redes', taller: 'quimicos' };

const BRAND_LIST = [['BTicino', /bticino/], ['Legrand', /legrand/], ['CHINT', /chint/], ['Schneider Electric', /schneider/], ['Bosch', /bosch/], ['3M', /\b3m\b/], ['Starrett', /starrett/], ['Renner', /renner/], ['Madeco', /madeco/], ['Lexo', /lexo/], ['Ekoline', /ekoline/], ['Gewiss', /gewiss/], ['Cisco', /cisco/], ['IMOU', /imou/], ['UNV', /\bunv\b/], ['Yealink', /yealink/], ['Martor', /martor|secumax/], ['Seal Bond', /seal bond/], ['Alpina', /alpina/], ['Craftsman', /craftsman/], ['Klingspor', /klingspor/], ['Kronenflex', /kronenflex/], ['MEC', /\bmec\b/]];
const brandOf = n => (BRAND_LIST.find(([, re]) => re.test(plain(n))) || [''])[0];
const PRODS = CATALOGO.map(p => ({
  ...p,
  brand: brandOf(p.name),
  photo: !!(FOTOS[p.sku] || FOTOS_SERIE[p.sku]),
  serie: !FOTOS[p.sku] && FOTOS_SERIE[p.sku] || '',
  desc: COPY_PRODUCTO[p.sku] || p.description,
  cat: CATEGORIAS[p.group] || p.group,
  hay: plain(`${p.name} ${p.sku} ${brandOf(p.name)} ${CATEGORIAS[p.group] || ''}`).replace(/wi-fi/g, 'wifi'),
}));
const BY_SKU = new Map(PRODS.map(p => [p.sku, p]));

const BREAKER = ['interruptor automatico', 'termomagnetico'];
const SINONIMOS = {
  foco: ['reflector', 'luminaria'], luz: ['iluminacion'], huincha: ['cinta electrica'], aislante: ['cinta electrica'], aisladora: ['cinta electrica'],
  breaker: BREAKER, termico: BREAKER, automatico: BREAKER, termomagnetico: BREAKER,
  toma: ['tomacorriente', 'enchufe'], enchufe: ['tomacorriente'], pintura: ['esmalte'], diluyente: ['disolvente'], thinner: ['disolvente'],
  pasto: ['cesped'], wifi: ['wvc80'], rj45: ['keystone', 'utp'], internet: ['wifi', 'switch', 'utp'],
};
const VACIAS = new Set(['de', 'del', 'para', 'con', 'el', 'la', 'los', 'las', 'un', 'una', 'y']);
const VOCAB = [...new Set(PRODS.flatMap(p => p.hay.split(/[^a-z0-9]+/)).filter(w => w.length > 3 && !/\d/.test(w)))];
function casi(a, b) {
  if (a === b || Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const x = a.slice(i), y = b.slice(i);
  return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
}
function variantes(w) {
  const base = [w];
  if (w.length > 3 && w.endsWith('s')) base.push(w.slice(0, -1));
  if (w.length > 4 && w.endsWith('es')) base.push(w.slice(0, -2));
  const v = [...new Set([...base, ...base.flatMap(b => Object.hasOwn(SINONIMOS, b) ? SINONIMOS[b] : [])])];
  if (w.length < 5 || v.some(x => PRODS.some(p => p.hay.includes(x)))) return v;
  return v.concat(VOCAB.filter(x => x[0] === w[0] && base.some(b => casi(b, x))));
}
function matcher(q) {
  let words = plain(q).replace(/wi[- ]?fi/g, 'wifi').trim().split(/\s+/).filter(Boolean);
  if (words.some(w => !VACIAS.has(w))) words = words.filter(w => !VACIAS.has(w));
  const alts = words.map(variantes);
  return p => alts.every(a => a.some(x => p.hay.includes(x)));
}
const GROUP_COUNT = PRODS.reduce((m, p) => (m[p.group] = (m[p.group] || 0) + 1, m), {});
const BRAND_COUNT = [...PRODS.reduce((m, p) => (p.brand && m.set(p.brand, (m.get(p.brand) || 0) + 1), m), new Map())].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'es-CL'));
const LOW = 3;
const canBuy = p => !p.ask && p.price > 0 && p.stock > 0;
const stockState = p => p.stock <= 0 ? 'out' : p.stock <= LOW ? 'low' : 'ok';
const stockText = p => p.stock <= 0 ? 'Sin stock' : p.stock <= LOW ? `Quedan ${p.stock}` : `${p.stock} disponibles`;
const art = p => window.illustration ? window.illustration({ n: p.name, sku: p.sku, c: GROUP_ILLUS[p.group] }).replace('class="il"', 'class="il art"') : icon(GROUP_ICON[p.group]);
const productImg = (p, size = 720) => `<img src="${asset(`productos/${p.sku}-${size}.webp`)}" alt="${esc(p.name)}" loading="lazy" decoding="async" width="${size}" height="${size}">`;

const Cart = {
  items: (() => { const raw = store.get('cart', []); if (!Array.isArray(raw)) return [];
    const seen = new Set();
    return raw.filter(i => i && typeof i.sku === 'string' && BY_SKU.has(i.sku) && !seen.has(i.sku) && seen.add(i.sku))
      .map(i => ({ sku: i.sku, qty: Math.max(0, Math.min(BY_SKU.get(i.sku).stock, Math.floor(+i.qty) || 0)) })).filter(i => i.qty > 0); })(),
  subs: new Set(),
  save() { store.set('cart', this.items); this.subs.forEach(f => f()); },
  count() { return this.items.reduce((n, i) => n + i.qty, 0); },
  total() { return this.items.reduce((n, i) => n + i.qty * BY_SKU.get(i.sku).price, 0); },
  qtyOf(sku) { return (this.items.find(i => i.sku === sku) || {}).qty || 0; },
  add(sku, qty = 1) {
    const p = BY_SKU.get(sku); if (!p || !canBuy(p)) return false;
    const it = this.items.find(i => i.sku === sku);
    const next = Math.min(p.stock, (it ? it.qty : 0) + qty);
    if (it) it.qty = next; else this.items.push({ sku, qty: next });
    this.save(); return true;
  },
  set(sku, qty) {
    const p = BY_SKU.get(sku); const it = this.items.find(i => i.sku === sku); if (!it) return;
    it.qty = Math.max(0, Math.min(p.stock, qty));
    if (!it.qty) this.items = this.items.filter(i => i !== it);
    this.save();
  },
  clear() { this.items = []; this.save(); },
};

function toast(msg, link) {
  let box = $('.toasts'); if (!box) { box = document.createElement('div'); box.className = 'toasts'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); document.body.append(box); }
  const t = document.createElement('div'); t.className = 'toast';
  t.innerHTML = `${icon('check')}<span>${esc(msg)}</span>${link ? `<a href="${link[1]}">${esc(link[0])}</a>` : ''}`;
  box.append(t);
  while (box.children.length > 3) box.firstChild.remove();
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 360); }, 3200);
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0'; document.body.append(ta); ta.select();
    try { return document.execCommand('copy'); } catch { return false; } finally { ta.remove(); }
  }
}
const waLink = text => CT.whatsapp ? `https://wa.me/${String(CT.whatsapp).replace(/\D/g, '')}?text=${encodeURIComponent(text)}` : '';

;

function splitWords(el) {
  if (!el || reduceMotion || el.dataset.split) return;
  let k = 0;
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.append(' '); return; }
          const w = document.createElement('span'); w.className = 'w';
          const i = document.createElement('span'); i.textContent = t; w.append(i);
          w.style.setProperty('--k', k++); frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
  };
  walk(el); el.dataset.split = '1';
}
function splitAll(root = document) {
  $$('.hero h1, .page-hero h1, .sec-head h2, .planner h2, .split h2, .cta-band h2, .notfound h1', root).forEach(splitWords);
}

const finePointer = matchMedia('(hover:hover) and (pointer:fine)').matches;
function initPointerFx() {
  if (!finePointer || reduceMotion) return;
  const TILT = '.cat,.proj-card,.info-card,.pc';
  let raf = 0, ev = null;
  document.addEventListener('pointermove', e => {
    ev = e; if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0; const t = ev.target.closest ? ev.target : null; if (!t) return;
      const c = t.closest(TILT);
      if (c) {
        const r = c.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5;
        const max = c.classList.contains('pc') ? 3 : 4.5;
        c.style.setProperty('--ry', (x * max).toFixed(2) + 'deg'); c.style.setProperty('--rx', (-y * max).toFixed(2) + 'deg');
        c.style.setProperty('--mx', (ev.clientX - r.left) + 'px'); c.style.setProperty('--my', (ev.clientY - r.top) + 'px');
      }
      const b = t.closest('.btn:not(.sm)');
      if (b) { const r = b.getBoundingClientRect(); b.style.setProperty('--tx', (((ev.clientX - r.left) / r.width - .5) * 10).toFixed(1) + 'px'); b.style.setProperty('--ty', (((ev.clientY - r.top) / r.height - .5) * 8).toFixed(1) + 'px'); }
    });
  }, { passive: true });
  document.addEventListener('pointerout', e => {
    const c = e.target.closest && e.target.closest(TILT);
    if (c && !c.contains(e.relatedTarget)) { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); }
    const b = e.target.closest && e.target.closest('.btn');
    if (b && !b.contains(e.relatedTarget)) { b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px'); }
  }, { passive: true });
}

let totop;
function initScrollFx() {
  totop = document.createElement('button'); totop.className = 'totop'; totop.type = 'button'; totop.setAttribute('aria-label', 'Volver arriba');
  totop.innerHTML = `<svg class="ring" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/></svg>${icon('arrow').replace('<svg ', '<svg style="transform:rotate(-90deg)" ')}`;
  document.body.append(totop);
  totop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  let tick = false;
  const run = () => {
    tick = false; const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    document.documentElement.style.setProperty('--sy', Math.min(y, 900));
    totop.classList.toggle('on', y > 700); totop.style.setProperty('--prog', h > 0 ? Math.min(1, y / h).toFixed(3) : 0);
    if (!reduceMotion) $$('[data-parallax]').forEach(el => { const r = el.getBoundingClientRect(); if (r.bottom < -80 || r.top > innerHeight + 80) return; el.style.setProperty('--p', Math.max(0, Math.min(1, (r.top + r.height / 2) / innerHeight)).toFixed(3)); });
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', run, { passive: true }); run();
}

function flyToCart(from) {
  if (reduceMotion || !from || !from.getBoundingClientRect) return;
  const cb = $('.cart-btn'); if (!cb || !cb.getBoundingClientRect) return;
  const a = from.getBoundingClientRect(), b = cb.getBoundingClientRect();
  const holder = from.closest('.pc,.pdp'); const img = holder && $('.pc-media img, .pgal-main img', holder);
  const dot = document.createElement('div'); dot.className = 'fly';
  if (img) dot.style.backgroundImage = `url("${img.currentSrc || img.src}")`; else dot.style.background = 'var(--blue)';
  document.body.append(dot);
  const sx = a.left + a.width / 2 - 27, sy = a.top + a.height / 2 - 27, ex = b.left + b.width / 2 - 27, ey = b.top + b.height / 2 - 27;
  const anim = dot.animate([
    { transform: `translate(${sx}px,${sy}px) scale(.9)`, opacity: 1 },
    { transform: `translate(${(sx + ex) / 2}px,${Math.min(sy, ey) - 90}px) scale(.8)`, opacity: 1, offset: .5 },
    { transform: `translate(${ex}px,${ey}px) scale(.25)`, opacity: .2 },
  ], { duration: 780, easing: 'cubic-bezier(.5,0,.3,1)' });
  anim.onfinish = () => { dot.remove(); cb.classList.remove('wiggle'); void cb.offsetWidth; cb.classList.add('wiggle'); };
}

;
function card(p, i = 0) {
  const st = stockState(p);
  const media = p.photo ? productImg(p, 360) : art(p);
  const price = p.ask || !p.price ? '<span class="price">Consultar<small>Precio según modelo</small></span>' : `<span class="price">${CLP(p.price)}<small>+ IVA${porUnidad(p.unit)}</small></span>`;
  return `<article class="pc rv" style="--i:${Math.min(i % 8, 7)}" data-sku="${esc(p.sku)}">
    <div class="pc-media">${media}
      ${favBtn(p)}
      <div class="badges">${p.brand ? `<span class="badge">${esc(p.brand)}</span>` : ''}${st === 'low' ? `<span class="badge low">${stockText(p)}</span>` : ''}${st === 'out' ? '<span class="badge out">Sin stock</span>' : ''}</div>
      ${p.serie ? '<span class="ref">Foto referencial</span>' : p.photo ? '' : '<span class="ref">Ilustración referencial</span>'}
    </div>
    <div class="pc-body">
      <span class="pc-brand">${esc(p.cat)}</span>
      <h3 class="pc-name"><a href="#/producto/${encodeURIComponent(p.sku)}">${esc(p.name)}</a></h3>
      <div class="pc-foot">${price}
        ${canBuy(p) ? `<button class="add" type="button" data-add="${esc(p.sku)}" aria-label="Agregar al carrito: ${esc(p.name)}">${icon('plus')}</button>` : `<a class="add" href="#/producto/${encodeURIComponent(p.sku)}" aria-label="Ver ficha: ${esc(p.name)}" style="background:var(--blue)">${icon('arrow')}</a>`}
      </div>
    </div></article>`;
}

function initChrome() {
  const header = $('.site-header'), bar = $('.progress');
  let tick = false;
  const onScroll = () => {
    if (tick) return; tick = true;
    requestAnimationFrame(() => {
      const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
      header.classList.toggle('scrolled', y > 24);
      bar.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
      tick = false;
    });
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const root = document.documentElement;
  const themeBtn = $('#theme');
  const applyTheme = t => { if (t) root.dataset.theme = t; else delete root.dataset.theme; const dark = root.dataset.theme === 'dark'; themeBtn.innerHTML = icon(dark ? 'sun' : 'moon'); themeBtn.setAttribute('aria-label', dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'); };
  applyTheme(store.get('theme', null));
  themeBtn.addEventListener('click', () => { const dark = root.dataset.theme === 'dark'; const next = dark ? 'light' : 'dark'; store.set('theme', next); applyTheme(next); });

  const count = $('#cart-count');
  let last = Cart.count();
  Cart.subs.add(() => { const n = Cart.count(); count.textContent = n; if (n > last) { count.classList.remove('bump'); void count.offsetWidth; count.classList.add('bump'); } last = n; });
  count.textContent = last;

  const clock = $('[data-clock]');
  if (clock) { const f = () => { clock.textContent = new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Santiago' }); }; f(); setInterval(f, 30000); }
  const open = $('.utility i');
  if (open) open.className = '';

  const mb = $('#menu'), nav = $('.primary');
  mb.addEventListener('click', () => { openDrawer('menu'); });
}

let io;
function reveal(root = document) {
  const els = $$('.rv:not(.in)', root);
  if (reduceMotion || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  io = io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  els.forEach(e => io.observe(e));
}
function countUp(root = document) {
  $$('[data-count]', root).forEach(el => {
    const to = +el.dataset.count, suf = el.dataset.suf || '';
    if (reduceMotion) { el.textContent = to.toLocaleString('es-CL') + suf; return; }
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; o.disconnect();
      const t0 = performance.now(), d = 1400;
      (function step(t) { const k = Math.min(1, (t - t0) / d), v = Math.round(to * (1 - Math.pow(1 - k, 4))); el.textContent = v.toLocaleString('es-CL') + suf; if (k < 1) requestAnimationFrame(step); })(t0);
    }, { threshold: .6 });
    o.observe(el);
  });
}

let drawerEl, scrim;
function mountDrawer() {
  drawerEl = document.createElement('aside'); drawerEl.className = 'drawer'; drawerEl.setAttribute('role', 'dialog'); drawerEl.setAttribute('aria-modal', 'true'); drawerEl.setAttribute('aria-hidden', 'true');
  scrim = document.createElement('div'); scrim.className = 'scrim';
  document.body.append(scrim, drawerEl);
  scrim.addEventListener('click', closeAll);
  Cart.subs.add(() => { if (drawerEl.dataset.kind === 'cart' && drawerEl.classList.contains('on')) renderDrawer('cart'); });
}
function lineHTML(it) {
  const p = BY_SKU.get(it.sku);
  return `<div class="line" data-sku="${esc(p.sku)}"><div class="th">${p.photo ? productImg(p, 360) : art(p)}</div>
    <div><h4><a href="#/producto/${encodeURIComponent(p.sku)}">${esc(p.name)}</a></h4><small>${CLP(p.price)} · ${esc(p.unit)}</small>
    <div class="ctl"><div class="qty"><button type="button" data-dec="${esc(p.sku)}" aria-label="Quitar uno">−</button><output>${it.qty}</output><button type="button" data-inc="${esc(p.sku)}" aria-label="Agregar uno" ${it.qty >= p.stock ? 'disabled' : ''}>+</button></div><button class="rm" type="button" data-rm="${esc(p.sku)}">Quitar</button></div></div>
    <div class="lp">${CLP(p.price * it.qty)}</div></div>`;
}
function renderDrawer(kind) {
  drawerEl.dataset.kind = kind;
  if (kind === 'cart') {
    const items = Cart.items;
    drawerEl.innerHTML = `<div class="drawer-head"><h2>Tu carrito</h2><button class="icon-btn" style="color:var(--text)" data-close aria-label="Cerrar">${icon('close')}</button></div>
      <div class="drawer-body">${items.length ? items.map(lineHTML).join('') : `<div class="empty-cart">${icon('cart')}<h3 style="color:var(--text)">Tu carrito está vacío</h3><p>Explora el catálogo y agrega lo que necesitas.</p><a class="btn sm" href="#/catalogo" data-close>Ver catálogo</a></div>`}</div>
      ${items.length ? `<div class="drawer-foot"><div class="row-between"><span>Neto (${Cart.count()} u.)</span><span>${CLP(Cart.total())}</span></div>${discount() ? `<div class="row-between off"><span>Descuento primera compra (${OFERTA.porciento}%)</span><span>-${CLP(discount())}</span></div>` : ''}<div class="row-between"><span>IVA 19%</span><span>${CLP(IVA(neto()))}</span></div><div class="row-between"><span><b>Total con IVA</b></span><b>${CLP(CON_IVA(neto()))}</b></div>${offerNoteHTML()}<p class="src">El despacho se informa al confirmar.</p><a class="btn block" href="#/carrito" data-close>Ir a confirmar pedido ${icon('arrow', 'arrow')}</a></div>` : ''}`;
  } else {
    const link = (h, t) => `<a href="${h}" data-close style="display:block;padding:16px 4px;border-bottom:1px solid var(--line);font:700 22px var(--font-display);letter-spacing:-.02em">${t}</a>`;
    drawerEl.innerHTML = `<div class="drawer-head"><h2>Menú</h2><button class="icon-btn" style="color:var(--text)" data-close aria-label="Cerrar">${icon('close')}</button></div>
      <div class="drawer-body">${link('#/', 'Inicio')}${link('#/seguridad', 'Cámaras e instalación')}${link('#/catalogo', 'Ferretería eléctrica')}${link('#/packs', 'Packs de cámaras')}${link('#/favoritos', 'Mis favoritos')}${link('#/nosotros', 'Quiénes somos')}${link('#/contacto', 'Contacto')}${link('#/preguntas', 'Preguntas frecuentes')}</div>
      <div class="drawer-foot"><a class="btn block" href="#/cotizar" data-close>Pedir asesoría</a><button class="btn ghost block" type="button" data-toggle-theme>Cambiar tema claro / oscuro</button></div>`;
  }
}
function openDrawer(kind) {
  drawerEl._ret = document.activeElement;
  renderDrawer(kind);
  drawerEl.classList.add('on'); drawerEl.setAttribute('aria-hidden', 'false'); scrim.classList.add('on'); document.body.style.overflow = 'hidden';
  setTimeout(() => ($('[data-close]', drawerEl) || drawerEl).focus(), 60);
}
function closeAll() {
  const was = drawerEl.classList.contains('on') || pal.classList.contains('on');
  drawerEl.classList.remove('on'); drawerEl.setAttribute('aria-hidden', 'true'); scrim.classList.remove('on');
  closePalette(); $('.filters')?.classList.remove('on'); document.body.style.overflow = '';
  if (was) { const r = drawerEl._ret || palRet; if (r && r.focus && document.contains(r)) r.focus({ preventScroll: true }); drawerEl._ret = palRet = null; }
}

let pal, palList, palIn, palSel = 0, palItems = [], palRet = null;
function mountPalette() {
  pal = document.createElement('div'); pal.className = 'palette'; pal.setAttribute('role', 'dialog'); pal.setAttribute('aria-label', 'Buscar productos');
  pal.innerHTML = `<div class="pin">${icon('search')}<input type="search" placeholder="Busca por nombre, marca o código…" aria-label="Buscar" autocomplete="off"><span class="kbd">Esc</span></div><ul role="listbox"></ul><div class="hint"><span>↑ ↓ navegar</span><span>Enter abrir</span><span>Esc cerrar</span></div>`;
  document.body.append(pal);
  palIn = $('input', pal); palList = $('ul', pal);
  palIn.addEventListener('input', renderPal);
  palIn.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); palSel = Math.min(palItems.length - 1, palSel + 1); markPal(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); palSel = Math.max(0, palSel - 1); markPal(); }
    else if (e.key === 'Enter') { e.preventDefault(); const it = palItems[palSel]; if (it) { location.hash = `#/producto/${encodeURIComponent(it.sku)}`; closeAll(); } else if (palIn.value.trim()) { location.hash = `#/catalogo?q=${encodeURIComponent(palIn.value.trim())}`; closeAll(); } }
  });
  palList.addEventListener('click', e => { if (e.target.closest('a')) closeAll(); });
  $$('[data-search]').forEach(b => b.addEventListener('click', openPalette));
}
function markPal() { $$('a', palList).forEach((a, i) => { a.classList.toggle('sel', i === palSel); if (i === palSel) a.scrollIntoView({ block: 'nearest' }); }); }
function renderPal() {
  const q = palIn.value.trim();
  palItems = PRODS.filter(q ? matcher(q) : p => p.photo).slice(0, 8);
  palSel = 0;
  palList.innerHTML = palItems.length ? palItems.map(p => `<li><a href="#/producto/${encodeURIComponent(p.sku)}"><span class="pth">${p.photo ? productImg(p, 360) : art(p)}</span><span><span class="t">${esc(p.name)}</span><small>${esc(p.cat)}${p.brand ? ' · ' + esc(p.brand) : ''}</small></span><span class="pr">${p.price ? CLP(p.price) : ''}</span></a></li>`).join('') : `<li class="none">Sin resultados para “${esc(palIn.value)}”. Prueba con otra palabra o <a href="#/cotizar" style="color:var(--blue);font-weight:700" data-x>pide asesoría</a>.</li>`;
  markPal();
}
function openPalette() { palRet = document.activeElement; scrim.classList.add('on'); pal.classList.add('on'); document.body.style.overflow = 'hidden'; palIn.value = ''; renderPal(); setTimeout(() => palIn.focus(), 30); }
function closePalette() { pal && pal.classList.remove('on'); }

function bindGlobal() {
  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) {
      e.preventDefault(); const sku = add.dataset.add; const p = BY_SKU.get(sku);
      const qtyEl = add.closest('[data-qtywrap]') ? $('output', add.closest('[data-qtywrap]')) : null;
      const q = qtyEl ? +qtyEl.textContent : 1;
      if (Cart.add(sku, q)) {
        add.classList.add('done'); setTimeout(() => add.classList.remove('done'), 900); flyToCart(add);
        toast(`${p.name.length > 42 ? p.name.slice(0, 40) + '…' : p.name} agregado`, ['Ver carrito', '#/carrito']);
      } else toast('No hay más unidades disponibles');
      return;
    }
    const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]'), rm = e.target.closest('[data-rm]');
    if (inc) Cart.set(inc.dataset.inc, Cart.qtyOf(inc.dataset.inc) + 1);
    else if (dec) Cart.set(dec.dataset.dec, Cart.qtyOf(dec.dataset.dec) - 1);
    else if (rm) Cart.set(rm.dataset.rm, 0);
    if (e.target.closest('[data-cart]')) { e.preventDefault(); openDrawer('cart'); }
    if (e.target.closest('[data-toggle-theme]')) $('#theme').click();
    if (e.target.closest('[data-close]')) closeAll();
    const cp = e.target.closest('[data-copy]');
    if (cp) { e.preventDefault(); const src = $(cp.dataset.copy); copyText(src ? (src.value ?? src.textContent) : '').then(ok => toast(ok ? 'Copiado al portapapeles' : 'No se pudo copiar')); }
  });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
    else if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); openPalette(); }
    else if (e.key === 'Escape') closeAll();
    else if (e.key === 'Tab') {
      const box = drawerEl.classList.contains('on') ? drawerEl : pal.classList.contains('on') ? pal : $('.filters.on');
      if (!box) return;
      const f = $$('a[href],button:not([disabled]),input,select,textarea', box).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}

;
const offer = (() => {
  if (!OFERTA.activa) return { on: () => false, end: 0 };
  let end = +store.get('oferta', 0);
  const max = Date.now() + OFERTA.horas * 3600000;
  if (!end || end > max) { end = max; store.set('oferta', end); }
  return { end, on: () => Date.now() < end };
})();
const discount = () => offer.on() && Cart.total() >= OFERTA.minimo ? Math.min(OFERTA.tope, Math.round(Cart.total() * OFERTA.porciento / 100)) : 0;
const neto = () => Cart.total() - discount();
const offerUntil = () => new Date(offer.end).toLocaleString('es-CL', { timeZone: 'America/Santiago', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const cdParts = () => { const s = Math.max(0, Math.floor((offer.end - Date.now()) / 1000)); return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(n => String(n).padStart(2, '0')); };
const countdownHTML = () => `<span class="cd" data-cd role="timer" aria-label="Tiempo restante de la oferta">${cdParts().map((v, i) => `<span><b>${v}</b><small>${['horas', 'min', 'seg'][i]}</small></span>`).join('')}</span>`;
const offerTerms = () => `Solo para tu primera compra, desde ${CLP(OFERTA.minimo)} netos en productos, con un descuento máximo de ${CLP(OFERTA.tope)}. No incluye instalación ni despacho. Vence el ${offerUntil()}. La tienda lo confirma antes del pago; no se cobra nada en este sitio.`;

function offerBannerHTML() {
  if (!offer.on()) return '';
  return `<section class="section offer-wrap" data-offer><div class="shell"><div class="offer rv">
    <div class="offer-pct" aria-hidden="true">-${OFERTA.porciento}<i>%</i></div>
    <div class="offer-txt"><span class="eyebrow">${icon('bolt')} Oferta relámpago</span><h2>${OFERTA.porciento}% de descuento en tu primera compra</h2><p>${offerTerms()}</p></div>
    <div class="offer-act">${countdownHTML()}<a class="btn amber" href="#/catalogo">Usar mi descuento ${icon('arrow', 'arrow')}</a></div></div></div></section>`;
}
function offerModal() {
  if (!offer.on() || store.get('ofertaVista', false) || location.hash.replace(/^#\/?/, '') || $('.drawer.on, .palette.on') || !window.HTMLDialogElement) return;
  store.set('ofertaVista', true);
  const d = document.createElement('dialog'); d.className = 'offer-modal'; d.setAttribute('aria-labelledby', 'om-t');
  d.innerHTML = `<button type="button" class="om-x" data-om-close aria-label="Cerrar">${icon('close')}</button><div class="om-pct" aria-hidden="true">-${OFERTA.porciento}<i>%</i></div>
    <h2 id="om-t">Tu primera compra con descuento</h2><p>En compras desde ${CLP(OFERTA.minimo)} netos. Se aplica solo en tu carrito.</p>${countdownHTML()}
    <a class="btn amber block" href="#/catalogo" data-om-close>Ver productos ${icon('arrow', 'arrow')}</a><p class="om-terms">${offerTerms()}</p>`;
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-om-close]')) d.close(); });
  d.addEventListener('close', () => d.remove());
  document.body.append(d); d.showModal();
}

const isCam = p => !!p && p.group === 'seguridad' && /^camara/.test(plain(p.name));
const packCams = k => k.items.reduce((n, [sku, q]) => n + (isCam(BY_SKU.get(sku)) ? q : 0), 0) || 1;
const installOfferHTML = (n, href) => n ? `<div class="inst-offer">${icon('shield')}<div><b>¿${n > 1 ? 'Las' : 'La'} quieres instalada${n > 1 ? 's' : ''}?</b><span>${installFor(n) ? `Instalación de ${n} cámara${n > 1 ? 's' : ''} desde ${CLP(installFor(n))} + IVA` : 'Más de 8 cámaras se cotiza en terreno'}</span><a href="${href}">Pedir instalación →</a></div></div>` : '';
const cartInstallHTML = () => installOfferHTML(Cart.items.reduce((n, x) => { return n + (isCam(BY_SKU.get(x.sku)) ? x.qty : 0); }, 0), '#/cotizar?inst=carrito');
const packNet = k => k.items.reduce((n, [sku, q]) => n + BY_SKU.get(sku).price * q, 0);
const packFree = k => k.items.every(([sku, q]) => canBuy(BY_SKU.get(sku)) && Cart.qtyOf(sku) + q <= BY_SKU.get(sku).stock);
function packsHTML() {
  const list = PACKS.filter(k => k.items.every(([sku]) => BY_SKU.has(sku) && canBuy(BY_SKU.get(sku))));
  if (!list.length) return '';
  return `<section class="section" id="packs"><div class="shell"><div class="sec-head rv"><span class="eyebrow">Packs</span><h2>Combos listos para vigilar</h2><p class="lead">Productos que hay en tienda. Llévalos solos o pídelos instalados.</p></div>
    <div class="cards3">${list.map((k, i) => `<article class="pack rv" style="--i:${i}">
      <div class="pack-ph">${k.items.map(([sku, q]) => { const p = BY_SKU.get(sku); return `<a href="#/producto/${encodeURIComponent(sku)}" aria-label="${esc(p.name)}">${p.photo ? productImg(p, 720) : art(p)}${q > 1 ? `<em>×${q}</em>` : ''}</a>`; }).join('')}</div>
      <h3>${esc(k.nombre)}</h3><p>${esc(k.texto)}</p>
      <ul>${k.items.map(([sku, q]) => `<li>${icon('check')}<span>${q} × ${esc(BY_SKU.get(sku).name)}</span></li>`).join('')}</ul>
      <div class="pack-price"><b>${CLP(packNet(k))}</b><span>+ IVA · ${CLP(CON_IVA(packNet(k)))} con IVA</span></div>
      <div class="pack-inst"><span>Instalado, desde</span><b>${CLP(packNet(k) + installFor(packCams(k)))}</b><small>+ IVA · equipo y mano de obra</small></div>
      <a class="btn amber block" href="#/cotizar?pack=${k.id}">${icon('shield')} Lo quiero instalado</a>
      <button class="btn ghost block" type="button" data-pack="${k.id}">${icon('cart')} Solo el equipo</button></article>`).join('')}</div>
    <p class="src" style="margin-top:18px">¿Necesitas 4 cámaras o más con grabador? <a class="pack-link" href="#/cotizar">Pide una cotización a medida</a>.</p></div></section>`;
}

const stars = n => `<span class="stars" role="img" aria-label="${n} de 5 estrellas">${'★'.repeat(n)}<i>${'★'.repeat(5 - n)}</i></span>`;
const reviewCards = () => `<div class="cards3">${OPINIONES.map((o, i) => `<figure class="review rv" style="--i:${i % 3}">${stars(o.estrellas)}<blockquote>${esc(o.texto)}</blockquote><figcaption><b>${esc(o.nombre)}</b> ${esc(o.lugar || '')}</figcaption></figure>`).join('')}</div>`;
function reviewsSectionHTML() {
  return `<section class="section" style="padding-top:0"><div class="shell"><div class="sec-head row rv"><div><span class="eyebrow">Opiniones</span><h2 style="margin-top:14px">${OPINIONES.length ? 'Lo que dicen nuestros clientes' : '¿Ya compraste con nosotros?'}</h2></div><a class="btn ghost" href="#/opiniones">Dejar mi opinión ${icon('arrow', 'arrow')}</a></div>
    ${OPINIONES.length ? reviewCards() : '<p class="lead rv">Cuéntanos cómo te fue. Publicamos solo opiniones reales de clientes, con su permiso.</p>'}</div></section>`;
}
function reviewsPageHTML() {
  return `${hdr('Opiniones', [['Opiniones']], 'Experiencias reales de quienes compraron o instalaron con nosotros.')}
  <div class="shell pad" style="display:grid;gap:28px">${OPINIONES.length ? reviewCards() : ''}
    <form class="card" id="review" novalidate style="max-width:720px;width:100%;margin-inline:auto"><h2>Deja tu opinión</h2><div class="form-grid">
      <fieldset class="field full rate"><legend>Tu nota</legend><div>${[5, 4, 3, 2, 1].map(n => `<input type="radio" name="estrellas" id="st${n}" value="${n}"><label for="st${n}" title="${n} de 5"><span class="sr-only">${n} de 5</span>★</label>`).join('')}</div></fieldset>
      <div class="field"><label for="r-n">Nombre</label><input class="input" id="r-n" name="nombre" autocomplete="name"></div>
      <div class="field"><label for="r-l">Comuna <small>(opcional)</small></label><input class="input" id="r-l" name="lugar"></div>
      <div class="field full"><label for="r-t">Tu experiencia</label><textarea class="input" id="r-t" name="texto" rows="4"></textarea></div>
      <label class="field full check"><input type="checkbox" name="permiso" value="si"> <span>Autorizo publicar mi nombre y mi opinión en el sitio.</span></label></div>
      <p class="src" id="r-err" role="alert" style="color:var(--red);margin-top:12px" hidden></p>
      <button class="btn block" type="submit" style="margin-top:18px">Preparar mi opinión ${icon('arrow', 'arrow')}</button></form></div>`;
}
function bindReview(root) {
  const f = $('#review', root); if (!f) return;
  f.addEventListener('submit', e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(f)), err = $('#r-err', f);
    const bad = !d.estrellas ? 'Elige una nota.' : !d.nombre.trim() ? 'Escribe tu nombre.' : d.texto.trim().length < 10 ? 'Cuéntanos un poco más.' : '';
    if (bad) { err.textContent = bad; err.hidden = false; return; }
    const text = `Opinión para Cyber Chile Electric\n\nNota: ${d.estrellas}/5\n${d.texto.trim()}\n\nNombre: ${d.nombre.trim()}${d.lugar.trim() ? ' · ' + d.lugar.trim() : ''}\nAutoriza publicarla: ${d.permiso ? 'sí' : 'no'}`;
    f.outerHTML = `<div class="card ok-box"><h2 style="margin:0">Gracias, tu opinión está lista</h2><p class="lead">Envíala a la tienda para que la revise y la publique.</p><pre class="summary" id="sumtxt">${esc(text)}</pre>${sendButtons(text, 'Opinión Cyber Chile Electric')}</div>`;
  });
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-pack]'); if (!b) return;
  const k = PACKS.find(x => x.id === b.dataset.pack); if (!k) return;
  if (!packFree(k)) { toast('No queda stock suficiente para otro pack igual', ['Ver carrito', '#/carrito']); return; }
  k.items.forEach(([sku, q]) => Cart.add(sku, q));
  openDrawer('cart');
});
if (offer.on()) {
  const tick = setInterval(() => {
    if (!offer.on()) { clearInterval(tick); $$('[data-offer], .offer-modal').forEach(x => x.remove()); Cart.subs.forEach(f => f()); return; }
    const v = cdParts(); $$('[data-cdt]').forEach(c => { c.textContent = v.join(':'); }); $$('[data-cd]').forEach(c => $$('b', c).forEach((b, i) => { b.textContent = v[i]; }));
  }, 1000);
  setTimeout(offerModal, 4500);
}

const offerNoteHTML = () => {
  if (!offer.on()) return '';
  const falta = OFERTA.minimo - Cart.total(), pct = Math.min(100, Math.round(Cart.total() / OFERTA.minimo * 100));
  return `<div class="offer-note" data-offer>${icon('clock')}<div><span>${falta > 0 ? `Te faltan <b>${CLP(falta)}</b> netos para tu ${OFERTA.porciento}%` : `Tu ${OFERTA.porciento}% de primera compra está activado`} · vence en <b data-cdt>${cdParts().join(':')}</b></span><i class="offer-bar"><i style="width:${pct}%"></i></i></div></div>`;
};

const Favs = {
  list: (() => { const raw = store.get('favs', []); return Array.isArray(raw) ? raw.filter(s => BY_SKU.has(s)) : []; })(),
  has(sku) { return this.list.includes(sku); },
  toggle(sku) { this.list = this.has(sku) ? this.list.filter(s => s !== sku) : [sku, ...this.list]; store.set('favs', this.list); return this.has(sku); },
};
const favBtn = (p, cls = 'fav') => `<button type="button" class="${cls}" data-fav="${esc(p.sku)}" aria-pressed="${Favs.has(p.sku)}" aria-label="Guardar en favoritos: ${esc(p.name)}">${icon('heart')}</button>`;
function favsPageHTML() {
  const list = Favs.list.map(s => BY_SKU.get(s));
  return `${hdr('Mis favoritos', [['Favoritos']], 'Se guardan solo en este navegador.')}<div class="shell pad">${list.length
    ? `<div class="grid-products">${list.map((p, i) => card(p, i)).join('')}</div>`
    : `<div class="empty">${icon('heart')}<h3>Aún no guardas productos</h3><p>Toca el corazón en un producto para encontrarlo después.</p><a class="btn" href="#/catalogo">Ir al catálogo</a></div>`}</div>`;
}
const packsPageHTML = () => `${hdr('Packs de cámaras', [['Packs']], 'Combos con los productos que hay en tienda.')}${offerBannerHTML()}${packsHTML()}`;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-fav]'); if (!b) return;
  e.preventDefault();
  const sku = b.dataset.fav, on = Favs.toggle(sku);
  $$('[data-fav]').filter(x => x.dataset.fav === sku).forEach(x => x.setAttribute('aria-pressed', on));
  toast(on ? 'Guardado en favoritos' : 'Quitado de favoritos', on ? ['Ver favoritos', '#/favoritos'] : null);
  if (!on && document.body.dataset.page === 'favoritos') { if (Favs.list.length) b.closest('.pc')?.remove(); else render(); }
});

const cartLink = () => `${location.href.split('#')[0]}#/compartido?c=${encodeURIComponent(Cart.items.map(i => `${i.sku}*${i.qty}`).join('~'))}`;
const sharedItems = q => String(q.get('c') || '').split('~').slice(0, 60).map(x => { const [sku, n] = x.split('*'); const p = BY_SKU.get(sku); return p && canBuy(p) ? { p, qty: Math.max(1, Math.min(p.stock, parseInt(n, 10) || 1)) } : null; }).filter(Boolean);
function sharedHTML(q) {
  const items = sharedItems(q), net = items.reduce((n, i) => n + i.p.price * i.qty, 0);
  return `${hdr('Carrito compartido', [['Carrito compartido']])}<div class="shell pad">${items.length ? `<div class="card" style="max-width:720px;margin-inline:auto"><h2>Te compartieron estos productos</h2>
    <ul class="shared">${items.map(i => `<li><a href="#/producto/${encodeURIComponent(i.p.sku)}">${i.qty} × ${esc(i.p.name)}</a><b>${CLP(i.p.price * i.qty)}</b></li>`).join('')}</ul>
    <div class="sum-row total"><span>Total con IVA</span><span>${CLP(CON_IVA(net))}</span></div><p class="src">Precios y stock de hoy, sin descuentos ni despacho.</p>
    <button class="btn block" type="button" data-load-cart style="margin-top:16px">${icon('cart')} Poner en mi carrito</button></div>`
    : `<div class="empty">${icon('cart')}<h3>Este enlace no tiene productos disponibles</h3><a class="btn" href="#/catalogo">Ir al catálogo</a></div>`}</div>`;
}
function bindShared(root, q) {
  $('[data-load-cart]', root)?.addEventListener('click', () => {
    sharedItems(q).forEach(i => { const have = Cart.qtyOf(i.p.sku); if (have < i.qty) Cart.add(i.p.sku, i.qty - have); });
    location.hash = '#/carrito';
  });
}
document.addEventListener('click', e => {
  if (!e.target.closest('[data-share-cart]')) return;
  copyText(cartLink()).then(ok => toast(ok ? 'Enlace copiado: envíalo por donde quieras' : 'No se pudo copiar'));
});

const installFor = n => { const t = INSTALACION.find(([c]) => n <= c); return t ? t[1] : null; };
function installHTML() {
  return `<div class="card install"><span class="eyebrow">Instalación profesional</span><h2>Seguridad para ti y tu familia</h2><p class="src">Si quieres que instalemos tus cámaras, estos son los valores. Mano de obra referencial. Las cámaras, el grabador, el disco y el cable se cobran aparte.</p>
    <p class="inst-hint">Toca cuántas cámaras quieres y lo anotamos en tu consulta.</p>
    <ul class="incl">${INCLUYE.map(t => `<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul>
    <ul>${INSTALACION.map(([n, v]) => `<li><button type="button" data-plan="${n}" aria-pressed="false"><span>${n === 1 ? '1 cámara' : `Hasta ${n} cámaras`}</span><b>desde ${CLP(v)}<small>+ IVA · ${CLP(CON_IVA(v))} con IVA</small></b></button></li>`).join('')}</ul>
    <p class="src">Más de ${INSTALACION[INSTALACION.length - 1][0]} cámaras se cotiza en terreno. El valor final depende de alturas, distancias y canalización.</p></div>`;
}

const CLOCK_FMT = new Intl.DateTimeFormat('es-CL', { timeZone: 'America/Santiago', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
const DATE_FMT = new Intl.DateTimeFormat('es-CL', { timeZone: 'America/Santiago', weekday: 'long', day: 'numeric', month: 'long' });
const clockNow = () => { const d = new Date(), [h, m, s] = CLOCK_FMT.format(d).split(':').map(Number); return { h, m, s, date: DATE_FMT.format(d) }; };
const pad2 = n => String(n).padStart(2, '0');
const clockVars = t => `--h:${(t.h % 12) * 30 + t.m / 2}deg;--m:${t.m * 6 + t.s / 10}deg;--s:${t.s * 6}deg`;
const ringTicks = () => Array.from({ length: 60 }, (_, i) => `<line x1="200" y1="${i % 5 ? 20 : 14}" x2="200" y2="30" transform="rotate(${i * 6} 200 200)"${i % 5 ? '' : ' class="big"'}/>`).join('');
const blades = () => Array.from({ length: 8 }, (_, i) => `<path d="M200 118 L258 142 L222 178 Z" transform="rotate(${i * 45} 200 200)"/>`).join('');

function clockHTML() {
  const t = clockNow();
  return `<section class="section clock-wrap"><div class="shell"><div class="ckpanel rv">
    <div class="clock-txt"><span class="eyebrow">Vigilancia 24/7</span><h2>Mientras el reloj avanza, tu cámara mira.</h2><p>De día o de noche, revisa tu casa o negocio desde el celular.</p><a class="btn amber" href="${location.hash.startsWith('#/seguridad') ? '#/cotizar">Pedir instalación' : '#/seguridad">Ver cámaras'} ${icon('arrow', 'arrow')}</a></div>
    <div class="cam-clock" data-camclock style="${clockVars(t)}" role="img" aria-label="Reloj con forma de cámara, hora de Santiago">
      <svg viewBox="0 0 400 400" aria-hidden="true">
        <defs><radialGradient id="lg" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#2c8fe0"/><stop offset=".45" stop-color="#0b3563"/><stop offset="1" stop-color="#01060e"/></radialGradient></defs>
        <circle class="shell-ring" cx="200" cy="200" r="194"/>
        <g class="ticks">${ringTicks()}</g>
        <circle class="orbit" cx="200" cy="200" r="158"/>
        <circle class="arc arc-h" cx="200" cy="200" r="144"/><circle class="arc arc-m" cx="200" cy="200" r="130"/>
        <circle class="glass" cx="200" cy="200" r="114" fill="url(#lg)"/>
        <g class="iris">${blades()}</g>
        <circle class="pupil" cx="200" cy="200" r="78"/>
        <g class="glint"><ellipse cx="160" cy="145" rx="30" ry="15" transform="rotate(-35 160 145)"/><circle cx="246" cy="254" r="7"/></g>
        <g class="hand hand-h"><circle cx="200" cy="56" r="8"/></g><g class="hand hand-m"><circle cx="200" cy="70" r="5"/></g><g class="hand hand-s"><line x1="200" y1="14" x2="200" y2="84"/><circle cx="200" cy="42" r="4"/></g>
      </svg>
      <div class="cam-read" aria-hidden="true"><b data-hm>${pad2(t.h)}:${pad2(t.m)}</b><i data-ss>${pad2(t.s)}</i></div>
      <span class="hud tl" aria-hidden="true">CAM 01</span><span class="hud tr" aria-hidden="true"><em></em>24/7</span><span class="hud bl" aria-hidden="true">BATUCO · CL</span><span class="hud br" aria-hidden="true">HD</span>
    </div>
    <p class="clock-date" data-date>${esc(t.date)}</p></div></div></section>`;
}
setInterval(() => {
  const els = $$('[data-camclock]'); if (!els.length || document.hidden) return;
  const t = clockNow();
  els.forEach(c => { c.style.cssText += ';' + clockVars(t); $('[data-hm]', c).textContent = `${pad2(t.h)}:${pad2(t.m)}`; $('[data-ss]', c).textContent = pad2(t.s); });
  $$('[data-date]').forEach(d => { d.textContent = t.date; });
}, 1000);
document.addEventListener('pointermove', e => {
  const c = e.target.closest?.('.ckpanel')?.querySelector('[data-camclock]'); if (!c || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = c.getBoundingClientRect(), k = v => Math.max(-1, Math.min(1, v));
  c.style.setProperty('--x', k((e.clientX - r.left - r.width / 2) / r.width).toFixed(2));
  c.style.setProperty('--y', k((e.clientY - r.top - r.height / 2) / r.height).toFixed(2));
}, { passive: true });

;
const GROUP_ORDER = ['seguridad', 'protecciones', 'tableros', 'placas', 'cables', 'conexiones', 'luces', 'herramientas', 'redes', 'taller'];
const GROUP_BLURB = {
  seguridad: 'Cámaras IP y análogas, sirenas y accesorios para cuidar tu casa, local o bodega.',
  protecciones: 'Automáticos, diferenciales e interruptores de marcas reconocidas.',
  tableros: 'Gabinetes, barras y cajas para armar un tablero ordenado.',
  placas: 'Enchufes, placas y módulos para renovar tus puntos eléctricos.',
  cables: 'Conductores para tus circuitos.',
  conexiones: 'Conectores, canalización y terminales para unir bien.',
  luces: 'Luminarias y reflectores para accesos, patios y bodegas.',
  herramientas: 'Discos, sierras y corte para el trabajo de cada día.',
  redes: 'Placas, switches y repetidores para tu red.',
  taller: 'Selladores, pinturas y consumibles para el taller.',
};
const TOPICS = {
  seguridad: { eyebrow: 'Cámaras e instalación en Batuco', h: 'Mantén tu espacio<em>a la vista.</em>', lead: 'Elige qué zonas quieres vigilar. Te ayudamos a definir las cámaras y la instalación para tu casa o negocio.', cta: 'Ver cámaras e instalación', href: '#/seguridad', cta2: ['Armar mi plan', '#planificador'], media: 0 },
  ferreteria: { eyebrow: 'Ferretería eléctrica en Batuco', h: 'Todo para tu<em>instalación eléctrica.</em>', lead: 'Protecciones, cables, placas y herramientas con precio y stock a la vista. Encuentra la referencia exacta y retira en Batuco o pide despacho.', cta: 'Explorar ferretería eléctrica', href: '#/catalogo', cta2: ['Buscar un producto', '#buscar'], media: 1 },
};

function heroHTML() {
  const T = TOPICS.seguridad;
  return `<section class="hero playing" data-slide="seguridad" aria-label="Portada de Cyber Chile Electric">
    <div class="scene" aria-hidden="true">
      <figure class="active" style="--focus:76% 51%;--phone:79% 48%"><img src="${asset('camara.webp')}" alt="" fetchpriority="high" decoding="async"></figure>
      <figure style="--focus:72% 56%;--phone:80% 58%"><img src="${asset('ferreteria-amplia.webp')}" alt="" decoding="async"></figure>
    </div>
    <div class="shade"></div><div class="glow"></div>
    <div class="hero-inner"><div class="shell" style="width:min(100% - 2*var(--edge),var(--maxw))">
      <div class="hero-copy-wrap"><div class="hero-copy" id="hero-copy" role="tabpanel" aria-live="polite">
        <p class="eyebrow" id="h-eye">${T.eyebrow}</p>
        <h1 id="h-h">${T.h}</h1>
        <p class="lead" id="h-lead">${T.lead}</p>
        <div class="hero-actions"><a class="btn" id="h-cta" href="${T.href}">${T.cta}${icon('arrow', 'arrow')}</a><a class="btn ghost-dark" id="h-cta2" href="#/cotizar">Pedir asesoría</a></div>
      </div></div></div>
    </div>
    <div class="hero-bar"><div class="shell"><div role="tablist" aria-label="Elige un rubro" style="display:contents">
      <button class="tab" role="tab" id="tab-seguridad" aria-selected="true" data-tab="seguridad">${icon('cam')}<span><strong>Seguridad e instalación</strong><small>Cámaras para casas y negocios</small></span></button>
      <button class="tab" role="tab" id="tab-ferreteria" aria-selected="false" data-tab="ferreteria" tabindex="-1">${icon('bolt')}<span><strong>Ferretería eléctrica</strong><small>Materiales y herramientas</small></span></button></div>
      <button class="tour" type="button" aria-pressed="true" aria-label="Pausar recorrido"><i></i><span>Pausar recorrido</span></button></div></div>
  </section>`;
}

function startHero(root) {
  const hero = $('.hero', root); if (!hero) return () => {};
  const figs = $$('.scene figure', hero), tabs = $$('.tab', hero), copy = $('#hero-copy', hero), tour = $('.tour', hero);
  let cur = 'seguridad', timer = null, playing = !reduceMotion;
  hero.classList.toggle('playing', playing);
  tour.setAttribute('aria-pressed', String(playing));
  let visible = true, held = false, outT = 0, leaveT = 0;
  const other = () => cur === 'seguridad' ? 'ferreteria' : 'seguridad';
  const schedule = () => {
    clearTimeout(timer);
    const run = playing && visible && !held && !document.hidden;
    hero.classList.remove('playing'); void hero.offsetWidth; hero.classList.toggle('playing', run);
    if (run) timer = setTimeout(() => set(other()), 7000);
  };
  const paintCopy = key => {
    const T = TOPICS[key];
    $('#h-eye', hero).textContent = T.eyebrow; const hh = $('#h-h', hero); hh.innerHTML = T.h; delete hh.dataset.split; splitWords(hh); $('#h-lead', hero).textContent = T.lead;
    const c = $('#h-cta', hero); c.innerHTML = `${T.cta}${icon('arrow', 'arrow')}`; c.href = T.href;
    const c2 = $('#h-cta2', hero); c2.textContent = key === 'seguridad' ? 'Pedir asesoría' : 'Buscar un producto'; c2.href = key === 'seguridad' ? '#/cotizar' : '#/catalogo';
    copy.classList.remove('out', 'swap'); void copy.offsetWidth; copy.classList.add('swap');
  };
  const set = key => {
    if (key === cur) { schedule(); return; }
    cur = key; const T = TOPICS[key]; hero.dataset.slide = key;
    clearTimeout(leaveT);
    figs.forEach((f, i) => { const on = i === T.media; f.classList.toggle('leaving', !on && f.classList.contains('active')); f.classList.toggle('active', on); });
    leaveT = setTimeout(() => figs.forEach(f => f.classList.remove('leaving')), 1300);
    tabs.forEach(t => { const on = t.dataset.tab === key; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    clearTimeout(outT);
    if (reduceMotion) paintCopy(key); else { copy.classList.add('out'); outT = setTimeout(() => paintCopy(key), 230); }
    schedule();
  };
  tabs.forEach(t => t.addEventListener('click', () => set(t.dataset.tab)));
  tabs.forEach(t => t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = other(); set(n); $('#tab-' + n, hero).focus(); } }));
  tour.addEventListener('click', () => {
    playing = !playing; const label = playing ? 'Pausar recorrido' : 'Reproducir recorrido';
    tour.setAttribute('aria-pressed', String(playing)); $('span', tour).textContent = label; tour.setAttribute('aria-label', label);
    schedule();
  });
  copy.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) { held = true; schedule(); } });
  copy.addEventListener('focusout', () => { if (held) { held = false; schedule(); } });
  let sx = 0, sy = 0;
  hero.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  hero.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) set(other()); }, { passive: true });
  const io2 = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => { const v = e.intersectionRatio > .25; if (v !== visible) { visible = v; schedule(); } }, { threshold: [0, .25, .5] }) : null;
  if (io2) io2.observe(hero);
  const vis = () => schedule();
  document.addEventListener('visibilitychange', vis);
  const onMove = e => { if (reduceMotion || innerWidth < 900) return; const r = hero.getBoundingClientRect(); hero.style.setProperty('--gx', (e.clientX - r.left) + 'px'); hero.style.setProperty('--gy', (e.clientY - r.top) + 'px'); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; hero.style.setProperty('--px', (x * -18).toFixed(1) + 'px'); hero.style.setProperty('--py', (y * -12).toFixed(1) + 'px'); };
  hero.addEventListener('pointermove', onMove, { passive: true });
  schedule();
  return () => { clearTimeout(timer); clearTimeout(outT); clearTimeout(leaveT); if (io2) io2.disconnect(); document.removeEventListener('visibilitychange', vis); };
}

const PLAN = { space: 'casa', zones: 4, night: 'ir' };
function planResult() {
  const { space, zones, night } = PLAN;
  const ext = space === 'casa' ? Math.ceil(zones * .6) : space === 'comercio' ? Math.ceil(zones * .5) : Math.ceil(zones * .85);
  const int = zones - ext;
  const ch = zones <= 4 ? 4 : zones <= 8 ? 8 : zones <= 16 ? 16 : 32;
  const tb = Math.max(1, Math.ceil(zones / 4));
  const cable = zones * 20;
  const li = [
    `<li>${icon('check')}<span><b>${zones} cámara${zones > 1 ? 's' : ''}</b>: ${ext} exterior${ext !== 1 ? 'es' : ''} (tipo bala) y ${int} interior${int !== 1 ? 'es' : ''} (tipo domo)</span></li>`,
    `<li>${icon('check')}<span><b>Grabador de ${ch} canales</b> con acceso desde el celular</span></li>`,
    `<li>${icon('check')}<span><b>Disco de ${tb} TB o más</b> para guardar grabaciones</span></li>`,
    `<li>${icon('check')}<span><b>${night === 'ir' ? 'Visión nocturna infrarroja' : 'Visión nocturna a color'}</b> ${night === 'ir' ? 'para ver en total oscuridad' : 'con luz de apoyo en los accesos'}</span></li>`,
    `<li>${icon('check')}<span>Unos <b>${cable} m de cable de red</b>, canalización y accesorios de montaje</span></li>`,
    ...(installFor(zones) ? [`<li>${icon('check')}<span><b>Instalación desde ${CLP(installFor(zones))} + IVA</b> (mano de obra, referencial)</span></li>`] : []),
  ].map((l, i) => l.replace('<li>', `<li style="--n:${i}">`)).join('');
  return { li, text: `Plan de cámaras (referencial)\nEspacio: ${space}\nZonas a vigilar: ${zones}\nCámaras: ${ext} exterior(es) + ${int} interior(es)\nGrabador: ${ch} canales\nAlmacenamiento: ${tb} TB o más\nVisión nocturna: ${night === 'ir' ? 'infrarroja' : 'a color'}\nCable estimado: ${cable} m` };
}
function plannerHTML() {
  const sp = [['casa', 'Casa', 'home'], ['comercio', 'Comercio', 'shop'], ['bodega', 'Bodega', 'box']];
  return `<section class="planner section" id="planificador"><div class="shell">
    <div class="rv left"><span class="eyebrow light">Planificador de cámaras</span>
      <h2>Arma tu plan en <span class="grad-text">30 segundos.</span></h2>
      <p class="lead">Dinos qué quieres cuidar y te armamos una lista inicial: cámaras, grabador, almacenamiento y cableado. Después un técnico la ajusta a tu espacio.</p>
      <ul class="pl-list" style="margin-top:26px;color:var(--on-dark-muted)"><li>${icon('check')}<span>Sin compromiso</span></li><li>${icon('check')}<span>Pensado para casa, local o bodega</span></li><li>${icon('check')}<span>Estimación referencial: el plan final se confirma en terreno</span></li></ul></div>
    <div class="pl-card rv right" id="pl" style="--i:2">
      <div class="pl-step"><span class="l">¿Qué espacio quieres cuidar?</span><div class="seg" role="group" aria-label="Tipo de espacio">${sp.map(([k, t, i]) => `<button type="button" data-space="${k}" aria-pressed="${PLAN.space === k}"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[i]}</svg>${t}</button>`).join('')}</div></div>
      <div class="pl-step"><label for="pl-z">Zonas a vigilar <output id="pl-zo">${PLAN.zones}</output></label><input id="pl-z" type="range" min="1" max="24" value="${PLAN.zones}" aria-describedby="pl-zh"><small id="pl-zh" style="color:var(--on-dark-muted)">Accesos, patios, bodegas, caja, estacionamiento…</small></div>
      <div class="pl-step"><span class="l">Visión nocturna</span><div class="seg two" role="group" aria-label="Visión nocturna"><button type="button" data-night="ir" aria-pressed="${PLAN.night === 'ir'}">${icon('night')} Infrarroja</button><button type="button" data-night="color" aria-pressed="${PLAN.night === 'color'}">${icon('eye')} A color</button></div></div>
      <div class="pl-result" aria-live="polite"><h3>Tu plan inicial</h3><ul class="pl-list" id="pl-out"></ul>
        <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn amber" id="pl-send" href="#/cotizar?plan=1">Solicitar este plan ${icon('arrow', 'arrow')}</a><a class="btn ghost-dark sm" href="#/catalogo?g=seguridad" style="min-height:48px">Ver cámaras</a></div>
        <p class="pl-note">Referencial. La cantidad exacta depende de alturas, distancias, luz y señal.</p></div>
    </div></div></section>`;
}
function bindPlanner(root) {
  const pl = $('#pl', root); if (!pl) return;
  const out = $('#pl-out', pl), z = $('#pl-z', pl), zo = $('#pl-zo', pl);
  const paint = () => { out.innerHTML = planResult().li; zo.textContent = PLAN.zones; z.style.setProperty('--fill', ((PLAN.zones - 1) / 23 * 100) + '%'); store.set('plan', planResult().text); };
  pl.addEventListener('click', e => {
    const s = e.target.closest('[data-space]'), n = e.target.closest('[data-night]');
    if (s) { PLAN.space = s.dataset.space; $$('[data-space]', pl).forEach(b => b.setAttribute('aria-pressed', b === s)); paint(); }
    if (n) { PLAN.night = n.dataset.night; $$('[data-night]', pl).forEach(b => b.setAttribute('aria-pressed', b === n)); paint(); }
  });
  z.addEventListener('input', () => { PLAN.zones = +z.value; paint(); });
  paint();
}

function homeHTML() {
  const feat = [...PRODS.filter(p => p.photo && canBuy(p)), ...PRODS.filter(p => !p.photo && canBuy(p) && p.brand)].slice(0, 12);
  const trust = [['shield', 'Instalación de cámaras', 'Para casa, local o bodega'], ['box', `${PRODS.length} productos`, 'Precio y stock siempre a la vista'], ['pin', 'Batuco, Lampa', 'Retira o pide despacho'], ['tool', 'Asesoría cercana', 'Te ayudamos a elegir bien']];
  const cats = GROUP_ORDER.map((g, i) => {
    const cls = i === 0 ? 'big' : i === 1 ? 'wide' : i < 4 ? '' : 'm';
    return `<a class="cat ${cls} rv" style="--i:${i % 4}" href="#/catalogo?g=${g}">${i === 0 ? `<span class="art"><img src="${asset('alero-900.webp')}" alt="" loading="lazy" decoding="async"></span>` : ''}
      <span class="ci">${icon(GROUP_ICON[g])}</span>
      <span><h3>${esc(CATEGORIAS[g])}</h3><p>${esc(GROUP_BLURB[g])}</p></span>
      <span class="go"><span class="count">${GROUP_COUNT[g]} productos</span>${icon('arrow')}</span></a>`;
  }).join('');
  const steps = [['Cuéntanos qué necesitas', 'Describe tu espacio y qué quieres ver. Si ya tienes equipos, cuéntanos cuáles.'], ['Definimos el plan', 'Elegimos cámaras, grabador y cableado según distancias, alturas y luz.'], ['Instalamos y configuramos', 'Montaje ordenado, pruebas de imagen y acceso desde tu celular.'], ['Te acompañamos', 'Resolvemos dudas de uso y ampliaciones cuando las necesites.']];
  const brands = BRAND_COUNT.slice(0, 16).map(([b]) => b);
  const mq = brands.map(b => `<a href="#/catalogo?b=${encodeURIComponent(b)}"><span>${esc(b)}</span></a>`).join('');
  return `${heroHTML()}
  <div class="trust"><div class="shell">${trust.map(([i, t, s]) => `<div class="trust-item">${icon(i)}<span>${t}<small>${s}</small></span></div>`).join('')}</div></div>
  ${offerBannerHTML()}
  ${clockHTML()}
  <section class="section mesh"><div class="shell"><div class="sec-head row rv"><div><span class="eyebrow">Catálogo</span><h2 style="margin-top:14px">Encuentra lo que<br>necesitas, rápido.</h2></div><a class="btn ghost" href="#/catalogo">Ver todo el catálogo ${icon('arrow', 'arrow')}</a></div><div class="bento">${cats}</div></div></section>
  ${packsHTML()}
  ${plannerHTML()}
  <section class="section band" style="padding-bottom:20px"><div class="shell"><div class="sec-head row rv"><div><span class="eyebrow">Destacados</span><h2 style="margin-top:14px">Listos para llevar</h2></div><div class="rail-ctl"><button type="button" data-rail="-1" aria-label="Anterior">${icon('left')}</button><button type="button" data-rail="1" aria-label="Siguiente">${icon('right')}</button></div></div><div class="rail" id="rail">${feat.map((p, i) => card(p, i)).join('')}</div></div></section>
  <section class="section"><div class="shell split"><div class="photo rv left"><img data-parallax src="${asset('alero-1200.webp')}" alt="Cámara de seguridad instalada bajo un alero frente a una bodega" loading="lazy" decoding="async"><span class="tag"><i></i>Instalación de cámaras en Batuco</span></div>
    <div class="rv right" style="--i:2"><span class="eyebrow">Cámaras e instalación</span><h2 style="font-size:clamp(30px,4.2vw,50px);margin:14px 0 14px">De la idea a la imagen en tu celular.</h2><p class="lead">Un proceso simple, pensado para que no tengas que ser experto.</p>
      <ol class="steps">${steps.map(([t, d]) => `<li><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol></div></div></section>
  <section class="section" style="padding-top:0"><div class="shell"><div class="sec-head rv"><span class="eyebrow">Proyectos</span><h2>Empieza por lo que vas a hacer</h2></div><div class="proj">${PROYECTOS.map((p, i) => `<a class="proj-card rv" style="--i:${i}" href="#/catalogo?g=${p.groups[0]}"><span class="n">0${i + 1}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><span class="tags">${p.groups.map(g => `<span class="tag">${esc(CATEGORIAS[g])}</span>`).join('')}</span></a>`).join('')}</div></div></section>
  ${reviewsSectionHTML()}
  <div class="brands"><small>Marcas en nuestro catálogo</small><div class="marquee-mask"><div class="marquee">${mq}${mq}</div></div></div>
  <section class="section"><div class="shell"><div class="sec-head rv"><span class="eyebrow">Preguntas frecuentes</span><h2>Lo que más nos preguntan</h2></div>${faqHTML(6)}<p style="margin-top:20px"><a class="btn ghost sm" href="#/preguntas">Ver todas las preguntas</a></p></div></section>
  <section class="section" style="padding-top:0"><div class="shell"><div class="cta-band rv zoom"><div><h2>¿Tienes un proyecto en mente?</h2><p>Cuéntanos qué quieres lograr y te respondemos con una propuesta clara.</p></div><div class="acts"><a class="btn white" href="#/cotizar">Pedir asesoría ${icon('arrow', 'arrow')}</a><a class="btn ghost-dark" href="#/contacto">Cómo llegar</a></div></div></div></section>`;
}
function faqHTML(n = 99) {
  return `<div class="faq">${PREGUNTAS.slice(0, n).map(([q, a], i) => `<details class="rv" style="--i:${i % 4}"><summary>${esc(q)}<i></i></summary><div class="ans">${esc(a)}</div></details>`).join('')}</div>`;
}

function seguridadHTML() {
  const cams = PRODS.filter(p => p.group === 'seguridad' || /camara|sirena/.test(plain(p.name))).filter((p, i, a) => a.indexOf(p) === i).slice(0, 8);
  return `<section class="page-hero"><div class="shell"><nav class="crumbs" aria-label="Ruta"><a href="#/">Inicio</a><i>/</i><span>Cámaras e instalación</span></nav><h1>Cámaras e instalación<br><span class="grad-text">en Batuco.</span></h1><p class="lead" style="color:var(--on-dark-muted)">Define qué quieres vigilar y te proponemos el equipo y el montaje.</p></div></section>
  <section class="section" style="padding-bottom:20px"><div class="shell"><div class="sec-head rv"><span class="eyebrow">Para cada espacio</span><h2>¿Dónde vas a instalar?</h2></div><div class="cards3">${ESPACIOS.map((e, i) => `<div class="info-card rv" style="--i:${i}"><span class="ci">${icon(e.icon === 'house' ? 'home' : e.icon === 'shop' ? 'shop' : 'box')}</span><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p></div>`).join('')}</div></div></section>
  ${clockHTML()}
  ${packsHTML()}
  ${plannerHTML()}
  <section class="section"><div class="shell"><div class="sec-head rv"><span class="eyebrow">Antes de elegir</span><h2>Tres cosas que conviene revisar</h2></div><div class="cards3">${FICHAS_SEGURIDAD.map(([t, d], i) => `<div class="info-card rv" style="--i:${i}"><span class="ci">${icon(['net', 'night', 'eye'][i])}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div></div></section>
  <section class="section" style="padding-top:0"><div class="shell"><div class="sec-head row rv"><div><span class="eyebrow">En catálogo</span><h2 style="margin-top:14px">Cámaras y accesorios</h2></div><a class="btn ghost" href="#/catalogo?g=seguridad">Ver todas ${icon('arrow', 'arrow')}</a></div><div class="grid-products">${cams.map((p, i) => card(p, i)).join('')}</div></div></section>
  <section class="section" style="padding-top:0"><div class="shell"><div class="cta-band rv"><div><h2>¿Cuántas cámaras necesitas?</h2><p>Te ayudamos a definirlo según tu espacio, sin compromiso.</p></div><div class="acts"><a class="btn white" href="#/cotizar">Pedir asesoría ${icon('arrow', 'arrow')}</a></div></div></div></section>`;
}

;
const SORTS = { rel: 'Destacados', 'price-asc': 'Precio: menor a mayor', 'price-desc': 'Precio: mayor a menor', name: 'Nombre A–Z', stock: 'Mayor stock' };
const PAGE = 24;
const hdr = (title, crumbs, lead = '') => `<section class="page-hero"><div class="shell"><nav class="crumbs" aria-label="Ruta"><a href="#/">Inicio</a>${crumbs.map(c => `<i>/</i>${c[1] ? `<a href="${c[1]}">${esc(c[0])}</a>` : `<span>${esc(c[0])}</span>`}`).join('')}</nav><h1>${title}</h1>${lead ? `<p class="lead" style="color:var(--on-dark-muted)">${lead}</p>` : ''}</div></section>`;

const CS = { q: '', g: '', b: '', s: 'rel', stock: false, min: '', max: '', v: 'grid', n: PAGE };
function parseCatalog(q) {
  Object.assign(CS, { q: q.get('q') || '', g: q.get('g') || '', b: q.get('b') || '', s: SORTS[q.get('s')] ? q.get('s') : 'rel', stock: q.get('stock') === '1', min: q.get('min') || '', max: q.get('max') || '', v: q.get('v') === 'list' ? 'list' : store.get('view', 'grid'), n: PAGE });
}
function filterProds(skip) {
  const coincide = matcher(CS.q);
  const min = +CS.min || 0, max = +CS.max || Infinity;
  return PRODS.filter(p => coincide(p) && (skip === 'g' || !CS.g || p.group === CS.g) && (skip === 'b' || !CS.b || p.brand === CS.b) && (!CS.stock || p.stock > 0) && (p.price >= min || p.ask) && (p.price <= max || p.ask));
}
function sortProds(a) {
  const r = [...a];
  const by = { 'price-asc': (x, y) => x.price - y.price, 'price-desc': (x, y) => y.price - x.price, name: (x, y) => x.name.localeCompare(y.name, 'es-CL'), stock: (x, y) => y.stock - x.stock, rel: (x, y) => (y.photo - x.photo) || (GROUP_ORDER.indexOf(x.group) - GROUP_ORDER.indexOf(y.group)) || x.name.localeCompare(y.name, 'es-CL') };
  return r.sort(by[CS.s]);
}
function catalogHTML() {
  const gOpts = GROUP_ORDER.map(g => ({ g }));
  return `${hdr('Ferretería <span class="grad-text">eléctrica</span>', [['Catálogo']], 'Precio y stock a la vista. Filtra por categoría, marca o disponibilidad.')}
  <div class="shell pad" id="buscar"><div class="toolbar">
    <div class="search" role="search">${icon('search')}<input id="q" class="input" type="search" placeholder="Busca por nombre, marca o código…" value="${esc(CS.q)}" aria-label="Buscar en el catálogo" autocomplete="off"></div>
    <label class="sr-only" for="sort">Ordenar</label><select id="sort" class="input" style="width:auto">${Object.entries(SORTS).map(([k, v]) => `<option value="${k}" ${CS.s === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
    <div class="seg-mini" role="group" aria-label="Vista"><button type="button" data-view="grid" aria-pressed="${CS.v === 'grid'}" aria-label="Cuadrícula">${icon('grid')}</button><button type="button" data-view="list" aria-pressed="${CS.v === 'list'}" aria-label="Lista">${icon('list')}</button></div>
    <button class="btn ghost sm filter-btn" type="button" id="open-f" aria-label="Filtros">${icon('filter')}<span>Filtros</span></button></div>
  <div class="quick-cats" id="quick" role="group" aria-label="Categorías"></div>
  <div class="cat-layout"><aside class="filters" id="filters" aria-label="Filtros">
    <div style="display:flex;justify-content:space-between;align-items:center"><strong style="font:800 20px var(--font-display)">Filtros</strong><button class="btn ghost sm" type="button" id="clear-f">Limpiar</button></div>
    <div><h3>Categoría</h3><div class="f-list" id="f-g"></div></div>
    <div><h3>Marca</h3><div class="f-list" id="f-b"></div></div>
    <div><h3>Precio (CLP)</h3><div class="price-row"><input id="pmin" class="input" inputmode="numeric" placeholder="Mín." value="${esc(CS.min)}" aria-label="Precio mínimo"><input id="pmax" class="input" inputmode="numeric" placeholder="Máx." value="${esc(CS.max)}" aria-label="Precio máximo"></div></div>
    <label class="f-switch">Solo con stock<input id="f-stock" type="checkbox" ${CS.stock ? 'checked' : ''}></label>
    <button class="btn block" type="button" id="apply-f" style="display:none">Ver resultados</button>
  </aside><div><div class="result-meta"><span id="count"></span><div class="active-chips" id="chips"></div></div><div id="results"></div></div></div></div>`;
}
function bindCatalog(root) {
  const $r = id => $(id, root);
  const grid = $r('#results'), count = $r('#count'), chips = $r('#chips');
  const sync = () => {
    const p = new URLSearchParams();
    if (CS.q) p.set('q', CS.q); if (CS.g) p.set('g', CS.g); if (CS.b) p.set('b', CS.b); if (CS.s !== 'rel') p.set('s', CS.s); if (CS.stock) p.set('stock', '1'); if (CS.min) p.set('min', CS.min); if (CS.max) p.set('max', CS.max); if (CS.v === 'list') p.set('v', 'list');
    history.replaceState(null, '', '#/catalogo' + (p.toString() ? '?' + p : ''));
  };
  const facets = () => {
    const gc = filterProds('g').reduce((m, p) => (m[p.group] = (m[p.group] || 0) + 1, m), {});
    const bc = filterProds('b').reduce((m, p) => p.brand ? (m[p.brand] = (m[p.brand] || 0) + 1, m) : m, {});
    $r('#f-g').innerHTML = `<button class="f-opt" type="button" data-g="" aria-pressed="${!CS.g}">Todas<em>${Object.values(gc).reduce((a, b) => a + b, 0)}</em></button>` + GROUP_ORDER.map(g => `<button class="f-opt" type="button" data-g="${g}" aria-pressed="${CS.g === g}">${esc(CATEGORIAS[g])}<em>${gc[g] || 0}</em></button>`).join('');
    $r('#quick').innerHTML = ['', ...GROUP_ORDER].filter(g => !g || gc[g] || CS.g === g).map(g => `<button type="button" data-g="${g}" aria-pressed="${CS.g === g}">${g ? icon(GROUP_ICON[g]) + esc(CATEGORIAS[g]) : 'Todas'}</button>`).join('');
    const on = $r('#quick [aria-pressed="true"]'); if (on) on.parentElement.scrollLeft = on.offsetLeft - on.parentElement.offsetLeft - 16;
    $r('#f-b').innerHTML = `<button class="f-opt" type="button" data-b="" aria-pressed="${!CS.b}">Todas</button>` + BRAND_COUNT.map(([b]) => `<button class="f-opt" type="button" data-b="${esc(b)}" aria-pressed="${CS.b === b}">${esc(b)}<em>${bc[b] || 0}</em></button>`).join('');
  };
  const paint = (keepN) => {
    if (!keepN) CS.n = PAGE;
    const all = sortProds(filterProds()), shown = all.slice(0, CS.n);
    count.innerHTML = `<b>${all.length}</b> producto${all.length !== 1 ? 's' : ''}`;
    const ch = [];
    if (CS.q) ch.push(['q', `“${CS.q}”`]); if (CS.g) ch.push(['g', CATEGORIAS[CS.g]]); if (CS.b) ch.push(['b', CS.b]); if (CS.stock) ch.push(['stock', 'Con stock']); if (CS.min || CS.max) ch.push(['price', `${CS.min ? CLP(+CS.min) : '$0'} – ${CS.max ? CLP(+CS.max) : '∞'}`]);
    chips.innerHTML = ch.map(([k, t]) => `<span class="achip">${esc(t)}<button type="button" data-rmf="${k}" aria-label="Quitar filtro ${esc(t)}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></span>`).join('');
    grid.innerHTML = all.length ? `<div class="grid-products ${CS.v}">${shown.map((p, i) => card(p, i)).join('')}</div>${all.length > shown.length ? `<div class="more"><button class="btn ghost" type="button" id="more">Mostrar más (${all.length - shown.length})</button></div>` : ''}`
      : `<div class="empty">${icon('search')}<h3>No encontramos productos</h3><p>Prueba con otras palabras o quita algún filtro.</p><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn sm" type="button" id="reset-f">Limpiar filtros</button><a class="btn ghost sm" href="#/cotizar">Pedir asesoría</a></div></div>`;
    facets(); sync(); reveal(grid);
  };
  const reset = () => { Object.assign(CS, { q: '', g: '', b: '', s: 'rel', stock: false, min: '', max: '' }); $r('#q').value = ''; $r('#sort').value = 'rel'; $r('#pmin').value = ''; $r('#pmax').value = ''; $r('#f-stock').checked = false; paint(); };
  let t; $r('#q').addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => { CS.q = e.target.value; paint(); }, 160); });
  $r('#sort').addEventListener('change', e => { CS.s = e.target.value; paint(); });
  $r('#f-stock').addEventListener('change', e => { CS.stock = e.target.checked; paint(); });
  ['#pmin', '#pmax'].forEach(id => $r(id).addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => { CS[id === '#pmin' ? 'min' : 'max'] = e.target.value.replace(/\D/g, ''); paint(); }, 280); }));
  $r('#clear-f').addEventListener('click', reset);
  const fEl = $r('#filters');
  $r('#open-f').addEventListener('click', () => { fEl.classList.add('on'); scrim.classList.add('on'); $r('#apply-f').style.display = ''; });
  $r('#apply-f').addEventListener('click', closeAll);
  $r('#buscar').addEventListener('click', e => {
    const g = e.target.closest('[data-g]'), b = e.target.closest('[data-b]'), v = e.target.closest('[data-view]'), rf = e.target.closest('[data-rmf]');
    if (g) { CS.g = g.dataset.g; paint(); }
    else if (b) { CS.b = b.dataset.b; paint(); }
    else if (v) { CS.v = v.dataset.view; store.set('view', CS.v); $$('[data-view]', root).forEach(x => x.setAttribute('aria-pressed', x === v)); paint(true); }
    else if (rf) { const k = rf.dataset.rmf; if (k === 'price') { CS.min = CS.max = ''; $r('#pmin').value = $r('#pmax').value = ''; } else if (k === 'stock') { CS.stock = false; $r('#f-stock').checked = false; } else { CS[k] = ''; if (k === 'q') $r('#q').value = ''; } paint(); }
    else if (e.target.closest('#more')) { CS.n += PAGE; paint(true); }
    else if (e.target.closest('#reset-f')) reset();
  });
  paint();
  if (location.hash.includes('focus')) $r('#q').focus();
}

function productHTML(sku) {
  const p = BY_SKU.get(sku); if (!p) return notFoundHTML();
  const st = stockState(p);
  const rel = PRODS.filter(x => x.group === p.group && x.sku !== p.sku && canBuy(x)).sort((a, b) => (b.photo - a.photo)).slice(0, 8);
  const src = p.source ? `<p class="src">Fuente de referencia: <a href="${esc(p.source[1])}" target="_blank" rel="noopener noreferrer">${esc(p.source[0])}</a></p>` : '';
  const photoSrc = FOTOS[p.sku] ? `<p class="src">Foto del producto. Fuente: <a href="${esc(FOTOS[p.sku])}" target="_blank" rel="noopener noreferrer">ver origen</a></p>` : '';
  const rows = [['Código (SKU)', p.sku], ['Categoría', p.cat], p.brand && ['Marca', p.brand], ['Presentación', p.unit || 'unidad'], ['Disponibilidad', stockText(p)]].filter(Boolean);
  return `${hdr(esc(p.name), [['Catálogo', '#/catalogo'], [p.cat, `#/catalogo?g=${p.group}`]])}
  <div class="shell pad"><div class="pdp">
    <div><div class="pgal-main" id="gal">${p.photo ? productImg(p, 720) : art(p)}${p.serie ? `<span class="ref">Foto referencial (${esc(p.serie)}): la marca, medida o color pueden diferir del producto.</span>` : p.photo ? '' : '<span class="ref">Ilustración referencial: aún no tenemos la foto de este producto.</span>'}</div></div>
    <div class="p-info" data-qtywrap>
      <div class="p-meta">${p.brand ? `<span class="badge" style="background:var(--surface-2);box-shadow:none">${esc(p.brand)}</span>` : ''}<span>SKU ${esc(p.sku)}</span><i class="dot"></i><a href="#/catalogo?g=${p.group}" style="color:var(--blue);font-weight:600">${esc(p.cat)}</a></div>
      <div class="p-price">${p.ask || !p.price ? '<b>Consultar</b><span>precio según modelo</span>' : `<b>${CLP(p.price)}</b><span>+ IVA${porUnidad(p.unit)}</span><span class="con-iva">${CLP(CON_IVA(p.price))} con IVA</span>`}</div>
      <div class="stock ${st}"><i></i>${stockText(p)}</div>${p.stock > 0 ? `<div class="meter ${st === 'low' ? 'low' : ''}"><span style="--w:${Math.min(100, p.stock * 4)}%"></span></div>` : ''}
      <p class="p-desc">${esc(p.desc)}</p>
      ${isCam(p) ? installOfferHTML(1, `#/cotizar?inst=${encodeURIComponent(p.sku)}`) : ''}
      ${p.needsModel ? `<div class="notice">${icon('warn')}<span><b>Confirma el modelo.</b> Antes de comprar, verifica que este producto sea compatible con tu instalación. Si tienes dudas, te asesoramos.</span></div>` : ''}
      ${canBuy(p) ? `<div class="buy"><div class="qty" role="group" aria-label="Cantidad"><button type="button" id="qm" aria-label="Menos">−</button><output id="qv">1</output><button type="button" id="qp" aria-label="Más">+</button></div><button class="btn" style="flex:1" type="button" data-add="${esc(p.sku)}">${icon('cart')} Agregar al carrito</button></div>`
        : `<div class="buy"><a class="btn" style="flex:1" href="#/cotizar?sku=${encodeURIComponent(p.sku)}">${icon('mail')} ${p.stock <= 0 ? 'Consultar disponibilidad' : 'Consultar precio'}</a></div>`}
      <a class="btn ghost sm" style="align-self:flex-start" href="#/cotizar?sku=${encodeURIComponent(p.sku)}">¿Dudas? Pregúntanos por este producto</a>
      <button class="btn ghost sm" style="align-self:flex-start" type="button" data-share>${icon('copy')} Copiar enlace del producto</button>${favBtn(p, 'fav fav-inline')}
      <div class="perks"><div class="perk">${icon('pin')}Retiro en Batuco</div><div class="perk">${icon('truck')}Despacho a regiones y comunas</div><div class="perk">${icon('shield')}Garantía legal</div></div>
      <table class="specs"><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>
      ${photoSrc}${src}
    </div></div>
    ${rel.length ? `<div style="margin-top:clamp(40px,6vw,80px)"><div class="sec-head"><h2 style="font-size:clamp(24px,3vw,34px)">También te puede servir</h2></div><div class="grid-products">${rel.slice(0, 4).map((x, i) => card(x, i)).join('')}</div></div>` : ''}${recentHTML(p.sku)}</div>`;
}
function bindProduct(root, sku) {
  const p = BY_SKU.get(sku); if (!p) return;
  const qv = $('#qv', root); if (qv) {
    $('#qm', root).addEventListener('click', () => { qv.textContent = Math.max(1, +qv.textContent - 1); });
    $('#qp', root).addEventListener('click', () => { qv.textContent = Math.min(p.stock, +qv.textContent + 1); });
  }
  $('[data-share]', root).addEventListener('click', () => copyText(location.href).then(ok => toast(ok ? 'Enlace copiado' : 'No se pudo copiar')));
  const gal = $('#gal', root);
  if (gal && p.photo && matchMedia('(hover:hover)').matches) {
    gal.addEventListener('pointermove', e => { const r = gal.getBoundingClientRect(); gal.style.setProperty('--zx', ((e.clientX - r.left) / r.width * 100) + '%'); gal.style.setProperty('--zy', ((e.clientY - r.top) / r.height * 100) + '%'); });
    gal.addEventListener('pointerenter', () => gal.classList.add('zoom')); gal.addEventListener('pointerleave', () => gal.classList.remove('zoom'));
  }
  document.title = `${p.name} · Cyber Chile Electric`;
  const ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.id = 'ld'; ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: p.name, sku: p.sku, ...(p.brand && { brand: { '@type': 'Brand', name: p.brand } }), description: p.desc, ...(p.price && !p.ask && { offers: { '@type': 'Offer', priceCurrency: 'CLP', price: p.price, availability: p.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock' } }) });
  $('#ld')?.remove(); document.head.append(ld);
}

const ORDER = Object.assign({ nombre: '', correo: '', telefono: '', entrega: 'retiro', comuna: '', region: '', nota: '' }, store.get('order', {}));
function orderText(o) {
  const lines = Cart.items.map(i => { const p = BY_SKU.get(i.sku); return `• ${i.qty} × ${p.name} (SKU ${p.sku}) — ${CLP(p.price * i.qty)}`; });
  return `Pedido para Cyber Chile Electric\n\n${lines.join('\n')}\n\nNeto: ${CLP(Cart.total())}${discount() ? `\nDescuento primera compra ${OFERTA.porciento}% (vence ${offerUntil()}): -${CLP(discount())}` : ''}\nIVA 19%: ${CLP(IVA(neto()))}\nTotal: ${CLP(CON_IVA(neto()))} (sin despacho)\nEntrega: ${o.entrega === 'retiro' ? 'Retiro en Batuco' : `Despacho a ${o.comuna}${o.region ? ', ' + o.region : ''}`}\n\nNombre: ${o.nombre}\nCorreo: ${o.correo || '—'}\nTeléfono: ${o.telefono || '—'}${o.nota ? `\nNota: ${o.nota}` : ''}`;
}
function sendButtons(text, subject) {
  const wa = waLink(text), mail = CT.correo ? `mailto:${CT.correo}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}` : '';
  return `<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn" type="button" data-copy="#sumtxt">${icon('copy')} Copiar resumen</button>${wa ? `<a class="btn amber" href="${wa}" target="_blank" rel="noopener noreferrer">${icon('wa')} Enviar por WhatsApp</a>` : ''}${mail ? `<a class="btn ghost" href="${mail}">${icon('mail')} Enviar por correo</a>` : ''}</div>${wa || mail ? '' : `<p class="src" style="max-width:52ch">Aún no hay un canal de recepción conectado, así que nada se envía solo. Copia el resumen y envíalo a la tienda.</p>`}`;
}
const sumRows = () => `<div class="sum-row"><span>Neto</span><span>${CLP(Cart.total())}</span></div>${discount() ? `<div class="sum-row off"><span>Descuento primera compra (${OFERTA.porciento}%)</span><span>-${CLP(discount())}</span></div>` : ''}<div class="sum-row"><span>IVA 19%</span><span>${CLP(IVA(neto()))}</span></div><div class="sum-row"><span>Despacho</span><span>Se informa antes de pagar</span></div><div class="sum-row total"><span>Total con IVA</span><span>${CLP(CON_IVA(neto()))}</span></div>`;

function faltaContacto(d) {
  const correo = d.correo.trim();
  if (!d.nombre.trim()) return ['nombre', 'Escribe tu nombre.'];
  if (correo && !/^\S+@\S+\.\S+$/.test(correo)) return ['correo', 'Revisa tu correo.'];
  if (!correo && d.telefono.replace(/\D/g, '').length < 8) return ['telefono', 'Déjanos un teléfono (8 números o más) o un correo.'];
  return null;
}
function marcarError(f, err, campo, msg) {
  $$('[aria-invalid]', f).forEach(x => x.removeAttribute('aria-invalid'));
  err.textContent = msg; err.hidden = !msg;
  if (msg) { const el = f.elements[campo]; el.setAttribute('aria-invalid', 'true'); el.focus(); }
  return !!msg;
}

function printQuote() {
  if (!Cart.items.length) return;
  let el = $('#print-sheet');
  if (!el) { el = document.createElement('div'); el.id = 'print-sheet'; document.body.append(el); }
  const form = $('#order');
  const o = form ? Object.fromEntries(new FormData(form)) : ORDER;
  const rows = Cart.items.map((i, n) => { const p = BY_SKU.get(i.sku); return `<tr><td>${n + 1}</td><td>${esc(p.name)}<small>SKU ${esc(p.sku)}</small></td><td>${i.qty}</td><td>${CLP(p.price)}</td><td>${CLP(p.price * i.qty)}</td></tr>`; }).join('');
  const who = [o.nombre, o.telefono, o.correo].filter(Boolean).join(' · ');
  const shop = [CT.direccion || 'Batuco, Lampa', CT.telefono, CT.correo, CT.rut && 'RUT ' + CT.rut].filter(Boolean).join(' · ');
  el.innerHTML = `<div class="ps-head"><img src="${$('.brand .emblem').src}" alt=""><img class="n" src="${$('.brand .name').src}" alt="Cyber Chile Electric"><span>Cotización referencial<br>${new Date().toLocaleDateString('es-CL', { timeZone: 'America/Santiago' })}</span></div>
    <p>${esc(shop)}</p>${who ? `<p><b>Cliente:</b> ${esc(who)}</p>` : ''}
    <table><thead><tr><th>N.º</th><th>Producto</th><th>Cant.</th><th>Unitario neto</th><th>Total neto</th></tr></thead><tbody>${rows}</tbody></table>
    <table class="ps-tot"><tbody><tr><td>Neto</td><td>${CLP(Cart.total())}</td></tr>${discount() ? `<tr><td>Descuento primera compra ${OFERTA.porciento}%</td><td>-${CLP(discount())}</td></tr>` : ''}<tr><td>IVA 19%</td><td>${CLP(IVA(neto()))}</td></tr><tr><td><b>Total</b></td><td><b>${CLP(CON_IVA(neto()))}</b></td></tr></tbody></table>
    <p class="ps-note">Precios y disponibilidad sujetos a confirmación de la tienda. No incluye despacho ni instalación. Este documento no es boleta ni factura.</p>`;
  Promise.all($$('img', el).map(im => im.decode().catch(() => {}))).then(() => window.print());
}

function recentHTML(sku) {
  const list = store.get('seen', []), prev = (Array.isArray(list) ? list : []).filter(s => s !== sku && BY_SKU.has(s));
  store.set('seen', [sku, ...prev].slice(0, 12));
  return prev.length ? `<div style="margin-top:clamp(40px,6vw,80px)"><div class="sec-head"><h2 style="font-size:clamp(24px,3vw,34px)">Vistos recientemente</h2></div><div class="grid-products">${prev.slice(0, 4).map((s, i) => card(BY_SKU.get(s), i)).join('')}</div></div>` : '';
}

function cartHTML() {
  if (!Cart.items.length) return `${hdr('Tu carrito', [['Carrito']])}<div class="shell pad"><div class="empty">${icon('cart')}<h3>Tu carrito está vacío</h3><p>Agrega productos desde el catálogo.</p><a class="btn" href="#/catalogo">Ir al catálogo</a></div></div>`;
  const o = ORDER;
  return `${hdr('Confirmar pedido', [['Carrito']], 'Revisa tus productos y deja tus datos para coordinar la entrega.')}
  <div class="shell pad"><div class="checkout"><div style="display:grid;gap:22px">
    <div class="card"><h2>Productos (${Cart.count()})</h2><div id="clines">${Cart.items.map(lineHTML).join('')}</div></div>
    <form class="card" id="order" novalidate><h2>Tus datos</h2><div class="form-grid">
      <div class="field"><label for="o-n">Nombre y apellido</label><input class="input" id="o-n" name="nombre" autocomplete="name" required value="${esc(o.nombre)}"></div>
      <div class="field"><label for="o-t">Teléfono o WhatsApp</label><input class="input" id="o-t" name="telefono" type="tel" autocomplete="tel" value="${esc(o.telefono)}"></div>
      <div class="field full"><label for="o-c">Correo <small>(si no dejas teléfono)</small></label><input class="input" id="o-c" name="correo" type="email" autocomplete="email" value="${esc(o.correo)}"></div>
      <div class="field full"><span class="l" style="font-weight:600;font-size:14px">¿Cómo quieres recibirlo?</span><div class="choice">
        <label><input type="radio" name="entrega" value="retiro" ${o.entrega === 'retiro' ? 'checked' : ''}><span><b>Retiro en Batuco</b><small>Coordinamos día y horario contigo.</small></span></label>
        <label><input type="radio" name="entrega" value="despacho" ${o.entrega === 'despacho' ? 'checked' : ''}><span><b>Despacho</b><small>Costo y plazo se informan antes de pagar.</small></span></label></div></div>
      <div class="field" data-desp ${o.entrega === 'retiro' ? 'hidden' : ''}><label for="o-co">Comuna</label><input class="input" id="o-co" name="comuna" autocomplete="address-level2" value="${esc(o.comuna)}"></div>
      <div class="field" data-desp ${o.entrega === 'retiro' ? 'hidden' : ''}><label for="o-r">Región</label><input class="input" id="o-r" name="region" autocomplete="address-level1" value="${esc(o.region)}"></div>
      <div class="field full"><label for="o-no">Nota <small>(opcional)</small></label><textarea class="input" id="o-no" name="nota">${esc(o.nota)}</textarea></div></div>
      <p class="src" id="o-err" role="alert" style="color:var(--red);margin-top:12px" hidden></p>
      <button class="btn block" type="submit" style="margin-top:20px">Preparar pedido ${icon('arrow', 'arrow')}</button></form></div>
    <aside class="card sticky"><h2>Resumen</h2><div id="sumbox">${sumRows()}${offerNoteHTML()}${cartInstallHTML()}</div>
      <button class="btn ghost sm block" type="button" data-print style="margin-top:14px">${icon('download')} Imprimir o guardar PDF</button>
      <button class="btn ghost sm block" type="button" data-share-cart style="margin-top:10px">${icon('copy')} Copiar enlace de este carrito</button><p class="src" style="margin-top:14px">En esta etapa el pedido se coordina con la tienda; no se cobra nada en el sitio.</p><button class="btn ghost sm block" type="button" id="empty-cart" style="margin-top:14px">Vaciar carrito</button></aside></div></div>`;
}
function bindCart(root) {
  const f = $('#order', root); if (!f) return () => {};
  const refresh = () => { if (!Cart.items.length) { render(); return; } $('#clines', root).innerHTML = Cart.items.map(lineHTML).join(''); $('#sumbox', root).innerHTML = sumRows() + offerNoteHTML() + cartInstallHTML(); };
  Cart.subs.add(refresh);
  $('[data-print]', root).addEventListener('click', printQuote);
  $('#empty-cart', root).addEventListener('click', () => { Cart.clear(); });
  f.addEventListener('change', e => { if (e.target.name === 'entrega') $$('[data-desp]', f).forEach(x => x.hidden = e.target.value === 'retiro'); });
  f.addEventListener('submit', e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(f)); Object.assign(ORDER, d); store.set('order', ORDER);
    const [campo, bad] = faltaContacto(d) || (d.entrega === 'despacho' && !d.comuna.trim() ? ['comuna', 'Indica la comuna de despacho.'] : ['', '']);
    if (marcarError(f, $('#o-err', f), campo, bad)) return;
    const text = orderText(d);
    $('#vista').innerHTML = `${hdr('Pedido listo', [['Carrito', '#/carrito'], ['Resumen']])}<div class="shell pad"><div class="card ok-box"><span class="tick"><svg viewBox="0 0 24 24"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg></span><h2 style="margin:0">Tu pedido está listo para enviar</h2><p class="lead">Revisa el resumen y envíalo a la tienda para confirmar disponibilidad, despacho y forma de pago.</p><pre class="summary" id="sumtxt">${esc(text)}</pre>${sendButtons(text, 'Pedido Cyber Chile Electric')}<a class="btn ghost sm" href="#/catalogo">Seguir comprando</a></div></div>`;
    scrollTo({ top: 0, behavior: 'smooth' });
  });
  return () => Cart.subs.delete(refresh);
}

function quoteHTML(q) {
  const sku = q.get('sku'), p = sku && BY_SKU.get(sku);
  const plan = q.get('plan') ? store.get('plan', '') : '';
  const pk = PACKS.find(k => k.id === q.get('pack'));
  const inst = q.get('inst');
  const cams = inst === 'carrito' ? Cart.items.map(x => BY_SKU.get(x.sku)).filter(isCam) : [BY_SKU.get(inst)].filter(isCam);
  const pre = cams.length ? `Hola, quiero instalar: ${cams.map(c => `${c.name} (SKU ${c.sku})`).join(', ')}.` : pk ? `Hola, quiero el pack "${pk.nombre}" con instalación (desde ${CLP(packNet(pk) + installFor(packCams(pk)))} + IVA).` : p ? `Hola, quiero consultar por: ${p.name} (SKU ${p.sku}).` : plan ? `${plan}\n\nQuiero que me ayuden a ajustar este plan a mi espacio.` : '';
  return `${hdr('Pide tu <span class="grad-text">asesoría</span>', [['Asesoría']], 'Cuéntanos qué necesitas y te respondemos con una propuesta clara.')}
  <div class="shell pad">${pre ? '<button class="btn block jump" type="button" data-jump>Completar mis datos ↓</button>' : ''}<div class="contact-grid"><div style="display:grid;gap:22px;align-content:start">${installHTML()}<div class="card"><h2>Qué conviene contarnos</h2>
    ${[['Dónde es', 'Comuna y tipo de recinto: casa, local o bodega.'], ['Qué quieres ver o hacer', 'Accesos, patio, caja, bodega… o el trabajo eléctrico que necesitas.'], ['Qué ya tienes', 'Equipos, grabador o cableado existentes.']].map(([t, d]) => `<div class="cfact">${icon('check')}<div><b>${t}</b><span>${d}</span></div></div>`).join('')}</div></div>
    <form class="card" id="quote" novalidate><div class="form-grid">
      <div class="field"><label for="q-n">Nombre</label><input class="input" id="q-n" name="nombre" autocomplete="name" required value="${esc(ORDER.nombre)}"></div>
      <div class="field"><label for="q-t">Teléfono o WhatsApp</label><input class="input" id="q-t" name="telefono" type="tel" autocomplete="tel" value="${esc(ORDER.telefono)}"></div>
      <div class="field"><label for="q-c">Correo <small>(si no dejas teléfono)</small></label><input class="input" id="q-c" name="correo" type="email" autocomplete="email" value="${esc(ORDER.correo)}"></div>
      <div class="field"><label for="q-co">Comuna</label><input class="input" id="q-co" name="comuna" autocomplete="address-level2" placeholder="Batuco, Lampa…" value="${esc(ORDER.comuna)}"></div>
      <div class="field full"><label for="q-e">Tipo de proyecto</label><select class="input" id="q-e" name="tipo"><option>Cámaras e instalación</option><option>Materiales eléctricos</option><option>Ambas cosas</option><option>Otra consulta</option></select></div>
      <div class="field full"><label for="q-m">Cuéntanos tu necesidad</label><textarea class="input" id="q-m" name="mensaje" rows="6" required>${esc(pre)}</textarea></div></div>
      <p class="src" id="q-err" role="alert" style="color:var(--red);margin-top:12px" hidden></p>
      <button class="btn block" type="submit" style="margin-top:20px">Preparar mi consulta ${icon('arrow', 'arrow')}</button></form></div></div>`;
}
function bindQuote(root) {
  const f = $('#quote', root); if (!f) return;
  if (!f.mensaje.value && !new URLSearchParams(location.hash.split('?')[1] || '').get('plan')) f.tipo.value = 'Cámaras e instalación';
  const irAlForm = () => { f.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); (!f.nombre.value ? f.nombre : !f.telefono.value && !f.correo.value ? f.telefono : f.mensaje).focus({ preventScroll: true }); };
  $('[data-jump]', root)?.addEventListener('click', irAlForm);
  let anotado = '';
  $$('[data-plan]', root).forEach(b => b.addEventListener('click', () => {
    const [n, v] = INSTALACION.find(x => x[0] === +b.dataset.plan);
    const linea = `Quiero instalar ${n === 1 ? '1 cámara' : `hasta ${n} cámaras`} (mano de obra desde ${CLP(v)} + IVA).`;
    const actual = f.mensaje.value;
    f.mensaje.value = anotado && actual.includes(anotado) ? actual.replace(anotado, linea) : actual.trim() ? `${actual.trim()}\n${linea}` : linea;
    anotado = linea; f.tipo.value = 'Cámaras e instalación';
    $$('[data-plan]', root).forEach(x => x.setAttribute('aria-pressed', x === b));
    irAlForm();
  }));
  f.addEventListener('submit', e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(f)); const err = $('#q-err', f);
    const [campo, bad] = faltaContacto(d) || (d.mensaje.trim().length < 8 ? ['mensaje', 'Cuéntanos un poco más.'] : ['', '']);
    if (marcarError(f, err, campo, bad)) return;
    Object.assign(ORDER, { nombre: d.nombre, correo: d.correo, telefono: d.telefono, comuna: d.comuna }); store.set('order', ORDER);
    const text = `Consulta para Cyber Chile Electric\nProyecto: ${d.tipo}\n\n${d.mensaje}\n\nNombre: ${d.nombre}\nCorreo: ${d.correo || '—'}\nTeléfono: ${d.telefono || '—'}\nComuna: ${d.comuna || '—'}`;
    $('#vista').innerHTML = `${hdr('Mensaje listo', [['Asesoría', '#/cotizar'], ['Resumen']])}<div class="shell pad"><div class="card ok-box"><span class="tick"><svg viewBox="0 0 24 24"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg></span><h2 style="margin:0">Tu consulta está lista</h2><p class="lead">Envíala a la tienda para recibir tu propuesta.</p><pre class="summary" id="sumtxt">${esc(text)}</pre>${sendButtons(text, 'Consulta Cyber Chile Electric')}<a class="btn ghost sm" href="#/">Volver al inicio</a></div></div>`;
    scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function aboutHTML() {
  return `${hdr('Quiénes <span class="grad-text">somos</span>', [['Quiénes somos']], 'Ferretería eléctrica e instalación de cámaras en Batuco, Lampa.')}
  <section class="section"><div class="shell about-grid"><div class="rv"><span class="eyebrow">Cyber Chile Electric</span><h2 style="font-size:clamp(28px,3.8vw,44px);margin:14px 0 16px">Cerca de ti, con lo que necesitas.</h2><div class="prose"><p>Somos una ferretería eléctrica en Batuco, comuna de Lampa. Vendemos protecciones, cables, placas, herramientas y materiales, y además asesoramos e instalamos cámaras de seguridad para casas, comercios y bodegas.</p><p>Creemos que comprar bien parte por ver el precio, el stock y la referencia exacta. Por eso mostramos todo con claridad y te ayudamos a elegir cuando hay dudas.</p></div><div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px"><a class="btn" href="#/catalogo">Ver catálogo ${icon('arrow', 'arrow')}</a><a class="btn ghost" href="#/contacto">Contacto</a></div></div>
    <div class="photo rv right" style="--i:2"><img data-parallax src="${asset('taller-editorial-1200.webp')}" alt="Mesa de trabajo con protecciones eléctricas, cable azul y cámaras de seguridad" loading="lazy" decoding="async"></div></div></section>
  <section class="section" style="padding-top:0"><div class="shell"><div class="cards3">${[['box', 'Stock y precio a la vista', 'Cada ficha muestra precio, unidades disponibles y la referencia del producto.'], ['tool', 'Asesoría para elegir', 'Si no sabes qué modelo o cuántas unidades necesitas, te orientamos.'], ['cam', 'Instalación de cámaras', 'Definimos puntos, equipos y cableado, y dejamos todo funcionando.']].map(([i, t, d], k) => `<div class="info-card rv" style="--i:${k}"><span class="ci">${icon(i)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>`;
}
function contactHTML() {
  const f = [['pin', 'Dirección', CT.direccion || 'Batuco, Lampa · dirección exacta por confirmar'], ['clock', 'Horario', CT.horario || 'Por confirmar'], ['phone', 'Teléfono / WhatsApp', CT.telefono || 'Por confirmar'], ['mail', 'Correo', CT.correo || 'Por confirmar']];
  return `${hdr('Contacto y <span class="grad-text">ubicación</span>', [['Contacto']])}
  <div class="shell pad"><div class="contact-grid"><div class="card"><h2>Cómo encontrarnos</h2>${f.map(([i, t, v]) => `<div class="cfact">${icon(i)}<div><b>${t}</b><span>${esc(v)}</span></div></div>`).join('')}
    <a class="btn ghost block" style="margin-top:18px" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=Batuco+Lampa+Chile">${icon('pin')} Abrir en Google Maps</a></div>
    <div class="card" style="background:linear-gradient(135deg,var(--navy-800),#0c3a78);color:#fff;border:0"><h2 style="color:#fff">¿Prefieres que te asesoremos?</h2><p style="color:#cfe3fb;margin-bottom:22px">Déjanos tu necesidad y te respondemos con una propuesta.</p><a class="btn white" href="#/cotizar">Pedir asesoría ${icon('arrow', 'arrow')}</a></div></div></div>`;
}
function faqPage() { return `${hdr('Preguntas <span class="grad-text">frecuentes</span>', [['Preguntas']])}<div class="shell pad">${faqHTML()}</div>`; }
const POL_KEYS = ['envios', 'cambios', 'terminos', 'privacidad'];
function policyHTML(key) {
  const m = (typeof MARCO_CHILE !== 'undefined' && MARCO_CHILE[key]) || POLITICAS[key]; if (!m) return notFoundHTML();
  const srcs = m.sources || (m.source ? [m.source] : []);
  const nav = POL_KEYS.map(k => { const t = ((typeof MARCO_CHILE !== 'undefined' && MARCO_CHILE[k]) || POLITICAS[k]).title; return `<a href="#/${k}" ${k === key ? 'aria-current="page"' : ''}>${esc(t)}</a>`; }).join('');
  return `${hdr(esc(m.title), [['Información', ''], [m.title]], esc(m.intro))}
  <div class="shell pad"><div class="policy"><nav aria-label="Información de compra">${nav}</nav><div>${m.sections.map(([t, d]) => `<section><h2>${esc(t)}</h2><p>${esc(d)}</p></section>`).join('')}
    ${m.pdf ? `<p style="margin-top:22px"><a class="btn ghost sm" href="${asset('legal/' + m.pdf)}" download="${esc(m.pdf)}">${icon('download')} Descargar borrador en PDF</a></p>` : ''}
    ${srcs.length ? `<p class="srcs">Fuentes: ${srcs.map(s => `<a href="${esc(s[1])}" target="_blank" rel="noopener noreferrer">${esc(s[0])}</a>`).join(' · ')}</p>` : ''}
    <p class="srcs">Borrador de referencia: el negocio debe validarlo antes de operar.</p></div></div></div>`;
}
function notFoundHTML() { return `<div class="shell notfound"><b>404</b><h1 style="font-size:clamp(26px,3.4vw,40px)">No encontramos esa página</h1><p class="lead">Puede que el enlace haya cambiado.</p><div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center"><a class="btn" href="#/">Ir al inicio</a><a class="btn ghost" href="#/catalogo">Ver catálogo</a></div></div>`; }

;
let cleanup = [];
const TITLES = { opiniones: 'Opiniones', compartido: 'Carrito compartido', favoritos: 'Mis favoritos', packs: 'Packs de cámaras', '': 'Cámaras y ferretería eléctrica', seguridad: 'Cámaras e instalación', catalogo: 'Ferretería eléctrica', carrito: 'Tu pedido', cotizar: 'Pide tu asesoría', nosotros: 'Quiénes somos', contacto: 'Contacto y ubicación', preguntas: 'Preguntas frecuentes', envios: 'Envíos y retiro', cambios: 'Cambios y devoluciones', terminos: 'Términos de compra', privacidad: 'Privacidad' };

function render() {
  const firstRender = !render.first;
  const raw = location.hash.slice(1);
  const [path, qs] = (raw || '/').split('?');
  const q = new URLSearchParams(qs || '');
  const seg = path.split('/').filter(Boolean);
  const name = seg[0] || '';
  const main = $('#vista');
  cleanup.forEach(f => f()); cleanup = [];
  $('#ld')?.remove();
  document.body.dataset.page = name || 'inicio';
  let html, after = () => {};
  switch (name) {
    case '': html = homeHTML(); after = r => { cleanup.push(startHero(r)); bindPlanner(r); bindRail(r); }; break;
    case 'seguridad': html = seguridadHTML(); after = r => bindPlanner(r); break;
    case 'catalogo': parseCatalog(q); html = catalogHTML(); after = r => bindCatalog(r); break;
    case 'producto': html = productHTML(unURI(seg[1] || '')); after = r => bindProduct(r, unURI(seg[1] || '')); break;
    case 'carrito': html = cartHTML(); after = r => cleanup.push(bindCart(r)); break;
    case 'cotizar': html = quoteHTML(q); after = r => bindQuote(r); break;
    case 'nosotros': html = aboutHTML(); break;
    case 'contacto': html = contactHTML(); break;
    case 'favoritos': html = favsPageHTML(); break;
    case 'packs': html = packsPageHTML(); break;
    case 'compartido': html = sharedHTML(q); after = r => bindShared(r, q); break;
    case 'opiniones': html = reviewsPageHTML(); after = r => bindReview(r); break;
    case 'preguntas': html = faqPage(); break;
    case 'envios': case 'cambios': case 'terminos': case 'privacidad': html = policyHTML(name); break;
    default: html = notFoundHTML();
  }
  main.innerHTML = html;
  const p = name === 'producto' ? BY_SKU.get(unURI(seg[1] || '')) : null;
  document.title = `${p ? p.name : (TITLES[name] ?? 'Página no encontrada')} · Cyber Chile Electric`;
  $$('.primary a').forEach(a => { const h = a.getAttribute('href').slice(2); a.toggleAttribute('aria-current', (h && name === h) || (h === 'catalogo' && name === 'producto')); if (a.hasAttribute('aria-current')) a.setAttribute('aria-current', 'page'); });
  splitAll(main); after(main); reveal(main); countUp(main);
  closeAll(); $('.offer-modal')?.close();
  render.first = true;
  if (!firstRender) { scrollTo({ top: 0, behavior: 'instant' }); main.parentElement.focus({ preventScroll: true }); }
  const ann = $('#anuncio'); if (ann) ann.textContent = document.title;
}
function bindRail(root) {
  const rail = $('#rail', root); if (!rail) return;
  $$('[data-rail]', root).forEach(b => b.addEventListener('click', () => rail.scrollBy({ left: +b.dataset.rail * (rail.clientWidth * .8), behavior: 'smooth' })));
}

const canVT = 'startViewTransition' in document && !reduceMotion;
function navigate() {
  if (canVT && render.first) {
    const root = document.documentElement; root.classList.add('vt');
    const vt = document.startViewTransition(() => { render(); });
    vt.ready.catch(() => {});
    vt.finished.catch(() => {}).finally(() => root.classList.remove('vt'));
  } else render();
}
function boot() {
  document.documentElement.classList.remove('no-js');
  initChrome(); mountDrawer(); mountPalette(); bindGlobal(); initPointerFx(); initScrollFx();
  addEventListener('hashchange', () => {
    const h = location.hash;
    if (h && !h.startsWith('#/') && h.length > 1) { const el = document.getElementById(unURI(h.slice(1))); if (el) { el.scrollIntoView({ behavior: 'smooth' }); return; } }
    navigate();
  });
  render();
}
boot();
