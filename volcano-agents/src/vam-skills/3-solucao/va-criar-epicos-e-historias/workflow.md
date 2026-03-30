# Workflow de Criacao de Epicos e Historias

**Objetivo:** Decompor PRD e arquitetura em epicos e historias de usuario que conduzem o desenvolvimento.

## INICIALIZACAO

Carregue a configuracao de `{project-root}/_va/vam/config.yaml`.

## EXECUCAO

### Passo 1 - Carregar Entradas
- PRD de `{planning_artifacts}/prd.md`
- Arquitetura de `{planning_artifacts}/arquitetura.md`
- Design UX de `{planning_artifacts}/design-ux.md` (se existir)

### Passo 2 - Identificar Epicos
Agrupe funcionalidades relacionadas em epicos:
- Cada epico representa uma area funcional completa
- Epicos devem ser independentes quando possivel
- Ordene por dependencia e valor de negocio

### Passo 3 - Decompor em Historias
Para cada epico:
- Crie historias no formato Como/Quero/Para que
- Adicione criterios de aceitacao
- Estime complexidade relativa
- Identifique dependencias entre historias

### Passo 4 - Validar e Salvar
- Verifique cobertura completa do PRD
- Verifique que nao ha lacunas
- Salve em `{planning_artifacts}/epicos.md`
