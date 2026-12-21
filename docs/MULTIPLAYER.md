# Multiplayer online — Sabes ou Não Sabes

## O que foi acrescentado
- Salas por código, de 2 a 12 participantes.
- O anfitrião cria a sala e inicia a partida.
- A mesma pergunta e as mesmas opções são distribuídas a todos os jogadores.
- Prazo de 10 segundos medido pelo servidor.
- Resposta errada ou falta de resposta elimina o jogador.
- A rodada avança quando todos os jogadores ainda activos responderem ou quando o prazo terminar.
- O servidor não envia a resposta correcta aos clientes durante a rodada.
- Ranking online simples, guardado em `data/scores.json`.
- As ajudas 50:50, Público e Kamba estão disponíveis no multiplayer, uma vez cada por jogador.
- O modo individual e os prémios virtuais existentes permanecem no jogo.

## Executar o servidor
Requer Node.js 22 ou superior.

```bash
npm test
npm run build:web
npm start
```

O servidor abre em `http://localhost:8080`. A API de saúde está em `/api/health`.

## Publicar online
É necessário alojar este servidor num serviço com Node.js/Docker e domínio HTTPS. O `docker-compose.yml` já inclui volume persistente para o ranking. Altere `jogo.exemplo.com` em `deploy/Caddyfile` para o domínio real e active o perfil HTTPS:

```bash
docker compose up -d --build
# Com Caddy/HTTPS e domínio configurado:
docker compose --profile https up -d --build
```

No jogo, abra Multiplayer online > Configurar endereço do servidor e introduza o URL HTTPS público. Para a versão Android, esta configuração também é necessária porque o APK não aloja o servidor.

## Limitações desta primeira entrega
- Salas e participantes ficam em memória; reiniciar o servidor termina as partidas em curso.
- O ranking é persistente, mas nesta versão usa nomes de exibição, sem contas protegidas por palavra-passe.
- Limite inicial de 12 jogadores por sala.
- O servidor mede o prazo e valida a resposta; para operação pública, adicionar autenticação, limites de pedidos, moderação e armazenamento de contas numa base de dados.
