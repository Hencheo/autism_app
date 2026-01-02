# Guia de Migração de Banco de Dados (Docker -> Supabase)

Este guia ajuda a configurar o banco de dados de produção no Supabase (Tier Gratuito).

## 1. Criar Projeto no Supabase
1. Acesse [supabase.com](https://supabase.com) e crie uma conta.
2. Crie um novo projeto ("New Project").
3. Defina uma senha forte para o banco de dados (guarde-a!).
4. Aguarde o provisionamento do banco.

## 2. Obter String de Conexão
1. No dashboard do Supabase, vá em **Project Settings** > **Database**.
2. Em **Connection string**, selecione a aba **URI**.
3. **Importante:** Se você usa Prisma, o recomendado é usar o **Transaction Mod** (Pooler) se disponível, ou a conexão direta (Session) se tiver problemas.
   - Copie a string. Ela deve parecer com: `postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres`

## 3. Configurar Variáveis de Ambiente (Render)
1. No dashboard do Render, vá no seu serviço Web.
2. Em **Environment**, adicione/edite a variável `DATABASE_URL`.
3. Cole a string do Supabase, substituindo `[PASSWORD]` pela senha que você criou.
   - **Dica:** Adicione `?pgbouncer=true` ao final se estiver usando a porta 6543.

## 4. Aplicar Schema do Banco (Deploy)
Como você não tem acesso direto ao terminal do Render durante o build para rodar migrações interativas, e queremos evitar rodar migrations no "start" de produção para não atrasar o boot, a melhor forma de inicializar o banco é rodar o comando **localmente** apontando para o banco de produção **uma única vez**.

### No seu terminal local:

1. Crie um arquivo temporário `.env.prod` com a URL do Supabase:
   ```env
   DATABASE_URL="sua_url_do_supabase_aqui"
   ```

2. Execute o comando do Prisma para "empurrar" o schema para o Supabase:
   ```bash
   # Linux/Mac
   npx dotenv -e .env.prod -- npx prisma db push

   # Windows (Powershell) - Opção 1 (Setar variável temporária)
   $env:DATABASE_URL="sua_url_do_supabase_aqui"; npx prisma db push
   ```

3. Isso criará todas as tabelas (User, ClinicalRecord, etc.) no Supabase vazio.

## 5. Verificação
Após rodar o comando, o terminal deve mostrar "🚀  Your database is now in sync with your Prisma schema.".
Você pode verificar no Dashboard do Supabase > Table Editor se as tabelas foram criadas.
