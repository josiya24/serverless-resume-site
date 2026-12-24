export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Content-Type": "application/json",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    let count = Number((await env.RESUME_COUNTER.get("visits")) || 0);
    count += 1;
    await env.RESUME_COUNTER.put("visits", String(count));

    return new Response(JSON.stringify({ count }), { headers: corsHeaders });
  },
};