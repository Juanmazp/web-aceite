// Suma el pedido y prepara el mensaje de WhatsApp. Los precios se leen de index.html.
const TELEFONO = '34696514019';

const resumen = document.getElementById('resumen');
const enlace = document.getElementById('whatsapp');
const textoInicial = resumen.innerHTML;
const euros = n => n.toLocaleString('es-ES', { maximumFractionDigits: 2, minimumFractionDigits: n % 1 ? 2 : 0 }) + ' €';

const lineas = [...document.querySelectorAll('.opcion')].map(el => {
  const linea = { nombre: el.dataset.nombre, precio: Number(el.dataset.precio), cantidad: 0 };
  const caja = document.createElement('div');
  const salida = document.createElement('output');
  caja.className = 'cantidad';
  salida.textContent = '0';

  const boton = (signo, cambio, etiqueta) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = signo;
    b.setAttribute('aria-label', `${etiqueta}: ${linea.nombre}`);
    b.addEventListener('click', () => {
      linea.cantidad = Math.max(0, linea.cantidad + cambio);
      salida.textContent = linea.cantidad;
      menos.disabled = linea.cantidad === 0;
      pintar();
    });
    return b;
  };
  const menos = boton('−', -1, 'Quitar');
  menos.disabled = true;
  caja.append(menos, salida, boton('+', 1, 'Añadir'));
  el.append(caja);
  return linea;
});

function pintar() {
  const pedido = lineas.filter(l => l.cantidad > 0);
  if (!pedido.length) {
    resumen.innerHTML = textoInicial;
    enlace.href = `https://wa.me/${TELEFONO}`;
    return;
  }
  const total = pedido.reduce((s, l) => s + l.cantidad * l.precio, 0);
  const ul = document.createElement('ul');
  const fila = (izq, der, clase = '') => {
    const li = document.createElement('li');
    li.className = clase;
    for (const t of [izq, der]) {
      const s = document.createElement('span');
      s.textContent = t;
      li.append(s);
    }
    ul.append(li);
  };
  pedido.forEach(l => fila(`${l.cantidad} × ${l.nombre}`, euros(l.cantidad * l.precio)));
  fila('Total', euros(total), 'total');
  resumen.replaceChildren(ul);

  const mensaje = ['Hola, quería hacer este pedido:',
    ...pedido.map(l => `- ${l.cantidad} x ${l.nombre}`),
    `Total: ${euros(total)}`].join('\n');
  enlace.href = `https://wa.me/${TELEFONO}?text=${encodeURIComponent(mensaje)}`;
}
