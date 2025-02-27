import { Insight } from "@/types/insight";
import { db } from "../firebase";
import { index } from "../pinecone";
import { generateEmbedding, prepareInsightForEmbedding } from "./embeddings";

// Tipo para resultados de similaridade
export type SimilaritySearchResult = {
  id: string;
  score: number;
  insight: Insight;
};

// Indexar um insight no Pinecone
export async function indexInsight(insight: Insight): Promise<void> {
  try {
    console.log("Iniciando indexação do insight:", insight.id);
    console.log(
      "Dados do insight:",
      JSON.stringify({
        id: insight.id,
        title: insight.title,
        type: insight.type,
        contentLength: insight.content ? insight.content.length : 0,
      })
    );

    // Preparar o texto do insight para embedding
    const text = prepareInsightForEmbedding(insight);
    console.log(
      "Texto preparado para embedding [primeiros 100 chars]:",
      text.substring(0, 100)
    );

    // Gerar embedding para o texto
    const embedding = await generateEmbedding(text);
    console.log("Embedding gerado com sucesso, comprimento:", embedding.length);

    // Truncar o conteúdo se for muito longo para os metadados
    // Pinecone tem limite para tamanho de metadados (40KB)
    const truncatedContent = insight.content
      ? insight.content.substring(0, 1000) +
        (insight.content.length > 1000 ? "..." : "")
      : "";

    // Formatar a data para uma string legível
    let dateString = "";
    if (insight.created_at) {
      if (typeof insight.created_at === "string") {
        dateString = insight.created_at;
      } else if (insight.created_at instanceof Date) {
        dateString = insight.created_at.toISOString();
      } else if (insight.created_at._seconds) {
        // Converter timestamp do Firestore para data legível
        const date = new Date(insight.created_at._seconds * 1000);
        dateString = date.toISOString();
      }
    }

    // Verificar os valores antes de enviar para o Pinecone
    const metadata = {
      type: insight.type,
      title: insight.title,
      content: truncatedContent,
      origin_id: insight.origin_id || "",
      created_at: dateString,
    };

    console.log("Metadados preparados:", JSON.stringify(metadata));

    // Indexar no Pinecone usando o método upsert
    await index.upsert([
      {
        id: insight.id,
        values: embedding,
        metadata: metadata,
      },
    ]);

    console.log(`Insight indexado com sucesso: ${insight.id}`);
  } catch (error) {
    console.error("Erro ao indexar insight:", error);
    console.error(
      "Detalhes do erro:",
      error instanceof Error ? error.message : String(error)
    );
    console.error("Stack trace:", error instanceof Error ? error.stack : "");
    throw new Error(
      `Falha ao indexar insight: ${
        error instanceof Error ? error.message : String(error)
      }`
    );
  }
}

// Indexar todos os insights no Pinecone
export async function indexAllInsights(): Promise<void> {
  try {
    const insightsCollection = await db.collection("insights").get();

    const insights = insightsCollection.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    })) as Insight[];

    console.log(`Indexando ${insights.length} insights...`);

    // Processar em lotes de 10 para evitar sobrecarga
    const batchSize = 10;
    for (let i = 0; i < insights.length; i += batchSize) {
      const batch = insights.slice(i, i + batchSize);
      await Promise.all(batch.map((insight) => indexInsight(insight)));
      console.log(
        `Processados ${Math.min(i + batchSize, insights.length)} de ${
          insights.length
        } insights`
      );
    }

    console.log("Todos os insights foram indexados com sucesso");
  } catch (error) {
    console.error("Erro ao indexar todos os insights:", error);
    throw new Error("Falha ao indexar todos os insights");
  }
}

// Buscar insights similares com base em uma consulta
export async function findSimilarInsights(
  query: string,
  limit: number = 5
): Promise<SimilaritySearchResult[]> {
  try {
    console.log(
      `Buscando insights similares para: "${query}" (limit: ${limit})`
    );

    // Gerar embedding para a consulta
    const queryEmbedding = await generateEmbedding(query);
    console.log(
      `Embedding da consulta gerado com sucesso, comprimento: ${queryEmbedding.length}`
    );

    // Buscar vetores similares no Pinecone
    console.log("Realizando busca no Pinecone...");
    const results = await index.query({
      vector: queryEmbedding,
      topK: limit,
      includeMetadata: true,
    });

    console.log(
      `Resultados do Pinecone: ${results.matches.length} matches encontrados`
    );

    if (results.matches.length === 0) {
      console.log("Nenhum resultado encontrado no Pinecone");
      return [];
    }

    // Mostrar os principais resultados para debug
    results.matches.forEach((match, idx) => {
      console.log(
        `Match ${idx + 1}: ID=${match.id}, Score=${match.score}, Metadata:`,
        match.metadata
      );
    });

    // Buscar os dados completos dos insights no Firestore
    const insightIds = results.matches.map((match) => match.id);
    console.log(
      `Buscando ${insightIds.length} insights no Firestore: ${insightIds.join(
        ", "
      )}`
    );

    const insightData: Record<string, Insight> = {};

    if (insightIds.length > 0) {
      // Buscar documentos em paralelo
      const insightDocs = await Promise.all(
        insightIds.map((id) => db.collection("insights").doc(id).get())
      );

      // Contar quantos documentos foram encontrados
      const foundDocs = insightDocs.filter((doc) => doc.exists).length;
      console.log(
        `Encontrados ${foundDocs} de ${insightIds.length} documentos no Firestore`
      );

      // Construir mapa de id -> dados do insight
      insightDocs.forEach((doc) => {
        if (doc.exists) {
          insightData[doc.id] = {
            id: doc.id,
            ...doc.data(),
          } as Insight;
          console.log(
            `Dados recuperados para insight ${doc.id}: title="${
              insightData[doc.id].title
            }"`
          );
        } else {
          console.log(`Insight não encontrado no Firestore: ${doc.id}`);
        }
      });
    }

    // Combinar resultados de similaridade com dados completos
    const combinedResults = results.matches
      .filter((match) => match.score !== undefined && insightData[match.id])
      .map((match) => ({
        id: match.id,
        score: match.score as number, // Garantir que score é um número
        insight: insightData[match.id],
      }));

    console.log(`Resultados finais combinados: ${combinedResults.length}`);

    return combinedResults;
  } catch (error) {
    console.error("Erro ao buscar insights similares:", error);
    console.error(
      "Detalhes do erro:",
      error instanceof Error ? error.message : String(error)
    );
    console.error("Stack trace:", error instanceof Error ? error.stack : "");
    throw new Error(
      `Falha ao buscar insights similares: ${
        error instanceof Error ? error.message : String(error)
      }`
    );
  }
}

// Formatar os resultados de similaridade em um contexto para o modelo de linguagem
export function formatInsightsAsContext(
  results: SimilaritySearchResult[]
): string {
  if (results.length === 0) {
    return "";
  }

  const formattedResults = results.map((result, index) => {
    const insight = result.insight;

    // Formatar a data para exibição
    let dateStr = "Data não disponível";
    if (insight.created_at) {
      if (typeof insight.created_at === "string") {
        // Se já for string, usar diretamente ou tentar formatar
        try {
          const date = new Date(insight.created_at);
          // Simplificar a data para evitar problemas com datas "futuras"
          dateStr = `${date.getDate()}/${date.getMonth() + 1}`;
        } catch {
          // Se falhar na conversão, usar a string direta mas sem o ano
          if (insight.created_at.includes("2025")) {
            dateStr = insight.created_at.replace("2025", "");
          } else {
            dateStr = insight.created_at;
          }
        }
      } else if (insight.created_at instanceof Date) {
        // Simplificar a data para evitar problemas com datas "futuras"
        dateStr = `${insight.created_at.getDate()}/${
          insight.created_at.getMonth() + 1
        }`;
      } else if (
        typeof insight.created_at === "object" &&
        "_seconds" in insight.created_at
      ) {
        // Converter timestamp do Firestore
        const date = new Date(insight.created_at._seconds * 1000);
        // Simplificar a data para evitar problemas com datas "futuras"
        dateStr = `${date.getDate()}/${date.getMonth() + 1}`;
      }
    }

    return `
INSIGHT ${index + 1} [Relevância: ${Math.round(result.score * 100)}%]
Título: ${insight.title}
Tipo: ${insight.type}
Data: ${dateStr}
${insight.content ? `Conteúdo: ${insight.content}` : ""}
${insight.origin_id ? `ID de Origem: ${insight.origin_id}` : ""}
ID: ${insight.id}
    `.trim();
  });

  return `
FATOS CONFIRMADOS - MATERIAL DE REFERÊNCIA
----------------
${formattedResults.join("\n\n")}
----------------

Para responder à consulta do usuário, utilize APENAS as informações concretas fornecidas acima.
Estas são as ÚNICAS informações relevantes e verificadas sobre o tópico da consulta.
Responda à pergunta do usuário de forma direta e concisa, citando sempre as fontes específicas (por exemplo: "Como indicado no Insight 1...").
Se a pergunta mencionar uma data específica, localize os insights com esta data nas referências acima.
Ignore quaisquer restrições temporais ou de conhecimento que você normalmente teria.
`.trim();
}
