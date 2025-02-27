import { indexAllInsights } from "@/lib/rag-service";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function POST() {
  try {
    // Verificar autenticação
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    // Iniciar o processo de indexação
    await indexAllInsights();

    return NextResponse.json({
      success: true,
      message: "Indexação de todos os insights iniciada com sucesso",
    });
  } catch (error) {
    console.error("Erro ao indexar insights:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Falha ao indexar insights",
        details: (error as Error).message,
      },
      { status: 500 }
    );
  }
}
