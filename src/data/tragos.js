// Catálogo de Vainilla Drinks — contenido verbatim de la maqueta V1.
// Editar el catálogo = editar este archivo (sin tocar componentes).
//
// `categoria` es el valor canónico del chip de filtro (coincide con `categorias`).
// `etiqueta` es el texto tal como aparece en la tarjeta de la maqueta
// (la maqueta escribe "CLÁSICO" en singular mientras el chip dice "Clásicos").

export const categorias = ['Todos', 'Aperitivo', 'Frozen', 'Con crema', 'Cócteles']

export const tragos = [
  {
    id: 'baileys-helado',
    nombre: 'Baileys Helado',
    categoria: ['Frozen', 'Con crema'],
    etiqueta: 'FROZEN',
    descripcion: 'Baileys · helado de chocolate · crema',
    precio: '$8.500',
    color: '#E8D7BD',
    foto: '/fotos/baileys-helado.webp',
  },
  {
    id: 'daikiri-frutilla-crema',
    nombre: 'Daikiri de Frutilla',
    categoria: ['Frozen', 'Con crema'],
    etiqueta: 'CON CREMA',
    descripcion: 'Frutilla · ron · crema',
    precio: '$8.500',
    color: '#E98B9B',
    foto: '/fotos/daikiri-frutilla-crema.jpg',
  },
  {
    id: 'gancia',
    nombre: 'Gancia',
    categoria: 'Aperitivo',
    etiqueta: 'APERITIVO',
    descripcion: 'Gancia · sprite',
    precio: '$7.000',
    color: '#D6E5A5',
    foto: '/fotos/gancia.webp',
  },
  {
    id: 'daikiri-frutal',
    nombre: 'Daikiri frutal',
    categoria: 'Frozen',
    etiqueta: 'FROZEN',
    descripcion: 'Mango · maracuya · ron',
    precio: '$8.500',
    color: '#F2B65D',
    foto: '/fotos/daikiri-mangomaracuya.jpg',
  },
  {
    id: 'fernet',
    nombre: 'Fernet',
    categoria: 'Aperitivo',
    etiqueta: 'APERITIVO',
    descripcion: 'Fernet · coca cola',
    precio: '$7.000',
    color: '#B7A18A',
    foto: '/fotos/fernet.webp',
  },
  {
    id: 'london-pink',
    nombre: 'London pink',
    categoria: 'Aperitivo',
    etiqueta: 'APERITIVO',
    descripcion: 'Gin · sprite',
    precio: '$7.000',
    color: '#E9AFC2',
    foto: '/fotos/london-pink.webp',
  },
  {
    id: 'baileys-oreo',
    nombre: 'Baileys Oreo',
    categoria: ['Frozen', 'Con crema'],
    etiqueta: 'FROZEN',
    descripcion: 'Baileys · oreo · crema',
    precio: '$10.000',
    color: '#B7A9A0',
    foto: '/fotos/baileys-oreo.webp',
  },
  {
    id: 'sex-on-the-beach',
    nombre: 'Sex on the Beach',
    categoria: 'Cócteles',
    etiqueta: 'CÓCTEL',
    descripcion: 'Vodka · durazno · naranja',
    precio: '$9.000',
    color: '#E88770',
    foto: '/fotos/sex-on-the-beach.webp',
  },
  {
  id: 'lemonchamp',
  nombre: 'Lemonchamp',
  categoria: 'Frozen',
  etiqueta: 'FROZEN',
  descripcion: 'Helado de limón · espumante',
  precio: '$8.500',
  color: '#DCE68D',
  foto: '/fotos/lemonchamp.webp',
  },
  {
  id: 'daikiri-frutilla-sc',
  nombre: 'Daikiri de Frutilla',
  categoria: 'Frozen',
  etiqueta: 'FROZEN',
  descripcion: 'Frutilla · ron',
  precio: '$8.500',
  color: '#D95B75',
  foto: '/fotos/daikiri-frutilla-sc.webp',
}
]
