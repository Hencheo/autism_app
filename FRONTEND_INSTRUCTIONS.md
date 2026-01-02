# Instruções para Frontend - API do Backend

## Endpoints Disponíveis

### 🔐 Autenticação

#### POST /api/v1/auth/login
```typescript
const response = await api.post('/auth/login', {
    email: 'doutor@exemplo.com',
    password: '12345678'
});
// response.data = { accessToken: "...", user: { id, name, email, role, profileId } }
```

---

### 👨‍👩‍👧 Responsáveis (Parents)

#### GET /api/v1/parents
Lista todos os responsáveis cadastrados.
```typescript
const parents = await api.get('/parents');
// [{ id, userId, name, email, phone }]
```

#### POST /api/v1/parents
Cria novo responsável.
```typescript
await api.post('/parents', {
    name: "Nome do Responsável",
    email: "email@exemplo.com",
    phone: "11999999999",      // opcional
    password: "senhaSegura"    // opcional, padrão: "12345678"
});
// { id, userId, name, email }
```

---

### 👶 Pacientes (Patients)

#### GET /api/v1/patients
Lista pacientes do profissional logado.
```typescript
const patients = await api.get('/patients');
// [{ id, name, ... }]
```

#### POST /api/v1/patients
Cria novo paciente. **Requer parentId!**
```typescript
await api.post('/patients', {
    name: "Nome da Criança",
    dateOfBirth: "2020-05-15",  // formato YYYY-MM-DD
    parentId: "uuid-do-parent-profile",  // OBRIGATÓRIO
    diagnosisDetails: "..."    // opcional
});
```

---

### 📋 Prontuários Clínicos (Clinical Records)

#### GET /api/v1/clinical-records?patientId=<uuid>
Lista prontuários de um paciente.
```typescript
const records = await api.get('/clinical-records', {
    params: { patientId: 'uuid-do-paciente' }
});
// [{ id, patientId, professionalId, title, content, date }]
```

#### POST /api/v1/clinical-records
Cria novo prontuário.
```typescript
await api.post('/clinical-records', {
    patientId: "uuid-do-paciente",
    professionalId: "uuid-do-profissional",  // pegar do user logado
    title: "Avaliação Inicial",
    content: "Observações clínicas...",
    date: new Date().toISOString()  // opcional
});
```

---

## Fluxo de Criação de Paciente (DoctorDashboard)

### Passo 1: Buscar lista de parents ao abrir modal
```typescript
const [parents, setParents] = useState([]);
const [selectedParentId, setSelectedParentId] = useState('');

const fetchParents = async () => {
    const response = await api.get('/parents');
    setParents(response.data);
};

// Chamar ao abrir modal
useEffect(() => {
    if (showNewPatientModal) fetchParents();
}, [showNewPatientModal]);
```

### Passo 2: Mostrar dropdown de seleção
```jsx
<select 
    value={selectedParentId} 
    onChange={e => setSelectedParentId(e.target.value)}
    required
>
    <option value="">Selecione o responsável...</option>
    {parents.map(p => (
        <option key={p.id} value={p.id}>{p.name} ({p.email})</option>
    ))}
</select>
```

### Passo 3: Criar parent se necessário
```typescript
const handleCreateParent = async () => {
    const response = await api.post('/parents', {
        name: newParentName,
        email: newParentEmail,
        phone: newParentPhone
    });
    setSelectedParentId(response.data.id);
    fetchParents(); // Atualiza lista
};
```

### Passo 4: Criar paciente com parentId
```typescript
const handleCreatePatient = async () => {
    await api.post('/patients', {
        name: newPatientName,
        dateOfBirth: newPatientDob,
        parentId: selectedParentId  // ⚠️ OBRIGATÓRIO
    });
    // ...
};
```

---

## Validações

| Campo | Tipo | Obrigatório | Formato |
|-------|------|-------------|---------|
| `parentId` | UUID | ✅ Sim | string UUID |
| `patientId` | UUID | ✅ Sim | string UUID |
| `professionalId` | UUID | ✅ Sim | string UUID |
| `dateOfBirth` | Date | ✅ Sim | YYYY-MM-DD ou ISO |
| `name` | String | ✅ Sim | min 1 char |
| `email` | Email | ✅ Sim | formato email |
| `title` | String | ✅ Sim | min 1 char |
| `content` | String | ✅ Sim | min 1 char |

---

## Histórico de Prontuários (A IMPLEMENTAR)

O botão **"History"** no DoctorDashboard precisa ser implementado.

### Como buscar histórico
```typescript
const fetchRecordHistory = async (patientId: string) => {
    const response = await api.get('/clinical-records', {
        params: { patientId }
    });
    return response.data;
    // Retorna: [{ id, patientId, professionalId, title, content, date }]
};
```

### Fluxo sugerido
1. Usuário clica no botão "History" de um paciente selecionado
2. Chamar `GET /api/v1/clinical-records?patientId=<id>`
3. Mostrar modal ou painel lateral com lista de prontuários
4. Cada item mostra: data, título e preview do conteúdo
5. Ao clicar em um item, expandir para ver conteúdo completo

### Exemplo de componente
```tsx
const [records, setRecords] = useState([]);
const [showHistory, setShowHistory] = useState(false);

const handleShowHistory = async () => {
    if (!selectedPatient) return;
    const response = await api.get('/clinical-records', {
        params: { patientId: selectedPatient }
    });
    setRecords(response.data);
    setShowHistory(true);
};

// No JSX:
{showHistory && (
    <div className="history-panel">
        {records.map(record => (
            <div key={record.id}>
                <strong>{record.title}</strong>
                <span>{new Date(record.date).toLocaleDateString()}</span>
                <p>{record.content}</p>
            </div>
        ))}
    </div>
)}
```

---

## Usuários de Teste (Seed)

| Role | Email | Senha |
|------|-------|-------|
| PROFESSIONAL | doutor@exemplo.com | 12345678 |
| PARENT | pai@exemplo.com | 12345678 |

