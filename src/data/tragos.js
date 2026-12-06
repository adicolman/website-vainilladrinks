// Catálogo de Vainilla Drinks — contenido verbatim de la maqueta V1.
// Editar el catálogo = editar este archivo (sin tocar componentes).
//
// `categoria` es el valor canónico del chip de filtro (coincide con `categorias`).
// `etiqueta` es el texto tal como aparece en la tarjeta de la maqueta
// (la maqueta escribe "CLÁSICO" en singular mientras el chip dice "Clásicos").

export const categorias = ['Todos', 'De autor', 'Clásicos', 'Frozen', 'Sin alcohol']

export const tragos = [
  {
    id: 'vainilla-berry',
    nombre: 'Vainilla Berry',
    categoria: 'De autor',
    etiqueta: 'DE AUTOR',
    descripcion: 'Frutilla · vainilla · frutos rojos',
    precio: '$6.500',
    color: '#F391B5',
    foto: '/fotos/vainilla-berry.jpg',
  },
  {
    id: 'mango-sunset',
    nombre: 'Mango Sunset',
    categoria: 'Frozen',
    etiqueta: 'FROZEN',
    descripcion: 'Mango · maracuyá · ron',
    precio: '$6.800',
    color: '#FFCA58',
    foto: '/fotos/mango-sunset.jpg',
  },
  {
    id: 'blue-paradise',
    nombre: 'Blue Paradise',
    categoria: 'De autor',
    etiqueta: 'DE AUTOR',
    descripcion: 'Curaçao · ananá · vodka',
    precio: '$6.800',
    color: '#8EC7D8',
    foto: '/fotos/blue-paradise.jpg',
  },
  {
    id: 'mojito-casa',
    nombre: 'Mojito de la casa',
    categoria: 'Clásicos',
    etiqueta: 'CLÁSICO',
    descripcion: 'Ron · lima · menta fresca',
    precio: '$6.000',
    color: '#B2CD9D',
    foto: '/fotos/mojito-casa.jpg',
  },
  {
    id: 'daiquiri-frutilla',
    nombre: 'Daiquiri de frutilla',
    categoria: 'Frozen',
    etiqueta: 'FROZEN',
    descripcion: 'Frutilla · ron · limón',
    precio: '$6.500',
    color: '#F19791',
    foto: '/fotos/daiquiri-frutilla.jpg',
  },
  {
    id: 'maracuya-spritz',
    nombre: 'Maracuyá Spritz',
    categoria: 'De autor',
    etiqueta: 'DE AUTOR',
    descripcion: 'Maracuyá · espumante · soda',
    precio: '$7.000',
    color: '#F5D76C',
    foto: '/fotos/maracuya-spritz.jpg',
  },
  {
    id: 'cookies-cream',
    nombre: 'Cookies & Cream',
    categoria: 'Sin alcohol',
    etiqueta: 'SIN ALCOHOL',
    descripcion: 'Vainilla · cookies · crema',
    precio: '$5.800',
    color: '#CDB8DE',
    foto: '/fotos/cookies-cream.jpg',
  },
  {
    id: 'limonada-rosa',
    nombre: 'Limonada rosa',
    categoria: 'Sin alcohol',
    etiqueta: 'SIN ALCOHOL',
    descripcion: 'Limón · frutos rojos · menta',
    precio: '$4.800',
    color: '#E9AABD',
    foto: '/fotos/limonada-rosa.jpg',
  },
]
