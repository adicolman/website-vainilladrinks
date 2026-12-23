import { describe, it, expect } from 'vitest'
import { armarMensaje, armarUrlWhatsApp } from '../src/utils/whatsapp'

describe('whatsapp', () => {
  it('arma el mensaje con nombre y cantidad de cada trago', () => {
    expect(
      armarMensaje([
        { id: 'vainilla-berry', nombre: 'Vainilla Berry', cantidad: 2 },
        { id: 'mango-sunset', nombre: 'Mango Sunset', cantidad: 1 },
      ])
    ).toBe(
      '¡Hola, Vainilla Drinks! 🍹 Quisiera consultar por los siguientes tragos:\n\n• 2x Vainilla Berry\n• 1x Mango Sunset'
    )
  })

  it('carrito vacío → mensaje solo con saludo', () => {
    expect(armarMensaje([])).toBe(
      '¡Hola, Vainilla Drinks! 🍹 Quisiera consultar por los siguientes tragos:'
    )
  })

  it('sin número devuelve null', () => {
    expect(armarUrlWhatsApp('', 'hola')).toBeNull()
    expect(armarUrlWhatsApp('   ', 'hola')).toBeNull()
  })

  it('con número arma wa.me con el mensaje codificado', () => {
    const msg = '¡Hola, Vainilla Drinks! 🍹 Quisiera consultar por los siguientes tragos:\n\n• 1x Mojito de la casa'
    expect(armarUrlWhatsApp('5491100000000', msg)).toBe(
      'https://wa.me/5491100000000?text=' + encodeURIComponent(msg)
    )
  })

  it('limpia el número de formato no canónico', () => {
    // Un número pegado con espacios o guiones debe seguir produciendo un enlace.
    expect(armarUrlWhatsApp('+54 9 11 0000-0000', 'hola')).toBe(
      'https://wa.me/5491100000000?text=' + encodeURIComponent('hola')
    )
  })
})
