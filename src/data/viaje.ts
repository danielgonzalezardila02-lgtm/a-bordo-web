// Escenario de ejemplo. Todas las cifras son ilustrativas.
export const euro = (n: number) => `${n.toLocaleString('de-DE')} €`;

export const viaje = {
  nombre: 'Europa 2027',
  fechas: 'Del 27 abr al 12 mayo',
  destinos: 'Milán, Lago de Como, Venecia y Roma',
  ruta: 'Milán → Lago de Como → Venecia → Roma',
  limite: 4500,
};

export type Estado = 'Confirmado' | 'Pendiente' | 'Cancelado' | 'Atención';
export type Tipo = 'vuelo' | 'tren' | 'hotel' | 'actividad';
export interface Reserva { tipo: Tipo; titulo: string; detalle: string; precio: number; estado: Estado; }

export const reservasPorDia: { dia: string; reservas: Reserva[] }[] = [
  { dia: '27 abr', reservas: [
    { tipo: 'vuelo', titulo: 'Vuelo MAD → MXP', detalle: '09:05', precio: 160, estado: 'Confirmado' },
    { tipo: 'hotel', titulo: 'Hotel Brera, Milán', detalle: '2 noches', precio: 360, estado: 'Confirmado' },
  ] },
  { dia: '29 abr', reservas: [
    { tipo: 'tren', titulo: 'Tren Milán → Como', detalle: '11:00', precio: 14, estado: 'Confirmado' },
    { tipo: 'hotel', titulo: 'Villa Varenna, Como', detalle: '3 noches', precio: 630, estado: 'Confirmado' },
  ] },
  { dia: '30 abr', reservas: [
    { tipo: 'actividad', titulo: 'Villa del Balbianello', detalle: '10:30', precio: 44, estado: 'Confirmado' },
  ] },
  { dia: '2 mayo', reservas: [
    { tipo: 'tren', titulo: 'Tren Como → Milán', detalle: '08:40', precio: 14, estado: 'Confirmado' },
    { tipo: 'tren', titulo: 'Tren Milán → Venecia', detalle: '11:10', precio: 59, estado: 'Cancelado' },
    { tipo: 'hotel', titulo: 'Hotel Cannaregio, Venecia', detalle: '5 noches', precio: 950, estado: 'Pendiente' },
    { tipo: 'actividad', titulo: 'Palacio Ducale', detalle: '16:30', precio: 56, estado: 'Atención' },
  ] },
  { dia: '7 mayo', reservas: [
    { tipo: 'tren', titulo: 'Tren Venecia → Roma', detalle: '10:25', precio: 69, estado: 'Pendiente' },
    { tipo: 'hotel', titulo: 'Hotel Trastevere, Roma', detalle: '5 noches', precio: 720, estado: 'Pendiente' },
  ] },
  { dia: '8 mayo', reservas: [
    { tipo: 'actividad', titulo: 'Coliseo', detalle: '10:00', precio: 80, estado: 'Confirmado' },
  ] },
  { dia: '12 mayo', reservas: [
    { tipo: 'vuelo', titulo: 'Vuelo FCO → MAD', detalle: '19:40', precio: 180, estado: 'Confirmado' },
  ] },
];

export const reservas = reservasPorDia.flatMap((d) => d.reservas);
const cuenta = (e: Estado) => reservas.filter((r) => r.estado === e).length;
export const totales = {
  reservas: reservas.length,
  confirmadas: cuenta('Confirmado'),
  pendientes: cuenta('Pendiente'),
  canceladas: cuenta('Cancelado'),
  atencion: cuenta('Atención'),
};

export const presupuesto = {
  gastado: 1597, comprometido: 1019, pendiente: 1724,
  get estimado() { return this.gastado + this.comprometido + this.pendiente; },
  get disponible() { return viaje.limite - this.estimado; },
  categorias: [
    { nombre: 'Alojamiento', importe: 2660 },
    { nombre: 'Comidas y otros', importe: 700 },
    { nombre: 'Transporte', importe: 560 },
    { nombre: 'Actividades', importe: 420 },
  ],
};

export const etapas = [
  { dia: '27', mes: 'abr', ciudad: 'Milán', detalle: '2 noches en Hotel Brera', estado: 'Confirmado', transporte: 'Tren a Como, 29 abr' },
  { dia: '29', mes: 'abr', ciudad: 'Lago de Como', detalle: '3 noches en Villa Varenna', estado: 'Confirmado', transporte: 'Tren a Venecia cancelado, 2 mayo' },
  { dia: '2', mes: 'mayo', ciudad: 'Venecia', detalle: '5 noches en Hotel Cannaregio', estado: 'Pendiente', transporte: 'Tren a Roma, 7 mayo' },
  { dia: '7', mes: 'mayo', ciudad: 'Roma', detalle: '5 noches en Hotel Trastevere', estado: 'Pendiente' },
] as const;

export const reembolso = 59;
export const alternativas = [
  { nombre: 'Tren de las 13:05', precio: 88, llegada: '15:29' },
  { nombre: 'Autobús de las 11:45', precio: 38, llegada: '15:55' },
];
export const mejorOpcion = { nombre: 'tren de las 12:15', precio: 77, llegada: '14:42' };
export const difReembolso = (p: number) => p - reembolso;
export const conSigno = (n: number) => `${n > 0 ? '+' : '−'}${euro(Math.abs(n))}`;
