# App Autismo

Plataforma inclusiva para apoio ao diagnóstico e acompanhamento de autismo.

## Estrutura do Projeto

- **Backend (Node.js/Express)**: API REST em `src/`.
- **Frontend (React/Vite)**: Interface de usuário em `frontend/`.
- **Banco de Dados**: PostgreSQL (Supabase).

## Como Rodar Localmente

1. **Instalar dependências**:
   ```bash
   npm install
   cd frontend && npm install && cd ..
   ```

2. **Configurar Variáveis de Ambiente**:
   - Copie `.env.example` para `.env` e preencha a database URL.
   ```bash
   cp .env.example .env
   ```

3. **Rodar o Banco (Docker)**:
   ```bash
   docker-compose up -d
   ```

4. **Rodar Aplicação**:
   ```bash
   # Backend e Frontend concorrentes
   npm run dev
   ```

## Deploy (Produção)

- **Backend**: Render (via `render.yaml`)
- **Frontend**: Vercel
- **Database**: Supabase
