/**
 * GET /_api/health: a loja está no ar? Para monitor de disponibilidade
 * (auditoria antivibecode, item 37). Sem dado de cliente, sem banco:
 * se o Worker responde, a loja responde.
 */
export async function handle(_request: Request) {
  return new Response(JSON.stringify({ ok: true, servico: "desejo-de-intimidade" }), {
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}
