# Workflow de Edicao de PRD

**Objetivo:** Atualizar um PRD existente mantendo consistencia e rastreabilidade.

## INICIALIZACAO

Carregue a configuracao de `{project-root}/_va/vam/config.yaml`.

## EXECUCAO

### Passo 1 - Carregar PRD Existente
Carregue o PRD atual de `{planning_artifacts}/prd.md`.

### Passo 2 - Identificar Mudancas
Converse com o usuario para entender:
- O que mudou desde a ultima versao?
- Quais secoes precisam de atualizacao?
- Ha novos requisitos ou restricoes?

### Passo 3 - Aplicar Mudancas
- Atualize as secoes relevantes
- Mantenha historico de versao no frontmatter
- Verifique consistencia com outras secoes

### Passo 4 - Validar e Salvar
- Rode checklist de validacao basico
- Apresente diff ao usuario
- Salve versao atualizada
