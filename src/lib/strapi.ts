// Lee contenido de Strapi (a-bordo-cms, localhost:1337).
export const STRAPI_URL = import.meta.env.STRAPI_URL ?? 'http://localhost:1337';

export const media = (archivo?: { url: string } | null) =>
  archivo ? (archivo.url.startsWith('http') ? archivo.url : `${STRAPI_URL}${archivo.url}`) : undefined;

const populateHome = [
  'populate[bloques][on][bloques.portada][populate]=*',
  'populate[bloques][on][bloques.aviso][populate]=*',
  'populate[bloques][on][bloques.estado-viaje][populate][viaje][populate]=reservas',
  'populate[bloques][on][bloques.sugerencia][populate]=*',
].join('&');

const estados: Record<string, string> = { confirmado: 'Confirmado', pendiente: 'Pendiente', cancelado: 'Cancelado', atencion: 'Atención' };

// El viaje con sus reservas, y lo que se calcula a partir de ellas.
export async function getViaje() {
  const res = await fetch(`${STRAPI_URL}/api/viajes?populate[reservas][sort]=id&pagination[pageSize]=1`);
  if (!res.ok) throw new Error(`Strapi respondió ${res.status} en /api/viajes. ¿Está corriendo a-bordo-cms en ${STRAPI_URL}?`);
  const v = (await res.json()).data[0];
  const reservas = v.reservas.map((r: any) => ({ ...r, estado: estados[r.estado] }));
  const cuenta = (e: string) => reservas.filter((r: any) => r.estado === e).length;
  const reservasPorDia: { dia: string; reservas: any[] }[] = [];
  for (const r of reservas) {
    const grupo = reservasPorDia.find((d) => d.dia === r.dia);
    grupo ? grupo.reservas.push(r) : reservasPorDia.push({ dia: r.dia, reservas: [r] });
  }
  const estimado = v.gastado + v.comprometido + v.pendiente;
  return {
    viaje: v,
    reservasPorDia,
    totales: { reservas: reservas.length, confirmadas: cuenta('Confirmado'), pendientes: cuenta('Pendiente'), canceladas: cuenta('Cancelado'), atencion: cuenta('Atención') },
    presupuesto: { gastado: v.gastado, comprometido: v.comprometido, pendiente: v.pendiente, estimado, disponible: v.limite - estimado },
  };
}

export async function getHome() {
  const res = await fetch(`${STRAPI_URL}/api/home?${populateHome}`);
  if (!res.ok) throw new Error(`Strapi respondió ${res.status} en /api/home. ¿Está corriendo a-bordo-cms en ${STRAPI_URL}?`);
  const { data } = await res.json();
  return data as { bloques: Array<{ __component: string } & Record<string, any>> };
}
