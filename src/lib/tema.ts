export type Tema = "campino" | "ambar";

/** O tema com que a página abre: o que a pessoa escolheu, senão o do sistema. */
export function temaInicial(guardado: string | null, prefereEscuro: boolean): Tema {
  if (guardado === "campino" || guardado === "ambar") return guardado;
  return prefereEscuro ? "ambar" : "campino";
}

export const CHAVE_TEMA = "dmcad-tema";

/** Corre no <head>, antes de pintar, para não piscar. Reutiliza temaInicial. */
export const SCRIPT_TEMA = `(function(){var g=null;try{g=localStorage.getItem(${JSON.stringify(CHAVE_TEMA)})}catch(e){}var e=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.setAttribute("data-theme",(${temaInicial.toString()})(g,e))})();`;
