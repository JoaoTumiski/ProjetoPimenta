# Checklist de pré-produção

Itens que **só podem ser fechados quando o app e o site estiverem prontos**, porque dependem do que o produto realmente faz. Decisão do fundador: tratar tudo aqui no final, antes de ir para produção, e **não colocar nenhum lava-car real em produção com itens abertos**.

> Como usar: antes do go-live, percorra a lista de cima para baixo. Se uma funcionalidade mudou desde o ADR original, o texto jurídico precisa refletir a versão final.

## 1. Jurídico

- [ ] **Termos de uso do cliente final** (cliente ↔ lava-car): responsabilidade por danos, vistoria com fotos, busca/entrega, cancelamento, falta do cliente, pagamento na hora ([ADR-0010](adr/0010-vistoria-com-fotos-e-termos.md), [ADR-0027](adr/0027-pagamento-na-hora-direto-ao-lava-car.md)). — L1
- [ ] **Contrato B2B** (você ↔ lava-car): setup, mensalidade, prazo, reajuste, suspensão por inadimplência, propriedade dos dados ao encerrar. — L1, N2, N3
- [ ] **Revisão por advogado** dos dois documentos acima.
- [ ] **Contrato mínimo com o lava-car piloto** (do tio), mesmo sendo da família: condições do piloto, preço, o que acontece depois.
- [ ] **Política de privacidade e LGPD:** fotos do carro, placa, endereço, e-mail, telefone, localização do motorista e do cliente (só quando ele toca em "Usar minha localização", [ADR-0030](adr/0030-endereco-de-busca-pela-localizacao-do-celular.md)); base legal, retenção das fotos, quem é controlador e operador. — L2
- [ ] **Consentimento de localização** dos motoristas/funcionários (GPS do "chegamos"). — L2, [ADR-0007](adr/0007-status-manual-com-automacao-parcial.md)

## 2. Risco e operação

- [ ] **Seguro:** o lava-car tem cobertura para o carro do cliente durante busca/entrega? Registrar ciência no onboarding. — L3
- [ ] **Fluxos de exceção** funcionando e documentados: dano, item esquecido, cliente ausente, atraso. — P8

## 3. Financeiro e fiscal

- [ ] **CNPJ e emissão de nota** do setup e da mensalidade; conversar com contador. — L4
- [ ] **Forma de cobrança** da mensalidade do lava-car e regra de suspensão. — N3
- [ ] **Preços** fechados e registrados em ADR. — N2

## 4. Lojas e publicação

- [ ] Contas Apple Developer e Google Play abertas e verificadas. — T7
- [ ] Política de privacidade publicada em URL pública (exigência das lojas).
- [ ] Textos, capturas e classificação do app nas lojas; fluxo de entrada por código funcionando para quem baixa sem link ([ADR-0021](adr/0021-entrada-no-lava-car-por-link-qr-e-codigo.md)).
- [ ] Domínio e subdomínio do PWA configurados. — T2

## 5. Técnico

- [ ] **Vercel no plano Pro antes de qualquer uso comercial** (a Hobby é só para uso pessoal e não comercial). — [ADR-0022](adr/0022-hospedagem-e-servicos-de-infraestrutura.md)
- [ ] Ler os termos comerciais de Neon, Upstash e Cloudflare. — ADR-0022
- [ ] Serviços escolhidos e documentados em ADR: mapas/GPS. — T4
- [ ] Testes automatizados de isolamento entre tenants ([ADR-0015](adr/0015-isolamento-de-tenant-por-coluna.md)).
- [ ] Backup do banco testado (restaurar de verdade, não só configurar).
- [ ] Política de retenção/exclusão de fotos implementada.

## 6. Conferência final do produto

- [ ] Reler [funcionalidades.md](funcionalidades.md) e confirmar o que de fato entrou no MVP.
- [ ] Reler todos os ADRs e conferir se algum virou obsoleto (se sim, criar ADR que o substitui).
- [ ] Zerar ou reclassificar tudo que ainda estiver em [decisoes-em-aberto.md](decisoes-em-aberto.md).
