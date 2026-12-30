export const themeColors = { dark: "#0b1530", light: "#f6f4ee" } as const;

/**
 * Se ejecuta antes de pintar: aplica el tema guardado (predeterminado oscuro, como la marca).
 * Con `anim`, activa la aparición al hacer scroll; si los efectos no cargan en 3,5 s, la
 * desactiva para no dejar contenido oculto. También decide si se muestra la entrada animada
 * (una vez por visita, y nunca con "reducir movimiento").
 */
export function themeScript({ anim }: { anim: boolean }) {
  const theme = `var d=document.documentElement;try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")d.setAttribute("data-theme",t)}catch(e){}`;
  const motion = `d.setAttribute("data-anim","");setTimeout(function(){if(!window.__zdMotion)d.removeAttribute("data-anim")},3500)`;
  const intro = `try{if(!sessionStorage.getItem("zd-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.setAttribute("data-intro","");sessionStorage.setItem("zd-intro","1")}}catch(e){}`;
  return `(function(){${theme}${anim ? motion + ";" + intro : ""}})()`;
}
