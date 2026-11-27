# 0004. PWA e app nativo desde o início

Status: Aceito

## Contexto

O cliente final de lava-car dificilmente baixará um app só para isso, então o acesso por navegador (PWA) reduz o atrito. Por outro lado, a experiência estilo iFood completa — barra de progresso na tela de bloqueio — no iOS só é possível com app nativo (Live Activities). No PWA, a barra fica dentro do app e o aviso vem por push; no iOS, o push web exige o PWA instalado na tela inicial.

## Decisão

Entregar **PWA e app nativo (iOS/Android) juntos**, compartilhando back-end e o máximo possível de código.

Alternativas consideradas:

- **PWA primeiro, app depois**: menor esforço inicial — descartada, pois o fundador quer a experiência completa desde o começo.
- **Somente app nativo**: maior barreira de entrada — descartada.

## Consequências

- Duas superfícies para testar, publicar e dar suporte desde o início, por um único desenvolvedor.
- Escolher uma stack que maximize o reaproveitamento (ver [ADR-0008](0008-stack-typescript.md)).
- Contas e revisões de loja entram no caminho crítico (T1, T7).
- O cliente pode usar a plataforma sem instalar nada, e quem quiser a experiência completa baixa o app.
