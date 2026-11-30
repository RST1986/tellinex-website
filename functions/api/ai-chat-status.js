// Public availability probe for the website assistant.
// Returns only whether the assistant is configured; never the values or which one is missing.
// The widget is not rendered unless this reports available, so visitors never meet a chat
// that can only answer "temporarily unavailable".
export async function onRequestGet({ env }) {
  const available = Boolean(env?.ANTHROPIC_API_KEY && env?.TURNSTILE_SECRET_KEY);
  return new Response(JSON.stringify({ available }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
