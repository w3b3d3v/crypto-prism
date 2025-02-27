import { indexInsight } from "@/lib/rag-service";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/firebase";
import type { Insight } from "@/../types/insight";

export async function POST(req: Request) {
  try {
    // Verificar autenticação
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    // Obter o ID do insight a ser indexado
    const { insightId } = await req.json();

    if (!insightId) {
      return NextResponse.json(
        { success: false, error: "ID do insight não fornecido" },
        { status: 400 }
      );
    }

    // Buscar o insight no Firestore
    const insightDoc = await db.collection("insights").doc(insightId).get();

    if (!insightDoc.exists) {
      return NextResponse.json(
        { success: false, error: "Insight não encontrado" },
        { status: 404 }
      );
    }

    // Preparar o insight para indexação
    const insight: Insight = {
      id: insightDoc.id,
      ...insightDoc.data(),
    } as Insight;

    // Indexar o insight
    await indexInsight(insight);

    return NextResponse.json({
      success: true,
      message: `Insight ${insightId} indexado com sucesso`,
    });
  } catch (error) {
    console.error("Erro ao indexar insight:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Falha ao indexar insight",
        details: (error as Error).message,
      },
      { status: 500 }
    );
  }
}
