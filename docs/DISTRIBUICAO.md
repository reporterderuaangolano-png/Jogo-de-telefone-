# Distribuição multiplataforma

Estado: nenhum instalador foi gerado nem testado. A configuração foi validada por testes automáticos e por simulação; as compilações reais só correm com os SDKs e as máquinas indicadas abaixo.

## Identidade (igual em todas as plataformas)
- Identificador: `com.sabesounaosabes.game`, definido em `app.config.json` (fonte única). O Capacitor (Android e iOS), o electron-builder e o Electron leem-no de lá. No `codemagic.yaml` está em `bundle_identifier` (o teste `npm test` falha se os valores divergirem).
- Não é preciso domínio próprio. O identificador só tem de ser único: confirma-se ao registá-lo no Google Play Console e no Apple Developer. Se já estiver ocupado, escolhe outro e altera `app.config.json` e `codemagic.yaml`.
- Logótipo: `assets/logo.png` (origem: `assets/logo-original.jpg`). Todos os ícones e splash derivam dele. Para os regenerar: `npm run icons` (web, Electron) e `npm run native:android` / `npm run native:ios` (nativos). Cor da marca: `brandColor` em `app.config.json`.

## Antes da primeira compilação de loja
1. Preencher em `app.config.json`: `authorName`, `authorEmail` (o DEB exige-os) e `privacyPolicyUrl`. `homepage` é opcional.
2. Publicar a política de privacidade (modelo em `docs/PRIVACIDADE.md`) numa página pública. O GitHub Pages é uma opção gratuita que não exige domínio próprio. Confirmar os requisitos de cada loja.
3. Fazer `npm install` uma vez no teu computador e fazer commit do `package-lock.json`, para as compilações usarem `npm ci`.
4. Opcional: correr `npm run native:android` e `npm run native:ios` e fazer commit de `android/` e `ios/`. Se não o fizeres, o Codemagic cria-os em cada compilação com o mesmo script.

O `npm run preflight:store` bloqueia os workflows de loja enquanto os campos do ponto 1 estiverem vazios.

## Plataformas e máquinas
| Plataforma | Workflow | Máquina | Saída |
|---|---|---|---|
| Web | `web` | Linux | `sabes-ou-nao-sabes-web.zip` |
| Android (teste) | `android-debug` | Linux | APK debug |
| Android (loja) | `android-release` | Linux | APK e AAB assinados |
| iOS (validação) | `ios-validate` | Mac | sem artefacto |
| iOS (loja) | `ios-release` | Mac | IPA |
| Windows | `windows` | Windows | EXE instalador e portátil |
| macOS | `macos` | Mac | DMG e ZIP (x64 e arm64) |
| Linux | `linux` | Linux | AppImage e DEB |

iOS e macOS só compilam em Mac. O Windows exige máquina Windows. Android e Linux compilam em Linux.

## Segredos (nunca no repositório)
| O quê | Onde configurar | Usado por |
|---|---|---|
| Keystore Android, com a referência `sabes_keystore` (o Codemagic expõe `CM_KEYSTORE_PATH`, `CM_KEYSTORE_PASSWORD`, `CM_KEY_ALIAS`, `CM_KEY_PASSWORD`) | Teams > Code signing identities > Android | `android-release` |
| Chave da API do App Store Connect, com o nome `sabes_app_store_key` | Teams > Integrations > App Store Connect | `ios-release` |
| `CSC_LINK`, `CSC_KEY_PASSWORD` (certificado de assinatura em base64) | Variáveis seguras da aplicação | `windows`, `macos` |
| `APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD`, `APPLE_TEAM_ID` | Variáveis seguras da aplicação | notarização no `macos` |

Sem os certificados de Windows e macOS, os instaladores são gerados sem assinatura (o Windows mostra aviso do SmartScreen e o macOS pode bloquear a abertura).

## Contas necessárias
Google Play Console, Apple Developer Program (pago) e, para assinar no Windows, um certificado de assinatura de código. Confirmar os valores e requisitos atuais nos sites das lojas.

## Pontos a validar na primeira execução
- O formato exato dos modelos nativos do Capacitor 7: o `native-setup` foi testado só numa simulação.
- O aspeto dos ícones e splash em aparelhos reais (o splash do iOS é cortado nas laterais em telemóveis).
- Nomes das máquinas e imagens do Codemagic (`windows_x2`, `mac_mini_m2`, `java: 21`) e se o plano inclui Windows.
- Se o Capacitor 7 usa CocoaPods no iOS (o workflow assume `App.xcworkspace`).
- Versões dos pacotes: confirmar com `npm outdated` (Electron, electron-builder).
- A permissão `INTERNET` do Android é a predefinição do Capacitor e foi mantida. Pode retirar-se depois de testar o jogo sem ela.
