// Datos ficticios para una demostración independiente.
const products = [
  { id: 'P01', name: 'Café', price: 3500 },
  { id: 'P02', name: 'Té', price: 2500 }
];
function reply(message) {
  const text = String(message || '').toLowerCase().trim();
  if (text.includes('precio') || text.includes('catálogo') || text.includes('catalogo'))
    return products.map(p => `${p.name}: ₡${p.price}`).join('\n');
  if (text.includes('horario')) return 'Atendemos de lunes a viernes, de 8 a 17 h.';
  if (text.includes('pedido')) return 'Para registrar tu pedido, indicá el producto y la cantidad.';
  return '¡Hola! Podés consultar precios, horarios o escribir pedido.';
}
module.exports = { reply };
