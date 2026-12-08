// Redirección del botón de WhatsApp.
// El número NO está en el código: se guarda como variable secreta
// WHATSAPP_NUMBER en Cloudflare Pages (Settings → Variables and Secrets).
export async function onRequest({ env }) {
  const number = (env.WHATSAPP_NUMBER || '').replace(/\D/g, '');
  if (!number) return new Response('No disponible', { status: 404 });
  return new Response(null, {
    status: 302,
    headers: {
      Location: 'https://wa.me/' + number,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}
