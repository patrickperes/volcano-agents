# Workflow de Verificacao de Prontidao para Implementacao

**Objetivo:** Garantir que todos os artefatos de planejamento estao alinhados e prontos para desenvolvimento.

## INICIALIZACAO

Carregue a configuracao de `{project-root}/_va/vam/config.yaml`.

## EXECUCAO

### Passo 1 - Carregar Todos os Artefatos
Carregue de `{planning_artifacts}`:
- PRD
- Arquitetura
- Design UX (se existir)
- Epicos e Historias

### Passo 2 - Verificacoes de Alinhamento
- [ ] Todos os requisitos do PRD tem historias correspondentes
- [ ] Decisoes de arquitetura cobrem todos os requisitos tecnicos
- [ ] Design UX alinha com fluxos de usuario do PRD
- [ ] Epicos cobrem escopo completo do MVP
- [ ] Sem contradicoes entre documentos
- [ ] Dependencias entre historias estao claras
- [ ] Criterios de aceitacao sao testaveis

### Passo 3 - Relatorio de Prontidao
Apresente:
- Status: PRONTO / NAO PRONTO
- Itens atendidos
- Lacunas encontradas (se houver)
- Recomendacoes
