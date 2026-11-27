# 0008. TypeScript como linguagem única do projeto

Status: Aceito

## Contexto

O projeto será desenvolvido por uma única pessoa e precisa de PWA, app nativo (iOS/Android), painel web e API ([ADR-0004](0004-pwa-e-app-nativo-desde-o-inicio.md)). Manter uma só linguagem reduz a troca de contexto e permite compartilhar tipos e regras entre as superfícies.

## Decisão

Usar **TypeScript** em todo o projeto: front-end web/PWA, app nativo e API. A direção inicial é React/Next para web, React Native/Expo para o app e Node para a API, com a API organizada por features. Os frameworks e serviços concretos ainda serão confirmados (T4) e, quando fechados, cada escolha relevante vira seu próprio ADR.

Alternativas consideradas:

- **Flutter**: um código só para app e web, mas outra linguagem e pouco compartilhamento com o back-end — não escolhida.
- **Time ou terceiros**: não é o cenário atual.

## Consequências

- Tipos e validações compartilhados entre API e clientes; um único conhecimento de linguagem.
- React Native tem limitações em recursos nativos específicos, como Live Activities no iOS, que exigem módulo nativo; avaliar no momento de implementar.
- O PWA e o app nativo não compartilham 100% da UI, só lógica e tipos; planejar a divisão (T6).
- Escolhas de banco, hospedagem, push e armazenamento de fotos ainda estão abertas.
