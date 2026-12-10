export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return new Response("NEXORA AI Backend Ready", {
        headers: corsHeaders
      });
    }

    try {
      const { question } = await request.json();

      if (!question || typeof question !== "string") {
        return Response.json(
          { error: "ప్రశ్న పంపండి" },
          { status: 400, headers: corsHeaders }
        );
      }

      return Response.json({
        answer: "మీ ప్రశ్న అందింది: " + question +
          ". NEXORA AI త్వరలో నిజమైన AI సమాధానాలు ఇవ్వడానికి సిద్ధమవుతోంది."
      }, { headers: corsHeaders });

    } catch {
      return Response.json(
        { error: "Request సరిగ్గా లేదు" },
        { status: 400, headers: corsHeaders }
      );
    }
  }
};
