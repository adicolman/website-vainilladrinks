import { reactive } from 'vue'

// Estado global de UI: popup de detalle y drawer del carrito.
// Se crea aquí para que HomePage pueda usarlo desde la Task 6;
// DrinkDetailDialog y CartDrawer lo consumen en las tareas 8 y 9.
export const ui = reactive({
  /** @type {object|null} trago abierto en el popup de detalle */
  detalle: null,
  /** @type {boolean} drawer del carrito abierto */
  drawerAbierto: false,
  /** @type {{ id: number, texto: string } | null} aviso temporal al agregar en móvil */
  aviso: null,
})
