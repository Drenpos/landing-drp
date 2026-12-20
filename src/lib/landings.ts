// Registro de páginas públicas (src/config/landings.json).
// De aquí salen los mega menús de Producto y Soluciones y la lista "Páginas
// principales" de llms.txt. scripts/check-landings.mjs comprueba en el build
// que cada página .astro está registrada, que run_worker_first la cubre y que
// llms-full.txt la menciona.
import datos from "@/config/landings.json";

export interface Pagina {
  ruta: string;
  titulo: string;
  /** Nombre en el menú si no coincide con el título */
  menu?: string;
  /** Grupo del mega menú de Producto; sin grupo no sale en ese menú */
  grupo?: string;
  /** Descripción para llms.txt (admite tokens de precio [[p:clave]]) */
  llms: string;
  /** Capítulo del centro de ayuda (docs.drenpos.com) que explica el módulo */
  ayuda?: { url: string; titulo: string };
}

export type MenuId = "producto" | "soluciones";

export interface GrupoMenu {
  id: string;
  title: string;
  hub: { name: string; url: string };
  children: { name: string; url: string }[];
}

interface GrupoRegistro {
  id: string;
  menu: string;
  titulo: string;
  hub: { nombre: string; ruta: string };
  rutas?: string[];
}

export const PAGINAS: readonly Pagina[] = datos.paginas;
const NOMBRES_SECTOR: Record<string, string> = datos.nombresSector ?? {};
const GRUPOS: readonly GrupoRegistro[] = datos.grupos;

const nombre = (p: Pagina) => p.menu ?? p.titulo;
const porRuta = (ruta: string) => PAGINAS.find((p) => p.ruta === ruta);

const hijos = (g: GrupoRegistro) =>
  g.rutas
    ? g.rutas
        .map(porRuta)
        .filter((p): p is Pagina => !!p)
        .map((p) => ({ name: NOMBRES_SECTOR[p.ruta] ?? nombre(p), url: p.ruta }))
    : PAGINAS.filter((p) => p.grupo === g.id).map((p) => ({ name: nombre(p), url: p.ruta }));

/** Grupos de un mega menú con sus enlaces, en el orden del registro */
export const gruposMenu = (menu: MenuId): GrupoMenu[] =>
  GRUPOS.filter((g) => g.menu === menu).map((g) => ({
    id: g.id,
    title: g.titulo,
    hub: { name: g.hub.nombre, url: g.hub.ruta },
    children: hijos(g),
  }));

/** Grupos del menú Producto (compatibilidad con los consumidores antiguos) */
export const GRUPOS_MENU: GrupoMenu[] = gruposMenu("producto");

/** Página registrada para una ruta, o undefined si no es una landing. */
export const paginaDe = (ruta: string): Pagina | undefined =>
  porRuta(ruta.replace(/\.html$/, "").replace(/(.)\/$/, "$1"));
