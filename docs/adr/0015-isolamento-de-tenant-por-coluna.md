# 0015. Isolamento multi-tenant por coluna tenant_id

Status: Aceito

## Contexto

A arquitetura é multi-tenant ([ADR-0003](0003-white-label-multi-tenant.md)). Um vazamento de dados entre lava-cars concorrentes seria grave. A operação é feita por uma só pessoa, então migrações e novos clientes precisam ser baratos.

## Decisão

Usar **um único banco PostgreSQL com tabelas compartilhadas**, onde toda tabela de domínio tem `tenant_id`. O isolamento é aplicado por **row-level security** do Postgres, além do filtro na camada de acesso a dados.

Alternativas consideradas:

- **Schema por tenant**: isolamento mais forte, mas migrações rodam N vezes e cada cliente novo exige provisionamento — descartada.
- **Banco por tenant**: máximo isolamento, operação inviável sozinho — descartada.

## Consequências

- Onboarding de um lava-car é só inserir um registro; migrações rodam uma vez.
- Risco concentrado em esquecer o `tenant_id` em alguma consulta; a RLS atua como segunda barreira e deve ter testes automatizados de isolamento.
- Backup, exportação e exclusão de dados de um tenant específico exigem consultas filtradas (relevante para LGPD e fim de contrato).
- Um tenant com muito volume pode afetar o desempenho dos demais; tolerável nesta escala.
