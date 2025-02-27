"use client";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import {
  InfoIcon,
  AlertCircleIcon,
  RefreshCwIcon,
  SearchIcon,
} from "lucide-react";

export default function IndexingPage() {
  const [isIndexing, setIsIndexing] = useState(false);
  const [isReindexing, setIsReindexing] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [indexStats, setIndexStats] = useState(null);

  const handleIndexInsights = async () => {
    try {
      setIsIndexing(true);
      toast.info("Iniciando a indexação dos insights...");

      const response = await fetch("/api/insights/index-all", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Falha ao indexar insights");
      }

      toast.success("Indexação de insights iniciada com sucesso!");
    } catch (error) {
      console.error("Erro ao indexar insights:", error);
      toast.error(`Erro: ${(error as Error).message}`);
    } finally {
      setIsIndexing(false);
    }
  };

  const handleCompleteReindex = async () => {
    if (
      !confirm(
        "Esta ação irá LIMPAR o banco de dados vetorial existente e reindexar todos os insights do zero. Deseja continuar?"
      )
    ) {
      return;
    }

    try {
      setIsReindexing(true);
      toast.info("Iniciando reindexação completa (isso pode demorar)...");

      const response = await fetch("/api/insights/reindex-all", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Falha ao reindexar insights");
      }

      const result = await response.json();
      setIndexStats(result.stats);

      toast.success(
        `Reindexação concluída! Processados: ${result.stats.processed}, Sucesso: ${result.stats.success}, Erros: ${result.stats.errors}`
      );
    } catch (error) {
      console.error("Erro ao reindexar insights:", error);
      toast.error(`Erro: ${(error as Error).message}`);
    } finally {
      setIsReindexing(false);
    }
  };

  const handleTestIndex = async () => {
    try {
      setIsTesting(true);
      toast.info("Testando conexão com o Pinecone...");

      const response = await fetch("/api/insights/test-index", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Falha ao testar índice");
      }

      const result = await response.json();
      setTestResult(result);

      if (result.success) {
        const totalVectors =
          result.indexStats.namespaces?.[""]?.recordCount || 0;
        toast.success(
          `Conexão bem-sucedida! ${totalVectors} registros encontrados.`
        );
      } else {
        toast.error("Erro ao testar índice");
      }
    } catch (error) {
      console.error("Erro ao testar índice:", error);
      toast.error(`Erro: ${(error as Error).message}`);
      setTestResult((prevState: any) => ({
        ...prevState,
        error: (error as Error).message,
      }));
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="py-10 container">
      <h1 className="text-2xl font-bold mb-6">Administração de Insights</h1>

      <div className="space-y-6">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">
            Verificar Índice de Vetores
          </h2>
          <p className="mb-4 text-gray-600">
            Teste a conexão com o Pinecone e verifique quantos registros existem
            no índice.
          </p>

          <div className="flex flex-col space-y-4">
            <Button
              onClick={handleTestIndex}
              disabled={isTesting}
              className="w-full md:w-auto flex items-center gap-2"
            >
              <SearchIcon size={16} />
              {isTesting ? "Verificando..." : "Verificar Índice"}
            </Button>

            {testResult && (
              <div className="mt-4 bg-gray-50 p-4 rounded border">
                <h3 className="font-semibold mb-2">Resultado do Teste:</h3>
                <pre className="text-xs whitespace-pre-wrap bg-gray-100 p-2 rounded">
                  {JSON.stringify(testResult, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">
            Indexação Incremental de Insights
          </h2>
          <p className="mb-4 text-gray-600">
            Esta ação adicionará os insights que ainda não estão no índice
            vetorial.
          </p>

          <div className="flex flex-col space-y-2">
            <Button
              onClick={handleIndexInsights}
              disabled={isIndexing}
              className="w-full md:w-auto flex items-center gap-2"
            >
              <InfoIcon size={16} />
              {isIndexing ? "Indexando..." : "Indexar Novos Insights"}
            </Button>

            <p className="text-sm text-gray-500">
              Este processo pode levar alguns minutos dependendo da quantidade
              de insights.
            </p>
          </div>
        </Card>

        <Card className="p-6 border-amber-200">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <AlertCircleIcon size={20} className="text-amber-500" />
            Reindexação Completa (Cuidado!)
          </h2>
          <p className="mb-4 text-gray-600">
            Esta ação irá <strong>remover todos os vetores existentes</strong> e
            reindexar todos os insights do zero. Use apenas se houver problemas
            com o índice atual.
          </p>

          <div className="flex flex-col space-y-2">
            <Button
              onClick={handleCompleteReindex}
              disabled={isReindexing}
              variant="destructive"
              className="w-full md:w-auto flex items-center gap-2"
            >
              <RefreshCwIcon size={16} />
              {isReindexing ? "Reindexando..." : "Reindexar Completamente"}
            </Button>

            {indexStats && (
              <div className="mt-4 bg-gray-50 p-4 rounded border">
                <h3 className="font-semibold mb-2">
                  Estatísticas da Reindexação:
                </h3>
                <pre className="text-xs whitespace-pre-wrap bg-gray-100 p-2 rounded">
                  {JSON.stringify(indexStats, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
