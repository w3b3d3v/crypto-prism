import { NextResponse } from "next/server";
import { index } from "@/lib/pinecone";
import { auth } from "@/lib/auth";

export async function GET() {
  try {
    // Verificar autenticação
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    // Verificar se o índice existe
    const indexStats = await index.describeIndexStats();

    // Verificar as 5 primeiras entradas para debug
    const sampleQuery = await index.query({
      vector: Array(1536)
        .fill(0)
        .map(() => Math.random() - 0.5), // Vetor aleatório
      topK: 5,
      includeMetadata: true,
    });

    return NextResponse.json({
      success: true,
      indexStats,
      sampleRecords: sampleQuery.matches.map((match) => ({
        id: match.id,
        score: match.score,
        metadata: match.metadata,
      })),
    });
  } catch (error) {
    console.error("Erro ao testar índice:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Falha ao testar índice",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
