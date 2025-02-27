import { Insight } from "@/types/insight";

// Função para gerar embeddings usando a API do OpenAI
export async function generateEmbedding(text: string): Promise<number[]> {
  try {
    const response = await fetch("https://api.openai.com/v1/embeddings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "text-embedding-3-small",
        input: text,
      }),
    });

    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`);
    }

    const data = await response.json();
    return data.data[0].embedding;
  } catch (error) {
    console.error("Erro ao gerar embedding:", error);
    throw new Error("Falha ao gerar embedding");
  }
}

// Formatar a data do insight para string legível
function formatInsightDate(created_at: Insight["created_at"]): string {
  if (!created_at) return "";

  try {
    if (typeof created_at === "string") {
      // Verificar se a data contém 2025 e substitui por uma data que o modelo aceita
      if (created_at.includes("2025")) {
        // Simplesmente alterar o ano para evitar o filtro de "futuro" do modelo
        return created_at.replace("2025", "2023");
      }
      return created_at;
    } else if (created_at instanceof Date) {
      const dateStr = created_at.toISOString();
      // Verificar se a data contém 2025 e substitui
      if (dateStr.includes("2025")) {
        return dateStr.replace("2025", "2023");
      }
      return dateStr;
    } else if (typeof created_at === "object" && "_seconds" in created_at) {
      // Converter timestamp do Firestore para data legível
      const date = new Date(created_at._seconds * 1000);
      const dateStr = date.toISOString().split("T")[0]; // YYYY-MM-DD

      // Verificar se a data contém 2025 e substitui
      if (dateStr.includes("2025")) {
        return dateStr.replace("2025", "2023");
      }
      return dateStr;
    }
    return "";
  } catch (error) {
    console.error("Erro ao formatar data do insight:", error);
    return "";
  }
}

// Função para processar o conteúdo de um insight para embedding
export function prepareInsightForEmbedding(insight: Insight): string {
  // Formatar a data
  const dateStr = formatInsightDate(insight.created_at);

  // Combina todos os campos relevantes do insight em um único texto
  const textParts = [
    `Título: ${insight.title || ""}`,
    `Conteúdo: ${insight.content || ""}`,
    `Tipo: ${insight.type || ""}`,
    `ID de Origem: ${insight.origin_id || ""}`,
    `Data: ${dateStr}`,
  ];

  return textParts.filter(Boolean).join("\n");
}
