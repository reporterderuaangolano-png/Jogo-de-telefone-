# Sabes ou Não Sabes?

Jogo de perguntas sobre Angola, com prémios em kwanzas. Uma só base de código (HTML, CSS e JavaScript sem dependências, em `src/`) serve todas as plataformas.

## Estrutura
- `src/`: aplicação (PWA offline) · `app.config.json`: identificador, nome e cor da marca (fonte única) · `assets/`: logótipo.
- `capacitor.config.js` + `scripts/native-setup.mjs`: Android e iOS (Capacitor 7).
- `electron/` + `electron-builder.config.cjs`: Windows, macOS e Linux.
- `codemagic.yaml`: workflows por plataforma · `docs/DISTRIBUICAO.md`: instruções, segredos e pendências.
- `tests/`: testes automáticos · `Dockerfile`, `deploy/`, `docs/DEPLOY.md`: publicação web num servidor.

O modo individual continua disponível offline. O multiplayer usa `server.mjs`, API HTTP e salas online; a configuração e publicação estão em `docs/MULTIPLAYER.md`. O ranking é guardado no servidor.

## Comandos
`npm test` · `npm start` (servidor online) · `npm run build:web` · `npm run serve` · `npm run desktop` · `npm run dist:win|mac|linux` · `npm run native:android|ios` · `npm run icons` · `npm run preflight:store`

Antes de compilar para as lojas, ler `docs/DISTRIBUICAO.md`.


## Identidade visual oficial
O logótipo/capa fornecido para o projecto está aplicado em `assets/logo.png`, `assets/logo-original.jpg`, `assets/splash.jpg` e `src/img/logo.jpg`. Os ícones PWA, Apple, Android e desktop são gerados a partir de `assets/logo.png` através de `npm run icons`. O splash nativo é actualizado quando se executa `npm run native:android` ou `npm run native:ios`.
