# Publicação num servidor externo

A aplicação é 100% estática: não precisa de base de dados, de backend nem de variáveis de ambiente. O resultado de `npm run build:web` (pasta `www/`) é tudo o que o servidor tem de servir. É obrigatório usar HTTPS, senão o modo offline (service worker) e a instalação como aplicação não funcionam.

## Opção A: alojamento estático (a mais simples)
1. `npm run build:web`
2. Enviar o conteúdo de `www/` para GitHub Pages, Netlify, Cloudflare Pages, Vercel ou um bucket S3 com CDN.
3. Garantir HTTPS e que `sw.js` e `index.html` não ficam em cache longa.

## Opção B: Docker (nginx)
1. Num servidor com Docker: `docker compose up -d --build` serve em http://localhost:8080.
2. Para HTTPS automático, editar o domínio em `deploy/Caddyfile`, apontar o DNS para o servidor e correr `docker compose --profile https up -d --build`.

## Opção C: VPS com nginx, sem Docker
1. `npm run build:web` e copiar `www/` para `/var/www/sabes`.
2. Copiar `deploy/security.conf` para `/etc/nginx/snippets/` e `deploy/nginx.conf` para `/etc/nginx/conf.d/` (ajustar `root` e `server_name`).
3. `nginx -t && systemctl reload nginx`, e emitir o certificado com `certbot --nginx`.

## Atualizações
Cada `npm run build:web` gera uma nova versão da cache offline. Basta voltar a publicar `www/`; os utilizadores recebem a versão nova na visita seguinte.

## Se vier a ter contas, ranking ou dados no servidor
Isso ainda não existe. Exigiria um backend novo e a revisão da política de segurança (`connect-src`) em `index.html` e `deploy/security.conf`.
