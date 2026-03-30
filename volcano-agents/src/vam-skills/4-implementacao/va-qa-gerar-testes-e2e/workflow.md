# Workflow de Geracao de Testes E2E

**Objetivo:** Gerar testes de API e E2E para funcionalidades implementadas.

## INICIALIZACAO

Carregue a configuracao de `{project-root}/_va/vam/config.yaml`.

## EXECUCAO

### Passo 1 - Descoberta
- Identifique funcionalidades implementadas
- Carregue contexto do projeto
- Identifique framework de testes do projeto

### Passo 2 - Gerar Testes
Para cada funcionalidade:
- Testes de API (endpoints, payloads, respostas)
- Testes E2E (fluxos de usuario completos)
- Cenarios de borda e erro

### Passo 3 - Executar e Validar
- Execute todos os testes gerados
- Corrija testes que falham
- Garanta 100% de passagem antes de entregar
