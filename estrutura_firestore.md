// Coleções principais (equivalentes aos models)

- organizations
- users
- accounts
- sessions
- sources
- prompts
- insights

// Regras para campos especiais:

1. Enums (Role, Platform, Status):

   - Armazenar como string
   - Validar via regras de segurança ou código
   - Ex: role: "USER", platform: "YOUTUBE"

2. Relacionamentos:

   - Usar DocumentReference para relações diretas
   - Ex: organization: Reference para organizations/{id}

3. Timestamps:

   - Usar FieldValue.serverTimestamp() para created/updated
   - Adicionar campos createdAt e updatedAt manualmente

4. IDs:
   - Firestore gera IDs automaticamente (se não especificado)
   - Pode manter como string simples

// Exemplo de adaptação para Organization:

organizations/{orgId}

- name: string
- domain: string (único)
- users: array de References para users/{userId}
- sources: array de References para sources/{sourceId}
- createdAt: timestamp
- updatedAt: timestamp

// Exemplo de adaptação para User:

users/{userId}

- name: string
- email: string (único)
- image: string (opcional)
- role: string
- organization: Reference (para organizations/{orgId})
- createdAt: timestamp
- updatedAt: timestamp

// Validações necessárias:

- Garantir unicidade de campos como email e domain via código
- Implementar regras de segurança para validação de dados
- Manter consistência de referências manualmente
