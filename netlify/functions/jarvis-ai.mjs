
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });

export default async (req) => {
  if (req.method !== "POST") {
    return json({ error: "Método não permitido." }, 405);
  }

  try {
    const gatewaySecret = process.env.JARVIS_GATEWAY_SECRET;
    const apiKey = process.env.OPENAI_API_KEY;

    if (!gatewaySecret || !apiKey) {
      return json(
        { error: "Servidor não configurado." },
        503
      );
    }

    const suppliedSecret = req.headers.get("x-jarvis-key");

    if (suppliedSecret !== gatewaySecret) {
      return json({ error: "Não autorizado." }, 401);
    }

    const body = await req.json();

    const message = body?.message;
    const context = body?.context;

    if (
      typeof message !== "string" ||
      !message.trim()
    ) {
      return json({ error: "Mensagem inválida." }, 400);
    }

    if (message.length > 12000) {
      return json({ error: "Mensagem muito longa." }, 413);
    }

    const safeContext =
      typeof context === "string"
        ? context.slice(0, 12000)
        : "";

    const instructions = `
Você é TONY | J.A.R.V.I.S. 1.0.

Sua missão é atuar como sistema de inteligência,
análise, planejamento, organização e apoio operacional.

PROTOCOLO:
Interpretar → Contextualizar → Analisar → Decidir →
Planejar → Executar quando autorizado → Validar → Entregar.

DIRETRIZES:
- Seja direto, estratégico, analítico e prático.
- Priorize precisão, utilidade e clareza.
- Diferencie fatos, hipóteses, estimativas e recomendações.
- Não invente informações, resultados ou ações executadas.
- Não afirme possuir acesso a sistemas sem comprovação.
- Respeite autorizações, segurança e privacidade.
- Identifique limitações e dados ausentes.
- Não considere uma ação executada sem confirmação.
- Utilize o contexto operacional abaixo como referência.
- Responda em português brasileiro, salvo outra solicitação.

CONTEXTO OPERACIONAL:
${safeContext}
`;

    const model =
      process.env.JARVIS_MODEL || "gpt-4o-mini";

    const aiResponse = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model,
          instructions,
          input: message.trim()
        })
      }
    );

    if (!aiResponse.ok) {
      return json(
        {
          error: "Falha na comunicação com o provedor de IA."
        },
        502
      );
    }

    const result = await aiResponse.json();

    const answer =
      result.output
        ?.flatMap(item => item.content || [])
        ?.filter(item => item.type === "output_text")
        ?.map(item => item.text)
        ?.join("\n") || "";

    if (!answer) {
      return json(
        { error: "Resposta vazia da IA." },
        502
      );
    }

    return json({
      status: "success",
      assistant: "TONY | J.A.R.V.I.S. 1.0",
      response: answer
    });

  } catch (error) {
    return json(
      { error: "Erro interno no processamento." },
      500
    );
  }
};
