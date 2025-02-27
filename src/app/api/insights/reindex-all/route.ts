import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/firebase";
import { index } from "@/lib/pinecone";
import { Insight } from "@/../types/insight";
import { indexInsight } from "@/lib/rag-service";

export async function POST() {
  try {
    // Verificar autenticação
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    console.log("Iniciando processo de reindexação completa...");

    // 1. Verificar estatísticas do índice antes da limpeza
    const beforeStats = await index.describeIndexStats();
    console.log("Estatísticas antes da limpeza:", beforeStats);

    // 2. Recuperar todos os IDs no Pinecone
    const allVectors = await getAllVectorIds();
    console.log(`Encontrados ${allVectors.length} vetores no Pinecone`);

    // 3. Excluir todos os vetores existentes
    if (allVectors.length > 0) {
      console.log("Excluindo todos os vetores existentes...");
      await index.deleteMany(allVectors);
      console.log("Vetores excluídos com sucesso");
    }

    // 4. Buscar todos os insights do Firestore
    console.log("Buscando insights do Firestore...");
    const insightsCollection = await db.collection("insights").get();

    const insights = insightsCollection.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    })) as Insight[];

    console.log(`Encontrados ${insights.length} insights para indexar`);

    // 5. Reindexar todos os insights
    // Processar em lotes para evitar sobrecarregar a API
    const batchSize = 5; // Tamanho menor para evitar problemas
    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < insights.length; i += batchSize) {
      const batch = insights.slice(i, i + batchSize);
      console.log(
        `Processando lote ${Math.floor(i / batchSize) + 1} de ${Math.ceil(
          insights.length / batchSize
        )}`
      );

      const results = await Promise.allSettled(
        batch.map((insight) => indexInsight(insight))
      );

      // Contar sucessos e falhas
      results.forEach((result) => {
        if (result.status === "fulfilled") {
          successCount++;
        } else {
          errorCount++;
          console.error(`Falha na indexação: ${result.reason}`);
        }
      });

      console.log(
        `Progresso: ${Math.min(i + batchSize, insights.length)}/${
          insights.length
        } insights processados`
      );

      // Pequena pausa para evitar rate limits
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    // 6. Verificar estatísticas após reindexação
    const afterStats = await index.describeIndexStats();

    return NextResponse.json({
      success: true,
      message: "Reindexação concluída",
      stats: {
        before: beforeStats,
        after: afterStats,
        processed: insights.length,
        success: successCount,
        errors: errorCount,
      },
    });
  } catch (error) {
    console.error("Erro na reindexação:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Falha na reindexação",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

// Função auxiliar para recuperar todos os IDs de vetores
async function getAllVectorIds(): Promise<string[]> {
  try {
    // Buscar estatísticas para ver quantos vetores existem
    const stats = await index.describeIndexStats();
    const recordCount = stats.namespaces?.[""]
      ? stats.namespaces[""].recordCount
      : 0;

    if (recordCount === 0) {
      return [];
    }

    // Fazer uma consulta aleatória para obter muitos IDs (máximo possível)
    const randomQuery = await index.query({
      vector: Array(1536)
        .fill(0)
        .map(() => Math.random() - 0.5),
      topK: Math.min(10000, recordCount), // Limitado pelo máximo da API
      includeMetadata: false,
    });

    return randomQuery.matches.map((match) => match.id);
  } catch (error) {
    console.error("Erro ao recuperar IDs dos vetores:", error);
    return [];
  }
}
