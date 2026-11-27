# 0007. Atualização de status manual com automação parcial

Status: Aceito

## Contexto

A linha do tempo é a principal funcionalidade visível do produto. Alguém ou algo precisa avançar as etapas. Os lava-cars-alvo são pequenos, sem sistemas integrados, câmeras ou sensores.

## Decisão

A equipe avança as etapas **manualmente com um toque**, e algumas etapas são **automáticas** (ex.: "chegamos" por GPS do motorista, "na fila" no check-in). Quais etapas ficam automáticas está em aberto (P2).

Alternativas consideradas:

- **Somente manual**: simples, mas depende de a equipe lembrar e passa menos "magia" — descartada como única opção.
- **Totalmente automático** (câmeras, sensores, integrações): caro e inviável para o público-alvo — descartada.

## Consequências

- A experiência depende da disciplina da equipe, então o app da equipe precisa ter fricção mínima (um toque, mão suja, tela grande).
- Requer coleta de localização do motorista, com impacto de LGPD e de bateria (L2).
- É necessário tratar etapas fora de ordem, esquecidas e correções.
- Cada etapa deve gerar evento e push de forma consistente (T5).
