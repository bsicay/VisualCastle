// Cualquier ruta desconocida muestra la página 404 de root.jsx.
export const loader = () => {
  throw new Response(null, { status: 404, statusText: 'No encontrada' });
};

export default function NotFound() {
  return null;
}
