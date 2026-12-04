'use strict';
// Datos compartidos por el panel (index.html) y la página grande de expedientes (expedientes.html).
// Son registros FICTICIOS que viven solo en el navegador: nada de esto se lee ni se escribe en la
// base de datos del laboratorio. El daño se dibuja únicamente cuando el laboratorio informa que el
// ataque sí pasó (estado "entregado").
const EXPED = [
  { n: 'EXP-0007', p: 'Lucía Méndez Ortega',  meta: '34 años · Dra. Paredes',  dx: 'Asma bronquial',        tx: 'Salbutamol inhalado',   k: 'Alergia',  v: 'penicilina',         alt: 'ninguna' },
  { n: 'EXP-0012', p: 'Tomás Aguirre Solís',  meta: '61 años · Dr. Quintero',  dx: 'Diabetes tipo 2',       tx: 'Metformina 850 mg',     k: 'Insulina', v: '10 unidades',        alt: '100 unidades' },
  { n: 'EXP-0020', p: 'Renata Ibarra Cano',   meta: '27 años · Dra. Paredes',  dx: 'Anemia ferropénica',    tx: 'Hierro oral',           k: 'Sangre',   v: 'O negativo',         alt: 'AB positivo' },
  { n: 'EXP-0026', p: 'Emilio Varela Pineda', meta: '45 años · Dr. Quintero',  dx: 'Hipertensión arterial', tx: 'Losartán 50 mg',        k: 'Cita',     v: '12 dic, 09:30',      alt: 'cancelada' },
  { n: 'EXP-0031', p: 'Registro trampa',      meta: 'Expediente señuelo',      dx: 'Sin datos reales',      tx: 'No aplica',             k: 'Señuelo',  v: 'nadie debe abrirlo', alt: 'desactivado' },
];
const ETQ = { integro: 'Íntegro', protegido: 'Protegido', negado: 'Acceso negado', riesgo: 'En riesgo', visto: 'Visto sin permiso',
  copiado: 'Copiado fuera', alterado: 'Alterado', cifrado: 'Cifrado', restaurado: 'Restaurado' };
const NOTA_BASE = 'Representación visual: la base de datos del laboratorio no se modifica.';
// Consecuencia que se dibuja si el ataque logra pasar: [estado de los expedientes, explicación]
const EFECTO = {
  escaneo: ['riesgo', 'El escaneo encontró servicios internos expuestos: el atacante ya conoce un camino hacia los expedientes.'],
  'fuerza-bruta': ['riesgo', 'Nadie bloqueó al atacante: puede seguir probando contraseñas sin límite hasta entrar a los expedientes.'],
  inyeccion: ['copiado', 'La inyección llegó a un servidor con datos: el atacante pudo leer los expedientes.'],
  c2: ['alterado', 'Con esa computadora bajo sus órdenes, el atacante puede cambiar los expedientes: se pierde la integridad.'],
  exfiltracion: ['copiado', 'Los expedientes salieron hacia el servidor del atacante: se pierde la confidencialidad.'],
};
// Petición del usuario interno -> expediente al que apunta
const EXP_DE_ETIQUETA = { 'expediente 31': 4, 'expediente 20': 2 };
const ruido = (t) => [...t].map((c, i) => (c === ' ' ? ' ' : 'x9$Kq#7fZ@m2&Wp!'[(c.charCodeAt(0) + i * 7) % 16])).join('');
