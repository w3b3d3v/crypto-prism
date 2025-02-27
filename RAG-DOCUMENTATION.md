# Documentação do Sistema RAG (Retrieval-Augmented Generation)

## Visão Geral

O sistema de Retrieval-Augmented Generation (RAG) implementado permite que o modelo de IA responda às perguntas dos usuários com base em uma base de conhecimento específica de insights armazenados no Firestore e indexados no Pinecone para busca semântica eficiente.

## Estrutura de Arquivos

```
src/
├── lib/
│   ├── AI/
│   │   └── rag-service.ts             # Funções principais de RAG
│   ├── embeddings.ts                  # Geração de embeddings
│   ├── pinecone.ts                    # Configuração do Pinecone
│   ├── firebase.ts                    # Conexão com Firestore
│   └── constants.ts                   # Prompts do sistema
├── app/
│   ├── api/
│   │   ├── chat/
│   │   │   └── route.ts               # API de chat com RAG
│   │   └── insights/
│   │       ├── index/route.ts         # Indexação de insight individual
│   │       ├── index-all/route.ts     # Indexação de todos os insights
│   │       ├── reindex-all/route.ts   # Reindexação completa
│   │       └── test-index/route.ts    # Teste da conexão com Pinecone
│   └── (private)/
│       └── admin/
│           └── insights/
│               ├── page.tsx           # Página de administração
│               └── index-page.tsx     # Componente da página de administração
└── types/
    └── insight.ts                     # Tipo Insight
```

## Principais Componentes

### 1. Modelo de Dados

**`types/insight.ts`**

```typescript
export type Insight = {
  id: string;
  name?: string;
  type: "video" | "channel" | "channel_weekly" | "master_weekly";
  title: string;
  description?: string;
  summary?: string;
  content?: string;
  origin_id?: string;
  created_at: { _seconds: number; _nanoseconds: number } | string | Date;
};
```

### 2. Gerenciamento de Embeddings

**`src/lib/embeddings.ts`**

Este módulo é responsável por:

- Gerar embeddings usando a API do OpenAI (modelo text-embedding-3-small)
- Formatar datas dos insights para armazenamento consistente
- Preparar o texto do insight para embedding, combinando todos os campos relevantes

Função principal:

```typescript
export function prepareInsightForEmbedding(insight: Insight): string {
  // Formata a data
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
```

### 3. Serviço RAG

**`src/lib/AI/rag-service.ts`**

Este módulo é o coração do sistema RAG e implementa:

1. **Indexação de insights**: Função `indexInsight` que:

   - Prepara o texto do insight para embedding
   - Gera embeddings através da API OpenAI
   - Armazena o embedding e metadados no Pinecone

2. **Indexação em lote**: Função `indexAllInsights` que:

   - Recupera todos os insights do Firestore
   - Processa em lotes para evitar sobrecarga da API
   - Fornece feedback sobre o progresso

3. **Busca semântica**: Função `findSimilarInsights` que:

   - Gera embedding para a consulta do usuário
   - Busca insights similares no Pinecone
   - Recupera os dados completos dos insights do Firestore
   - Combina os resultados de similaridade

4. **Formatação de contexto**: Função `formatInsightsAsContext` que:
   - Formata os insights recuperados em um contexto estruturado
   - Adiciona instruções para o modelo usar corretamente o contexto

### 4. API de Chat com RAG

**`src/app/api/chat/route.ts`**

Implementa a integração do RAG com o modelo de linguagem:

- Extrai a última mensagem do usuário
- Busca insights relacionados através do serviço RAG
- Constrói um prompt do sistema que inclui os insights relevantes
- Envia a consulta do usuário junto com o contexto para o modelo de linguagem (GPT-4o-mini)
- Transmite a resposta de volta ao cliente em formato de stream

Fluxo principal:

```typescript
// Obter contexto dos insights com base na mensagem do usuário
const { foundInsights, insightsContext } = await getContextFromInsights(
  lastUserMessage
);

// Construir o prompt do sistema com o contexto
let systemPrompt = BASE_SYSTEM_PROMPT;
if (foundInsights) {
  systemPrompt = `${systemPrompt}\n\n${insightsContext}`;
} else {
  systemPrompt += NO_CONTEXT_PROMPT;
}

// Enviar ao modelo e retornar a resposta em stream
const result = streamText({
  model: openai("gpt-4o-mini"),
  system: systemPrompt,
  messages,
});
```

### 5. Rotas de Administração de Insights

**`src/app/api/insights/*.ts`**

- **`index/route.ts`**: Indexação de um insight individual
- **`index-all/route.ts`**: Indexação de todos os insights não indexados
- **`reindex-all/route.ts`**: Reindexação completa, incluindo:
  - Recuperação de todos os IDs de vetores existentes
  - Remoção de todos os vetores
  - Reindexação completa dos insights do Firestore
- **`test-index/route.ts`**: Teste da conexão com Pinecone e verificação de estatísticas

### 6. Interface de Administração

**`src/app/(private)/admin/insights/index-page.tsx`**

Implementa uma interface de usuário para gerenciar a indexação:

- Verificação do status do índice
- Indexação de novos insights
- Reindexação completa (com confirmação)
- Visualização de estatísticas e resultados

## Fluxo de Funcionamento

1. **Indexação de Insights**:

   - Insights são criados/atualizados no Firestore
   - Administrador usa a interface para indexar insights
   - Cada insight é convertido em embedding e armazenado no Pinecone

2. **Chat com Contexto**:
   - Usuário faz uma pergunta no chat
   - O sistema gera um embedding para a pergunta
   - Busca insights similares no Pinecone com base no embedding
   - Recupera os dados completos dos insights do Firestore
   - Formata os insights como contexto para o modelo de linguagem
   - Obtém resposta do modelo baseada na pergunta E no contexto
   - Transmite a resposta de volta ao cliente

## Configurações e Variáveis de Ambiente

- `PINECONE_API_KEY`: Chave de API para o Pinecone
- `OPENAI_API_KEY`: Chave de API para o OpenAI (geração de embeddings)

## Pontos de Lógica Principais

1. **Geração de Embeddings**:

   - Usa o modelo OpenAI `text-embedding-3-small` para transformar texto em vetores
   - Combina todos os campos do insight para criar um texto rico para embedding

2. **Tratamento de Datas**:

   - Implementação especial para formatar datas (incluindo timestamps do Firestore)
   - Estratégia para lidar com datas que podem parecer futuras para o modelo

3. **Busca Semântica**:

   - Utiliza similaridade de cosseno no Pinecone para encontrar insights relevantes
   - Define limite de resultados (topK) para controlar o volume de contexto

4. **Formatação de Contexto**:

   - Estrutura organizada para apresentar os insights ao modelo
   - Instruções específicas para garantir que o modelo utilize corretamente o contexto

5. **Processamento em Lote**:
   - Indexação de insights em lotes para evitar sobrecarga das APIs
   - Tratamento de falhas individuais sem comprometer o processo inteiro

## Considerações de Performance

1. **Limites do Pinecone**:

   - Truncamento de conteúdo para respeitar limites de metadados (40KB)
   - Uso do includeMetadata para otimizar recuperação

2. **Otimização de Consultas**:

   - Busca paralela de documentos no Firestore
   - Caching de resultados em potencial (não implementado)

3. **Limitações de Tempo**:
   - Configuração de `maxDuration: 30` para lidar com consultas complexas

## Interface de Administração

A interface de administração de insights é acessível em `/admin/insights` e fornece três funcionalidades principais:

1. **Verificar Índice de Vetores**:

   - Testa a conexão com o Pinecone
   - Mostra estatísticas do índice, incluindo contagem de registros
   - Exibe amostras dos registros armazenados

2. **Indexação Incremental**:

   - Adiciona ao índice vetorial apenas os insights que ainda não foram indexados
   - Útil para manter o índice atualizado sem reprocessar todo o conjunto de dados

3. **Reindexação Completa**:
   - Remove todos os vetores existentes no Pinecone
   - Reindexar todos os insights do Firestore do zero
   - Fornece estatísticas detalhadas sobre o processo

## Evolução e Manutenção

Para manter o sistema funcionando corretamente:

1. Execute reindexação completa quando:

   - A estrutura do modelo Insight mudar
   - Precisar atualizar metadados armazenados no Pinecone
   - Houver inconsistências entre Firestore e Pinecone

2. Monitore os logs para:
   - Erros de indexação
   - Consultas sem resultados satisfatórios
   - Performance da busca de similaridade

## Troubleshooting

### Problemas Comuns e Soluções

1. **Modelo ignora o contexto**:

   - Verificar formato do prompt do sistema
   - Confirmar que os insights relevantes estão sendo retornados
   - Ajustar instruções para o modelo

2. **Erro na indexação**:

   - Verificar limites da API do OpenAI
   - Confirmar tamanho dos metadados (Pinecone tem limite de 40KB)
   - Verificar formatação de campos especiais como datas

3. **Insights desatualizados**:

   - Executar reindexação completa
   - Verificar se os dados estão sincronizados entre Firestore e Pinecone

4. **Problemas com datas futuras**:
   - Ajustar formatação de datas
   - Reforçar instruções para o modelo sobre uso do contexto
   - Considerar pré-processamento das consultas
