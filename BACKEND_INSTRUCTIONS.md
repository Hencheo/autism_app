# Backend Instructions - Corrigir Endpoint /api/v1/parents

## Problema
O frontend tenta buscar a lista de pais em `GET /api/v1/parents` mas recebe **404 Not Found** ("Cannot GET /api/v1/parents").

## Diagnóstico
O código já existe e está correto:
- ✅ Rota: `src/infrastructure/http/routes/parentRoutes.ts`
- ✅ Controller: `src/infrastructure/http/controllers/parentController.ts`
- ✅ Use-case: `src/domain/use-cases/parents/listParents.ts`
- ✅ Repository: `src/infrastructure/database/prismaParentRepository.ts`
- ✅ App.ts registra: `app.use('/api/v1/parents', parentRouter);`

**Possíveis Causas:**
1. O servidor não foi reiniciado após as alterações
2. Erro silencioso na compilação TypeScript
3. Import falhando devido a dependência circular ou arquivo inexistente

## Ações Necessárias

### 1. Reiniciar o Servidor
```bash
# Parar o servidor atual (Ctrl+C)
# Rodar novamente
npm run dev
```

### 2. Verificar Logs de Erro no Console
Ao iniciar `npm run dev`, procure por erros como:
- `Cannot find module`
- `TypeError`
- `SyntaxError`

### 3. Se Continuar com 404, Testar Manualmente

Adicione um log temporário em `app.ts`:

```typescript
// Após a linha: app.use('/api/v1/parents', parentRouter);
console.log('✅ Parent routes loaded');
```

### 4. Testar o Endpoint

```powershell
# Login primeiro
$token = (Invoke-RestMethod -Uri "http://localhost:3000/api/v1/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"doutor@exemplo.com","password":"12345678"}').accessToken

# Testar parents
Invoke-RestMethod -Uri "http://localhost:3000/api/v1/parents" -Method GET -Headers @{Authorization="Bearer $token"}
```

### 5. Se Não Houver ParentProfile na Base

O registro via `/auth/register` cria User mas pode não criar ParentProfile. Verifique:

```sql
SELECT * FROM parent_profiles;
```

Se estiver vazio, ajuste o `authService.ts` para criar o ParentProfile quando `role = PARENT`:

```typescript
// No método register, após criar o user:
if (role === 'PARENT') {
    await prisma.parentProfile.create({
        data: { userId: user.id }
    });
}
```

---

## Resultado Esperado
```json
GET /api/v1/parents → 200
[
  { "id": "...", "userId": "...", "name": "Pai Teste", "email": "pai@exemplo.com", "phone": null }
]
```
