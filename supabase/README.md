# ROBLOXSTAR + Supabase

Esta pasta prepara a futura camada de dados do portal.

## O que o schema cria
- `favorites`: favoritos vinculados à conta autenticada.
- `suggestions`: sugestões enviadas por usuários autenticados.
- Row Level Security (RLS): cada usuário só pode consultar, adicionar e remover os próprios favoritos.

## Configuração
1. Crie um projeto Supabase.
2. Abra SQL Editor no painel do projeto.
3. Execute o conteúdo de `schema.sql`.
4. Para conectar o site, será necessário configurar a URL do projeto e a chave publicável (publishable/anon) em um arquivo de configuração público.
5. Nunca coloque a chave `service_role`, senhas ou tokens privados no HTML, JavaScript público ou GitHub.

## Estado atual
O portal ainda não está conectado a um projeto Supabase real. Os favoritos da página `pages/favorites.html` usam armazenamento local do navegador e não sincronizam entre aparelhos. A integração remota só deve ser ativada depois de configurar as chaves públicas e testar autenticação e políticas RLS.

## Privacidade
Não colete senha do Roblox, cookies, tokens de sessão ou dados pessoais desnecessários. O portal é independente e não deve solicitar credenciais Roblox.
